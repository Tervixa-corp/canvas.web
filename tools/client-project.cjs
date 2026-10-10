// Run under the studio Windows account. Credentials are unlocked privately through DPAPI.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
const app=path.join(process.env.LOCALAPPDATA,'Tervixa Canvas Companion');
const unlocked=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',"Add-Type -AssemblyName System.Security; $b=[IO.File]::ReadAllBytes($env:CANVAS_CONFIG); $p=[Security.Cryptography.ProtectedData]::Unprotect($b,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser); [Console]::Out.Write([Text.Encoding]::UTF8.GetString($p))"],{windowsHide:true,encoding:'utf8',env:{...process.env,CANVAS_CONFIG:path.join(app,'config.dpapi')}});
if(unlocked.status!==0)throw new Error('Run the client workspace helper under the studio Windows account.');
const config=JSON.parse(unlocked.stdout),args=process.argv.slice(2);
function arg(name){const i=args.indexOf('--'+name);return i>=0?args[i+1]:null;}
async function api(action,data={}){const r=await fetch(config.api,{method:'POST',signal:AbortSignal.timeout(30000),headers:{apikey:config.publishable_key,'Content-Type':'application/json','x-canvas-transfer':config.bridge_key},body:JSON.stringify({action,...data})});const d=await r.json();if(!r.ok)throw new Error(d.error||'Canvas connection unavailable.');return d;}
const workspace=require('./client-workspaces.cjs')({root:config.root,app,config,record:d=>api('bridge_workspace_record',d)});
async function main(){
 const projectId=arg('project-id');
 if(!projectId)throw new Error('Provide --project-id for the registered Canvas project. The customer and project names are read from its record.');
 const context=await api('bridge_workspace_context',{project_id:projectId});
 const briefFile=arg('brief-file');if(briefFile){context.brief=fs.readFileSync(path.resolve(briefFile),'utf8');}
 const prepared=await workspace.prepare(context,{pushSource:args.includes('--push-source')});
 if(briefFile)fs.writeFileSync(path.join(path.dirname(prepared.absolute_source),'agreed-brief.md'),context.brief);
 if(args.includes('--organize-existing')){
  const manifestFile=path.join(app,'manifest.json'),manifest=JSON.parse(fs.readFileSync(manifestFile,'utf8'));let saved=0;
  for(const file of Object.values(manifest))if(file.complete&&!file.removed&&file.direction==='to_studio'&&file.project_id===projectId){const original=workspace.within(file.relative);const hash=crypto.createHash('sha256').update(fs.readFileSync(original)).digest('hex');if(hash!==file.sha256)throw new Error('An existing received file changed; preserve it before moving.');await workspace.save(context,file,original,manifest);saved++;}
  const tmp=manifestFile+'.new';fs.writeFileSync(tmp,JSON.stringify(manifest));fs.renameSync(tmp,manifestFile);prepared.received_assets_saved=saved;
 }
 console.log(JSON.stringify(prepared));
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
