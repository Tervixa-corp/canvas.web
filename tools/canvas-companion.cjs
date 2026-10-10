/* Canvas laptop receiver: binds loopback only; Cloudflare Tunnel carries encrypted traffic.
 * No customer file is executed or unpacked. Remote requests require expiring project tickets.
 * Configuration and service credentials are protected with Windows DPAPI, outside the repo.
 */
const fs=require('node:fs'),fsp=fs.promises,path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {spawn,spawnSync}=require('node:child_process');
const {pipeline}=require('node:stream/promises');
const execFile=require('node:util').promisify(require('node:child_process').execFile);
const APP=path.join(process.env.LOCALAPPDATA,'Tervixa Canvas Companion');
const CONFIG=path.join(APP,'config.dpapi');
const CHUNK=4194304,RESERVE=536870912,FILE_BACKUP_LIMIT=50*1048576,REPO_CONTENT_LIMIT=200*1048576,REPO_HISTORY_LIMIT=500*1048576;
const ALLOWED=new Set(['https://canvas.tervixa.in','https://tervixa-canvas.pages.dev','http://127.0.0.1:4196','http://localhost:4196']);
function readConfig(){
 const code="Add-Type -AssemblyName System.Security; $b=[IO.File]::ReadAllBytes($env:CANVAS_CONFIG); $p=[Security.Cryptography.ProtectedData]::Unprotect($b,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser); [Console]::Out.Write([Text.Encoding]::UTF8.GetString($p))";
 const r=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',code],{windowsHide:true,encoding:'utf8',env:{...process.env,CANVAS_CONFIG:CONFIG}});
 if(r.status!==0)throw new Error('Cannot unlock the companion configuration under this Windows account.');
 return JSON.parse(r.stdout);
}
const config=readConfig();const ROOT=path.resolve(config.root),MANIFEST=path.join(APP,'manifest.json');
fs.mkdirSync(ROOT,{recursive:true});
let manifest=fs.existsSync(MANIFEST)?JSON.parse(fs.readFileSync(MANIFEST,'utf8')):{};
const workspaces=require('./client-workspaces.cjs')({root:ROOT,app:APP,config,record:record=>api('bridge_workspace_record',record)});
let backupState={state:'pending'},backupBusy=false,requestBackup=false,tunnel;
const locks=new Set(),cache=new Map();
function log(kind){fs.appendFileSync(path.join(APP,'companion.log'),new Date().toISOString()+' '+kind+'\n');}
function persist(){const p=MANIFEST+'.new';fs.writeFileSync(p,JSON.stringify(manifest));fs.renameSync(p,MANIFEST);}
function uuid(s){if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(s||''))throw Object.assign(new Error('File reference is invalid.'),{status:400});return s;}
function safeName(s){return String(s||'file').replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').replace(/[. ]+$/,'').slice(0,160)||'file';}
function paths(file){
 const dir=path.resolve(ROOT,config.inbox||'tervixa/File Transfer Inbox','customers',uuid(file.user_id),'projects',uuid(file.project_id),file.direction==='to_customer'?'outgoing':'incoming',uuid(file.id));
 if(!dir.startsWith(ROOT+path.sep))throw new Error('Invalid storage path.');
 const entry=manifest[file.id];const saved=entry?.complete&&entry.relative?path.resolve(ROOT,entry.relative):path.join(dir,'file-'+safeName(file.name));
 if(!saved.startsWith(ROOT+path.sep))throw new Error('Invalid saved file path.');
 return {dir,partial:path.join(dir,'transfer.partial'),saved};
}
function free(){const s=fs.statfsSync(ROOT);return Number(s.bavail)*Number(s.bsize);}
function stored(){return Object.values(manifest).filter(f=>f.complete&&!f.removed).reduce((a,f)=>a+Number(f.size_bytes),0);}
async function api(action,data={}){
 const r=await fetch(config.api,{method:'POST',signal:AbortSignal.timeout(30000),headers:{apikey:config.publishable_key,'Content-Type':'application/json','x-canvas-transfer':config.bridge_key},body:JSON.stringify({action,...data})});
 const d=await r.json();if(!r.ok||d.error)throw Object.assign(new Error(d.error||'Canvas connection unavailable.'),{status:r.status===401||r.status===403?403:503});return d;
}
function headers(req){const o=req.headers.origin;return {'Cache-Control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; sandbox",...(o&&ALLOWED.has(o)?{'Access-Control-Allow-Origin':o,'Vary':'Origin'}:{}),'Access-Control-Allow-Methods':'GET,POST,PUT,OPTIONS','Access-Control-Allow-Headers':'content-type, x-canvas-ticket, x-canvas-offset, range','Access-Control-Expose-Headers':'Content-Disposition, Content-Range, Accept-Ranges'};}
function json(req,res,data,status=200){res.writeHead(status,{...headers(req),'Content-Type':'application/json'});res.end(JSON.stringify(data));}
async function body(req,limit){let n=0,list=[];for await(const c of req){n+=c.length;if(n>limit)throw Object.assign(new Error('Send one small transfer chunk at a time.'),{status:413});list.push(c);}return Buffer.concat(list);}
async function permission(req,id,purpose){
 const url=new URL(req.url,'http://localhost');const ticket=req.headers['x-canvas-ticket']||url.searchParams.get('ticket')||'';
 if(typeof ticket!=='string'||ticket.length>200||ticket.length<40)throw Object.assign(new Error('Sign in to access this file.'),{status:403});
 const key=crypto.createHash('sha256').update(ticket+id+purpose).digest('hex');
 const old=cache.get(key);if(purpose==='upload'&&old&&old.until>Date.now())return old.file;
 const file=await api('bridge_ticket',{id,ticket,purpose});
 if(purpose==='upload'){cache.set(key,{until:Date.now()+15000,file});if(cache.size>500)cache.clear();}return file;
}
async function sha(file){const h=crypto.createHash('sha256');for await(const chunk of fs.createReadStream(file))h.update(chunk);return h.digest('hex');}
async function acknowledge(file,saved){
 const size=fs.statSync(saved).size;if(size!==Number(file.size_bytes))throw new Error('The received length differs from the selected file.');
 const hash=await sha(saved);
 manifest[file.id]={...manifest[file.id],...file,complete:true,sha256:hash,relative:path.relative(ROOT,saved),received_at:new Date().toISOString()};persist();
 await api('bridge_received',{id:file.id,size_bytes:size,sha256:hash});requestBackup=true;return hash;
}
async function handle(req,res){
 try{
  const origin=req.headers.origin;if(origin&&!ALLOWED.has(origin)){json(req,res,{error:'Origin not permitted.'},403);return;}
  if(req.method==='OPTIONS'){res.writeHead(204,headers(req));res.end();return;}
  const u=new URL(req.url,'http://localhost');
  if(u.pathname==='/health'&&req.method==='GET'){json(req,res,{available:true});return;}
   const workspace=/^\/workspace\/([a-f0-9-]{36})$/.exec(u.pathname);
   if(workspace&&req.method==='POST'){
    uuid(workspace[1]);const ticket=req.headers['x-canvas-ticket'];if(typeof ticket!=='string'||ticket.length<40||ticket.length>200)throw Object.assign(new Error('Owner permission required.'),{status:403});
    const context=await api('bridge_workspace_ticket',{project_id:workspace[1],ticket});
    try{json(req,res,await workspaces.prepare(context));}catch(e){json(req,res,{error:e.message},503);}return;
   }
   const m=/^\/(upload|finish|download|preview|save)\/([a-f0-9-]{36})$/.exec(u.pathname);if(!m){json(req,res,{error:'Not found.'},404);return;}
   const [,action,id]=m;uuid(id);const file=await permission(req,id,action==='save'?'admin_save':['download','preview'].includes(action)?action:'upload'),p=paths(file);
   if(action==='save'&&req.method==='POST'){
    if(!manifest[id]?.complete||manifest[id].removed||!fs.existsSync(p.saved)){json(req,res,{error:'This file is not available on your laptop.'},404);return;}
    try{const result=await workspaces.save(file.studio_context,file,p.saved,manifest);persist();json(req,res,result);}catch(e){persist();json(req,res,{error:e.message},503);}return;
   }
   if(['download','preview'].includes(action)&&req.method==='GET'){
   const local=manifest[id];if(!local?.complete||local.removed||!fs.existsSync(p.saved)){json(req,res,{error:'This file is not available on the laptop.'},404);return;}
   const size=fs.statSync(p.saved).size;
    const type=action==='preview'?await previewType(p.saved):'application/octet-stream';if(!type){json(req,res,{error:'This file can be downloaded; an inline preview is not available.'},415);return;}
    const h={...headers(req),'Content-Type':type,'Content-Disposition':(action==='preview'?'inline':'attachment')+"; filename*=UTF-8''"+encodeURIComponent(file.name),'Accept-Ranges':'bytes'};
    let start=0,end=size-1,code=200;
    if(req.headers.range){const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);if(!match||(!match[1]&&!match[2])){res.writeHead(416,{...h,'Content-Range':'bytes */'+size});res.end();return;}
     if(match[1]){start=Number(match[1]);end=match[2]?Math.min(Number(match[2]),size-1):size-1;}else start=Math.max(0,size-Number(match[2]));
     if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||end<start||start>=size){res.writeHead(416,{...h,'Content-Range':'bytes */'+size});res.end();return;}code=206;h['Content-Range']='bytes '+start+'-'+end+'/'+size;
    }
    h['Content-Length']=Math.max(0,end-start+1);res.writeHead(code,h);
    if(size===0){res.end();return;}await pipeline(fs.createReadStream(p.saved,{start,end}),res);return;
  }
  if(action==='upload'&&req.method==='GET'){
   if(manifest[id]?.complete&&!manifest[id]?.removed){await acknowledge(file,p.saved);json(req,res,{offset:Number(file.size_bytes),received:true});return;}
   json(req,res,{offset:fs.existsSync(p.partial)?fs.statSync(p.partial).size:0,received:false});return;
  }
  if(locks.has(id)){json(req,res,{error:'This file is already being received. Retry shortly.'},409);return;}
  if(locks.size>=8){json(req,res,{error:'The laptop is receiving other files. Retry shortly.'},429);return;}
  locks.add(id);
  try{
   if(action==='upload'&&req.method==='PUT'){
    if(file.state==='ready'||manifest[id]?.complete){json(req,res,{offset:Number(file.size_bytes),received:true});return;}
    const offset=Number(req.headers['x-canvas-offset']);if(!Number.isSafeInteger(offset)||offset<0)throw Object.assign(new Error('Invalid file offset.'),{status:400});
    fs.mkdirSync(p.dir,{recursive:true});const existing=fs.existsSync(p.partial)?fs.statSync(p.partial).size:0;
    if(offset!==existing){json(req,res,{offset:existing,error:'Transfer offset changed. Resume from the laptop copy.'},409);return;}
    const bytes=await body(req,CHUNK);if(!bytes.length||offset+bytes.length>Number(file.size_bytes))throw Object.assign(new Error('Chunk does not match the selected file.'),{status:400});
    // Reserve enough space for this file to finish, keeping 512 MB free for Windows.
    const reservations=Object.values(manifest).filter(f=>!f.complete&&!f.removed&&f.id!==id).reduce((n,f)=>{const fp=paths(f).partial;return n+Math.max(0,Number(f.size_bytes)-(fs.existsSync(fp)?fs.statSync(fp).size:0));},0);
    if(Number(file.size_bytes)-offset+reservations+RESERVE>free())throw Object.assign(new Error('The laptop needs more free disk space. Contact Hritvik.'),{status:507});
    const handle=await fsp.open(p.partial,'a');try{await handle.write(bytes);await handle.sync();}finally{await handle.close();}
    manifest[id]={...file,complete:false,last_chunk_at:new Date().toISOString()};persist();json(req,res,{offset:offset+bytes.length});return;
   }
   if(action==='finish'&&req.method==='POST'){
    if(manifest[id]?.complete){const hash=await acknowledge(file,p.saved);json(req,res,{received:true,sha256:hash});return;}
    fs.mkdirSync(p.dir,{recursive:true});if(Number(file.size_bytes)===0&&!fs.existsSync(p.partial))fs.writeFileSync(p.partial,'');
    if(!fs.existsSync(p.partial)||fs.statSync(p.partial).size!==Number(file.size_bytes))throw new Error('The file has not finished transferring.');
    await fsp.rename(p.partial,p.saved);const hash=await acknowledge(file,p.saved);json(req,res,{received:true,sha256:hash});return;
   }
   json(req,res,{error:'Method unavailable.'},405);
  }finally{locks.delete(id);}
 }catch(e){if(!res.headersSent)json(req,res,{error:e.status?e.message:'The transfer could not finish. Retry or contact Hritvik.'},e.status||503);else res.destroy();log('transfer action failed');}
}
async function previewType(file){
 const handle=await fsp.open(file,'r'),b=Buffer.alloc(64);let n;try{n=(await handle.read(b,0,64,0)).bytesRead;}finally{await handle.close();}
 if(n>=8&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'image/png';
 if(n>=3&&b[0]===255&&b[1]===216&&b[2]===255)return 'image/jpeg';
 if(n>=6&&/^GIF8[79]a$/.test(b.toString('ascii',0,6)))return 'image/gif';
 if(n>=12&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')return 'image/webp';
 if(n>=26&&b.toString('ascii',0,2)==='BM')return 'image/bmp';
 if(n>=16&&b.toString('ascii',4,8)==='ftyp'){const brands=b.toString('ascii',8,n);if(/avif|avis/.test(brands))return 'image/avif';if(/qt  /.test(brands))return 'video/quicktime';if(/isom|iso[2-9]|mp4[12]|M4V |avc1|dash/.test(brands))return 'video/mp4';}
 if(n>=4&&b.subarray(0,4).equals(Buffer.from([26,69,223,163])))return 'video/webm';
 return null;
}
async function git(args){try{const helper=path.join(APP,'canvas-credential.cjs').replace(/\\/g,'/');const node=process.execPath.replace(/\\/g,'/');const r=await execFile('git',['-C',config.repo_root,...args],{windowsHide:true,encoding:'utf8',timeout:90000,env:{...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never',CANVAS_GITHUB_TOKEN:config.github_token||'',CANVAS_GITHUB_USERNAME:config.github_username||'Tervixa-corp',GIT_CONFIG_COUNT:'2',GIT_CONFIG_KEY_0:'credential.helper',GIT_CONFIG_VALUE_0:'',GIT_CONFIG_KEY_1:'credential.helper',GIT_CONFIG_VALUE_1:'!"'+node+'" "'+helper+'"'}});return r.stdout.trim();}catch{throw new Error('Private GitHub backup could not finish. Check the laptop GitHub connection.');}}
async function privateRepo(){
 const token=config.github_token;if(!token)throw new Error('GitHub connection unavailable.');
 const r=await fetch('https://api.github.com/repos/'+config.repo,{signal:AbortSignal.timeout(20000),headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','User-Agent':'Tervixa-Canvas'}});
 const repo=await r.json();if(!r.ok||repo.private!==true)throw new Error('GitHub backup repository must be private.');
}
function encrypted(raw){const key=Buffer.from(config.backup_key,'base64'),iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key,iv);return Buffer.concat([Buffer.from('CANVAS2\0'),iv,c.update(raw),c.final(),c.getAuthTag()]);}
async function encryptedFile(source,dest){const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',Buffer.from(config.backup_key,'base64'),iv);fs.writeFileSync(dest,Buffer.concat([Buffer.from('CANVAS2\0'),iv]));await pipeline(fs.createReadStream(source),c,fs.createWriteStream(dest,{flags:'a'}));fs.appendFileSync(dest,c.getAuthTag());}
function folderSize(folder){if(!fs.existsSync(folder))return 0;let n=0;for(const f of fs.readdirSync(folder,{withFileTypes:true})){const p=path.join(folder,f.name);if(f.isDirectory())n+=folderSize(p);else if(f.isFile())n+=fs.statSync(p).size;}return n;}
async function backup(){
 if(backupBusy)return;backupBusy=true;backupState={...backupState,state:'pending',last_attempt:new Date().toISOString(),message:'Preparing private encrypted recovery copies.'};
 let step='records export';
 try{
  const snapshot=await api('bridge_backup');const repo=config.repo_root;fs.mkdirSync(repo,{recursive:true});
  step='private repository access';
  await privateRepo();
  step='encrypted snapshot';
  if(folderSize(path.join(repo,'.git'))>REPO_HISTORY_LIMIT)throw new Error('Backup repository is near its safety size. Keep large files locally and rotate the private archive before another backup.');
  const stateFile=path.join(APP,'backup-hashes.json');let hashes=fs.existsSync(stateFile)?JSON.parse(fs.readFileSync(stateFile,'utf8')):{};
  // Snapshot timestamps and changing backup flags must not generate duplicate encrypted commits.
  const records={...snapshot.records};if(records.canvas_transfers)records.canvas_transfers=records.canvas_transfers.map(({backup_state,...f})=>f);
  const bytes=Buffer.from(JSON.stringify({format:snapshot.format,project_ref:snapshot.project_ref,records,excluded:snapshot.excluded}));
  const recordHash=crypto.createHash('sha256').update(bytes).digest('hex');
  if(recordHash!==hashes.records){fs.writeFileSync(path.join(repo,'studio-records.canvasenc'),encrypted(bytes));hashes.records=recordHash;}
  const dir=path.join(repo,'files');fs.mkdirSync(dir,{recursive:true});const github=[],local=[];let total=bytes.length;
  const expected=new Set();
  for(const f of Object.values(manifest).sort((a,b)=>a.id.localeCompare(b.id))){
   if(!f.complete||f.removed)continue;const p=path.resolve(ROOT,f.relative||'');if(!p.startsWith(ROOT+path.sep)||!fs.existsSync(p)){local.push(f.id);continue;}
   const n=fs.statSync(p).size;if(n>FILE_BACKUP_LIMIT||total+n>REPO_CONTENT_LIMIT){local.push(f.id);continue;}
   total+=n;const name=f.id+'.canvasenc';expected.add(name);const dest=path.join(dir,name);
   if(hashes[f.id]!==f.sha256||!fs.existsSync(dest)){await encryptedFile(p,dest);hashes[f.id]=f.sha256;}github.push(f.id);
  }
  // Remove files from the current backup when removed in Canvas. Prior private git versions still exist.
  for(const name of fs.readdirSync(dir))if(/^[a-f0-9-]{36}\.canvasenc$/.test(name)&&!expected.has(name))fs.unlinkSync(path.join(dir,name));
  fs.writeFileSync(path.join(repo,'README.md'),'# Canvas private recovery copies\n\nThis repository is private. Customer records, website versions and supported file bytes are encrypted with AES-256-GCM.\n\nUse the separately held recovery key and tools/recover-canvas.cjs from the Canvas source repository. No passwords, OAuth secrets or service credentials are included.\n\nLarge media stays on the owner laptop: automatic GitHub backup supports files up to 50 MB and 200 MB total current file content. Repository history is capped before 500 MB. GitHub is not bulk unlimited storage.\n');
  fs.writeFileSync(path.join(repo,'backup-summary.json'),JSON.stringify({format:'canvas-backup-summary-v2',records_sha256:recordHash,github_file_ids:github,local_only_file_ids:local},null,2));
  step='local snapshot commit';
  await git(['add','--all']);if(await git(['diff','--cached','--name-only']))await git(['-c','user.name=Hritvik','-c','user.email=hritvikkrishnansajeev@gmail.com','commit','-m','Save encrypted customer recovery snapshot']);
  step='private GitHub push';
  await git(['push','origin','HEAD:main']);fs.writeFileSync(stateFile,JSON.stringify(hashes));
  step='backup acknowledgement';
  for(let n=0;n<Math.max(github.length,local.length,1);n+=1000)await api('bridge_backed_up',{github:github.slice(n,n+1000),local_only:local.slice(n,n+1000)});
  backupState={state:local.length?'local_only':'ready',last_success:new Date().toISOString(),last_attempt:backupState.last_attempt,files:github.length,local_only:local.length,message:local.length?'Records and supported files backed up privately. Some files remain only on the laptop.':'Project records, website versions and received files backed up to private GitHub.'};
  fs.writeFileSync(path.join(APP,'backup-status.json'),JSON.stringify(backupState));log('private backup complete');
 }catch(e){backupState={...backupState,state:'failed',message:e.message?.startsWith('Backup repository')?e.message:'Private backup needs attention at '+step+'. Files are still on the laptop; retry after checking this connection.'};log('private backup failed: '+step);}
 finally{backupBusy=false;await heartbeat().catch(()=>{});}
}
async function migrate(){
 const result=await api('bridge_legacy_files');
 for(const item of result.files){const file=item.transfer,p=paths(file);fs.mkdirSync(p.dir,{recursive:true});
  if(!manifest[file.id]?.complete){const r=await fetch(item.url,{signal:AbortSignal.timeout(60000)});if(!r.ok)throw new Error('Existing project file could not be migrated.');await pipeline(require('node:stream').Readable.fromWeb(r.body),fs.createWriteStream(p.partial));if(fs.statSync(p.partial).size!==Number(file.size_bytes))throw new Error('Existing file length changed.');await fsp.rename(p.partial,p.saved);}
  await acknowledge(file,p.saved);
  // Keep the cloud copy until the encrypted private repository push has succeeded.
  await backup();if(backupState.state==='ready'&&manifest[file.id]?.complete)await api('bridge_legacy_removed',{id:item.file.id});
 }
}
async function heartbeat(){
 let accepting=false;try{const r=await fetch(config.endpoint+'/health',{signal:AbortSignal.timeout(8000)});accepting=r.ok&&(await r.json()).available===true;}catch{}
 const d=await api('bridge_heartbeat',{accepting,free_bytes:free(),stored_bytes:stored(),backup:backupState});requestBackup=requestBackup||d.backup_requested;
  for(const f of d.deletions||[]){if(locks.has(f.id))continue;const entry=manifest[f.id];if(entry){const p=paths(entry);if(fs.existsSync(p.partial))fs.unlinkSync(p.partial);if(fs.existsSync(p.saved))fs.unlinkSync(p.saved);if(entry.asset_relative){const saved=workspaces.within(entry.asset_relative);if(fs.existsSync(saved))fs.unlinkSync(saved);}manifest[f.id]={...entry,removed:true};persist();requestBackup=true;}await api('bridge_removed',{id:f.id});}
}
function startTunnel(){
 if(!config.tunnel_token)return;const exe=path.join(APP,'cloudflared.exe');if(!fs.existsSync(exe)){log('tunnel executable missing');return;}
 const out=fs.openSync(path.join(APP,'tunnel.log'),'a');
 tunnel=spawn(exe,['tunnel','--no-autoupdate','run'],{windowsHide:true,stdio:['ignore',out,out],env:{...process.env,TUNNEL_TOKEN:config.tunnel_token}});
 tunnel.on('exit',()=>{fs.closeSync(out);setTimeout(startTunnel,15000);});
}
if(fs.existsSync(path.join(APP,'backup-status.json')))backupState=JSON.parse(fs.readFileSync(path.join(APP,'backup-status.json'),'utf8'));
const server=http.createServer(handle);server.requestTimeout=90000;server.headersTimeout=15000;server.timeout=120000;
server.listen(config.port,'127.0.0.1',()=>{log('companion started');startTunnel();heartbeat().catch(()=>log('heartbeat unavailable'));migrate().then(()=>backup()).catch(()=>log('existing file migration needs attention'));});
setInterval(()=>heartbeat().catch(()=>log('heartbeat unavailable')),30000);
setInterval(()=>{if(requestBackup&&!backupBusy){requestBackup=false;backup();}},60000);
setInterval(()=>backup(),21600000);
function stop(){if(tunnel)tunnel.kill();server.close();process.exit(0);}process.on('SIGINT',stop);process.on('SIGTERM',stop);
