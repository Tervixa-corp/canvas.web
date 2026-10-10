// Named project folders and private source repositories. Incoming files are never executed.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const execFile=require('node:util').promisify(require('node:child_process').execFile);
module.exports=function createWorkspaces({root,app,config,record}){
 const ROOT=path.resolve(root),MAP=path.join(app,'workspaces.json');
 let map=fs.existsSync(MAP)?JSON.parse(fs.readFileSync(MAP,'utf8')):{clients:{},projects:{}};
 let queue=Promise.resolve();
 async function locked(fn){
  const lock=MAP+'.lock',marker=JSON.stringify({pid:process.pid,nonce:crypto.randomUUID()}),deadline=Date.now()+15000;let handle;
  while(handle===undefined){
   try{handle=fs.openSync(lock,'wx');fs.writeFileSync(handle,marker);}
   catch(e){if(e.code!=='EEXIST')throw e;try{const owner=JSON.parse(fs.readFileSync(lock,'utf8'));try{process.kill(owner.pid,0);}catch(gone){if(gone.code==='ESRCH'){fs.unlinkSync(lock);continue;}}}catch{}
    if(Date.now()>deadline)throw new Error('Another project workspace is being prepared. Retry saving shortly.');await new Promise(resolve=>setTimeout(resolve,150));}
  }
  try{map=fs.existsSync(MAP)?JSON.parse(fs.readFileSync(MAP,'utf8')):{clients:{},projects:{}};return await fn();}
  finally{fs.closeSync(handle);if(fs.existsSync(lock)&&fs.readFileSync(lock,'utf8')===marker)fs.unlinkSync(lock);}
 }
 function serial(fn){const result=queue.then(()=>locked(fn));queue=result.catch(()=>{});return result;}
 function safe(s,max=65){let n=String(s||'Untitled').replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g,'_').replace(/^[. ]+|[. ]+$/g,'').slice(0,max).replace(/[. ]+$/g,'');if(!n)n='Untitled';if(/^(con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\.|$)/i.test(n))n='_'+n;return n;}
 function id(s){if(!/^[a-f0-9-]{36}$/i.test(s||''))throw new Error('A registered client and project reference is required.');return s;}
 function within(relative){const full=path.resolve(ROOT,relative);if(!full.toLowerCase().startsWith(ROOT.toLowerCase()+path.sep))throw new Error('Invalid client folder.');let p=full;while(!fs.existsSync(p))p=path.dirname(p);const actual=fs.realpathSync(p),base=fs.realpathSync(ROOT);if(actual.toLowerCase()!==base.toLowerCase()&&!actual.toLowerCase().startsWith(base.toLowerCase()+path.sep))throw new Error('Client folder cannot be a link outside Websites.');return full;}
 function persist(){const temporary=MAP+'.new';fs.writeFileSync(temporary,JSON.stringify(map,null,2));fs.renameSync(temporary,MAP);}
 function folder(context){
  const uid=id(context.user_id),pid=id(context.id);
   if(context.workspace){
    const saved=context.workspace,relative=String(saved.project_folder||''),parts=relative.split('/');
    if(parts.length!==3||parts[0]!=='clients'||parts.slice(1).some(p=>!p||p==='.'||p==='..'||/[<>:"\\|?*\x00-\x1f]/.test(p))||saved.source_folder!==relative+'/website'||saved.assets_folder!==relative+'/assets'||saved.user_id!==uid||saved.project_id!==pid)throw new Error('The registered project folders are invalid.');
    if(map.projects[pid]&&map.projects[pid].relative.replaceAll('\\','/').toLowerCase()!==relative.toLowerCase())throw new Error('The existing studio folder mapping differs. Preserve both folders and resolve the mapping before source preparation.');
    if(!map.projects[pid]){map.clients[uid]={name:parts[1]};map.projects[pid]={user_id:uid,name:parts[2],relative:path.join(...parts),repo_url:saved.repo_url||null,state:saved.state,source_commit:saved.source_commit||null};}
   }
  if(!map.clients[uid]){
   let name=safe(context.client_name,55);const used=new Set(Object.values(map.clients).map(c=>c.name.toLowerCase()));if(used.has(name.toLowerCase())||fs.existsSync(within(path.join('clients',name))))name+=' '+uid.slice(0,8);
   map.clients[uid]={name};
  }
  if(!map.projects[pid]){
   const client=map.clients[uid].name;let name=safe(context.title,65);const used=Object.values(map.projects).filter(p=>p.user_id===uid).map(p=>p.name.toLowerCase());
   if(used.includes(name.toLowerCase())||fs.existsSync(within(path.join('clients',client,name))))name+=' '+pid.slice(0,8);
   map.projects[pid]={user_id:uid,name,relative:path.join('clients',client,name)};
  }
  const entry=map.projects[pid];if(entry.user_id!==uid)throw new Error('Project folder belongs to a different customer.');
  const project=within(entry.relative),source=within(path.join(entry.relative,'website')),assets=within(path.join(entry.relative,'assets'));
  fs.mkdirSync(source,{recursive:true});fs.mkdirSync(assets,{recursive:true});persist();
  return {entry,project,source,assets};
 }
 function view(context,folders){return {project_id:context.id,project_folder:folders.entry.relative.replaceAll('\\','/'),source_folder:path.relative(ROOT,folders.source).replaceAll('\\','/'),assets_folder:path.relative(ROOT,folders.assets).replaceAll('\\','/'),repo_url:folders.entry.repo_url||null,state:folders.entry.state||'folder_ready',source_commit:folders.entry.source_commit||null};}
 async function github(endpoint,method='GET',body){
  if(!config.github_token)throw new Error('The laptop GitHub connection is unavailable.');
  const r=await fetch('https://api.github.com'+endpoint,{method,signal:AbortSignal.timeout(30000),headers:{Authorization:'Bearer '+config.github_token,Accept:'application/vnd.github+json','User-Agent':'Tervixa-Canvas','X-GitHub-Api-Version':'2022-11-28'},...(body?{body:JSON.stringify(body)}:{})});
  const value=await r.json();if(!r.ok)throw Object.assign(new Error('Private repository request could not finish.'),{status:r.status});return value;
 }
 async function git(cwd,args){
  const helper=path.join(app,'canvas-credential.cjs').replaceAll('\\','/'),node=process.execPath.replaceAll('\\','/');
  try{return (await execFile('git',['-C',cwd,...args],{windowsHide:true,encoding:'utf8',timeout:180000,env:{...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never',CANVAS_GITHUB_TOKEN:config.github_token||'',CANVAS_GITHUB_USERNAME:config.github_username||'Tervixa-corp',GIT_CONFIG_COUNT:'2',GIT_CONFIG_KEY_0:'credential.helper',GIT_CONFIG_VALUE_0:'',GIT_CONFIG_KEY_1:'credential.helper',GIT_CONFIG_VALUE_1:'!"'+node+'" "'+helper+'"'}})).stdout.trim();}
  catch{throw new Error('The private source push could not finish. Local source files are preserved.');}
 }
 function slug(s){return String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'project';}
 async function repo(context,folders){
  const name=folders.entry.repo_name||'client-'+(slug(context.client_name)+'-'+slug(context.title)).slice(0,78).replace(/-$/,'')+'-'+context.id.slice(0,8);
  let value;try{value=await github('/repos/Tervixa-corp/'+name);}catch(e){if(e.status!==404)throw e;
   const owner=await github('/users/Tervixa-corp');value=await github(owner.type==='Organization'?'/orgs/Tervixa-corp/repos':'/user/repos','POST',{name,private:true,auto_init:false,description:'Private customer website source managed by Tervixa Canvas.'});}
  if(value.private!==true||value.full_name!=='Tervixa-corp/'+name)throw new Error('Customer source repository must be private and belong to Tervixa.');
  if(!fs.existsSync(path.join(folders.source,'.git'))){await git(folders.source,['init','-b','main']);await git(folders.source,['remote','add','origin',value.clone_url]);}
  if(await git(folders.source,['remote','get-url','origin'])!==value.clone_url)throw new Error('This source folder already points to a different repository.');
  folders.entry.repo_name=name;folders.entry.repo_url=value.html_url;persist();return value;
 }
 async function push(context,folders,all){
  // Private chat assets and briefs live outside the source folder and cannot be staged here.
  if(all){
   const list=(await git(folders.source,['ls-files','--cached','--others','--exclude-standard','-z'])).split('\0').filter(Boolean);let total=0;
   for(const rel of list){const full=path.resolve(folders.source,rel);if(!full.startsWith(folders.source+path.sep)||fs.lstatSync(full).isSymbolicLink())throw new Error('Source links outside the project are not supported.');
    if(/(?:^|\/)(?:\.env(?:\..*)?|id_rsa|id_ed25519|config\.dpapi|canvas-backup-recovery-key\.txt)$|\.(?:pem|pfx|p12|canvasenc|dpapi)$/i.test(rel))throw new Error('Remove private credentials from the source repository before pushing.');
    const size=fs.statSync(full).size;if(size>90*1048576)throw new Error('A source file is too large for the free private repository. Keep large media in the local assets folder.');total+=size;
   }if(total>500*1048576)throw new Error('Source repository exceeds the studio safety size. Review the website media before pushing.');
   await git(folders.source,['add','--all']);
  }else await git(folders.source,['add','--','.gitignore','README.md']);
  if(await git(folders.source,['diff','--cached','--name-only']))await git(folders.source,['-c','user.name=Hritvik','-c','user.email=hritvikkrishnansajeev@gmail.com','commit','-m',all?'Save customer website source':'Prepare private customer website repository']);
  await git(folders.source,['push','origin','HEAD:main']);folders.entry.source_commit=await git(folders.source,['rev-parse','HEAD']);folders.entry.state='private_repo_ready';persist();
 }
 async function prepare(context,{pushSource=false}={}){return serial(async()=>{
  const folders=folder(context),brief=path.join(folders.project,'brief.md');
  if(!fs.existsSync(brief))fs.writeFileSync(brief,'# '+context.title+'\n\nClient: '+context.client_name+'\nProject reference: '+context.id+'\n\n## Customer brief\n\n'+String(context.brief||'Awaiting the agreed brief.')+'\n\n## Requested scope\n\n'+JSON.stringify(context.plan_scope||{},null,2)+'\n');
  const ignore=path.join(folders.source,'.gitignore');const rules='\n# Private runtime files and build output\nnode_modules/\ndist/\noutput/\n.openai/\n.env\n.env.*\n!.env.example\n*.dpapi\n*.canvasenc\n*.pem\n*.pfx\n*.p12\n*.log\n';
  if(!fs.existsSync(ignore)||!fs.readFileSync(ignore,'utf8').includes('# Private runtime files and build output'))fs.appendFileSync(ignore,rules);
  const readme=path.join(folders.source,'README.md');if(!fs.existsSync(readme))fs.writeFileSync(readme,'# Customer website source\n\nPrivate Tervixa client project. This folder is ready for the agreed website build; preparing it does not create a completed website.\n\nPrivate incoming assets and the brief are held in the parent project folder and are not published with this source.\n');
  try{await repo(context,folders);await push(context,folders,pushSource);const result=view(context,folders);if(record)await record(result);return {...result,absolute_source:folders.source,absolute_assets:folders.assets};}
  catch(e){folders.entry.state='repo_failed';persist();if(record)await record(view(context,folders)).catch(()=>{});throw e;}
 });}
 async function save(context,file,original,manifest){return serial(async()=>{
  const folders=folder(context),entry=manifest[file.id];
  if(entry.asset_relative){const existing=within(entry.asset_relative);if(fs.existsSync(existing)){if(record)await record(view(context,folders));return {saved:true,relative:entry.asset_relative,path:existing};}}
  const max=Math.max(32,210-folders.assets.length);const clean=safe(file.name,Math.min(160,max));let destination=within(path.join(folders.entry.relative,'assets',clean));
  if(fs.existsSync(destination)){const ext=path.extname(clean).slice(0,16),base=clean.slice(0,clean.length-path.extname(clean).length).slice(0,Math.max(10,max-26));destination=within(path.join(folders.entry.relative,'assets',base+'-'+file.id.slice(0,8)+ext));}
  if(fs.existsSync(destination))throw new Error('An existing asset has the same reference. Preserve it and contact the studio.');
  const disk=fs.statfsSync(ROOT);if(Number(file.size_bytes)+536870912>Number(disk.bavail)*Number(disk.bsize))throw new Error('Your laptop needs more free space to save another asset copy.');
  const partial=destination+'.canvas-'+file.id.slice(0,8)+'.partial';
  try{if(fs.existsSync(partial))await fs.promises.unlink(partial);await fs.promises.copyFile(original,partial,fs.constants.COPYFILE_EXCL);if(fs.statSync(partial).size!==Number(file.size_bytes))throw new Error('The saved asset length changed.');await fs.promises.rename(partial,destination);}catch(e){await fs.promises.unlink(partial).catch(()=>{});throw e;}
  entry.asset_relative=path.relative(ROOT,destination);if(record)await record(view(context,folders));return {saved:true,relative:entry.asset_relative,path:destination};
 });}
 return {prepare,save,within};
};
