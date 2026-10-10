import React,{useEffect,useRef,useState} from 'react';
import {api} from './client';
import './folder-demos.css';

const FILE_LIMIT=10*1024*1024,TOTAL_LIMIT=100*1024*1024;
const displayDate=value=>new Date(value).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'});
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function included(path){
 return !path.split('/').some(x=>x.startsWith('.')||/^(?:node_modules|src|functions|api|output|coverage|__macosx)$/i.test(x))&&
  !/(?:^|\/)(?:package(?:-lock)?\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb?|wrangler\.[^/]+|_worker\.js|_headers|_redirects|_routes\.json|readme(?:\.[^/]+)?|license(?:\.[^/]+)?|server\.[^/]+|vite\.config\.[^/]+|tsconfig[^/]*\.json)$/i.test(path)&&
  !/\.(?:env|pem|key|p12|pfx|sql|sqlite3?|db|bak|log|map|ts|tsx|jsx|py|php|sh|ps1|bat|cmd|exe|dll)$/i.test(path);
}
function selectedWebsite(list){
 const all=Array.from(list).map(file=>({file,path:(file.webkitRelativePath||file.name).split('/').slice(1).join('/')}));
 let prefix='';
 for(const dir of ['dist','build','out'])if(all.some(f=>f.path===dir+'/index.html')){prefix=dir+'/';break;}
 if(!prefix&&all.some(f=>f.path==='package.json')&&all.some(f=>f.path.startsWith('src/')))
  throw new Error('This is a source folder. Select its built dist, build or out folder, or include the built folder before trying again.');
 const files=all.filter(f=>!prefix||f.path.startsWith(prefix)).map(f=>({...f,path:f.path.slice(prefix.length)})).filter(f=>included(f.path));
 if(!files.some(f=>f.path==='index.html'&&f.file.size>0))throw new Error('Select the finished website folder containing index.html, its images, styles and scripts.');
 if(files.length>5000)throw new Error('A demo can include up to 5,000 website files.');
 const large=files.find(f=>f.file.size>FILE_LIMIT);if(large)throw new Error(large.path+' is larger than 10 MB. Compress it before creating the demo.');
 if(files.reduce((n,f)=>n+f.file.size,0)>TOTAL_LIMIT)throw new Error('Keep the finished demo within 100 MB. Compress large images or videos first.');
 return {files:files.sort((a,b)=>a.path==='index.html'?-1:b.path==='index.html'?1:a.path.localeCompare(b.path)),skipped:all.length-files.length};
}
function encodedFile(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]||'');reader.onerror=()=>reject(new Error('Could not read '+file.name+'. Select the folder again.'));reader.readAsDataURL(file);});}
export function useDemoExpiry(project){
 const [now,setNow]=useState(Date.now());
 useEffect(()=>{setNow(Date.now());const expiry=new Date(project?.demo_expires_at||0).getTime();if(!expiry)return;const timer=setTimeout(()=>setNow(Date.now()),Math.max(0,expiry-Date.now()+50));return()=>clearTimeout(timer);},[project?.demo_upload_id,project?.demo_expires_at]);
 return !!project?.demo_upload_id&&(project.demo_expired||!project.demo_expires_at||new Date(project.demo_expires_at).getTime()<=now);
}
export function DemoPreview({project,safeHtml,admin=false}){
 const expired=useDemoExpiry(project);
 if(project.demo_upload_id){
  if(expired)return <div className="preview-empty demo-expired"><span className="demo-clock" aria-hidden="true">◷</span><h3>This demo has expired.</h3><p>{admin?'Create a fresh 24-hour demo from the website folder. The project and conversation are still available.':'Ask Hritvik for a fresh demo to continue your review. Your project and conversation are still available.'}</p>{!admin&&<a className="button secondary" href={'#/chat?user='+project.user_id+'&project='+project.id}>Ask for a fresh demo ↗</a>}</div>;
  return <><div className="demo-expiry-note"><span className="demo-clock" aria-hidden="true">◷</span><span>24-hour preview · available until <b>{displayDate(project.demo_expires_at)}</b></span></div><iframe key={project.latest_version_id} title={project.title+' website demo'} src={project.demo_url} sandbox="allow-scripts allow-forms allow-same-origin" referrerPolicy="no-referrer"/></>;
 }
 if(project.latest_html)return <iframe title={project.title+' preview'} sandbox="" srcDoc={safeHtml}/>;
 if(project.demo_url)return <iframe title={project.title+' demo'} src={project.demo_url} sandbox="allow-scripts allow-forms" referrerPolicy="no-referrer"/>;
 return <div className="preview-empty"><img src="/canvas-mark.png" alt=""/><h3>{admin?'No demo shared yet.':project.kind==='ai'?'Describe your first draft.':'Your first demo will appear here.'}</h3><p>{admin?'Select a finished website folder to create a 24-hour customer demo.':project.kind==='ai'?'A clear description gives the assistant a good place to begin.':'Hritvik can share a demo after your brief is agreed.'}</p></div>;
}
export function FolderDemoUpload({project,task,busy}){
 const input=useRef(null),running=useRef(false),key='canvas-demo-pending-'+project.id;
 const [progress,setProgress]=useState(''),[percent,setPercent]=useState(0),[error,setError]=useState(''),[pending,setPending]=useState(()=>sessionStorage.getItem(key)||''),[result,setResult]=useState(null),[copied,setCopied]=useState(false);
 async function waitForDemo(id,initial){
  let response=initial;
  for(let attempt=0;attempt<45;attempt++){
   if(!response||response.state==='deploying')response=await api('demo_status',{id});
   if(response.state==='ready'){sessionStorage.removeItem(key);setPending('');setResult(response);setProgress('Demo shared with the customer.');setPercent(100);return;}
   if(response.state!=='deploying'){sessionStorage.removeItem(key);setPending('');throw new Error(response.error||'The demo could not be prepared. Select the folder again.');}
   setProgress('Cloudflare is preparing the preview…');await pause(2500);response=null;
  }
  setProgress('Cloudflare is still preparing the preview. Click Check demo progress in a moment.');
 }
 async function checkProgress(){
  if(running.current||busy||!pending)return;running.current=true;setError('');
  try{await task(()=>waitForDemo(pending));}finally{running.current=false;}
 }
 async function upload(event){
  const list=event.target.files;if(!list?.length)return;
  let selected;try{selected=selectedWebsite(list);}catch(e){setError(e.message);return;}
  if(running.current)return;running.current=true;setError('');setCopied(false);setResult(null);setPercent(0);
  try{await task(async()=>{
   setProgress('Opening the folder upload…');
   const manifest=Object.fromEntries(selected.files.map(({file,path})=>[path,{size:file.size}]));
   const start=await api('demo_begin',{project_id:project.id,request_id:crypto.randomUUID(),files:manifest});
   let next=0,done=0,stopped=false;
   try{
    const worker=async()=>{try{while(!stopped){const index=next++;if(index>=selected.files.length)return;const item=selected.files[index],content=await encodedFile(item.file);let sent=false;
     for(let attempt=0;attempt<3&&!sent&&!stopped;attempt++){try{await api('demo_file',{id:start.id,path:item.path,content});sent=true;}catch(e){if(attempt===2){stopped=true;throw e;}await pause(500*(attempt+1));}}
     if(sent){done++;setPercent(Math.round(done/selected.files.length*90));setProgress('Uploading website files · '+done+' of '+selected.files.length+(selected.skipped?' · '+selected.skipped+' development files skipped':''));}
    }}catch(e){stopped=true;throw e;}};
    const uploads=await Promise.allSettled([worker(),worker()]);const failed=uploads.find(r=>r.status==='rejected');if(failed)throw failed.reason;
   }catch(e){await api('demo_cancel',{id:start.id}).catch(()=>{});setProgress('Upload stopped. Your previous demo is still available.');throw e;}
   setPercent(95);setProgress('Creating your 24-hour demo link…');sessionStorage.setItem(key,start.id);setPending(start.id);
   let response;try{response=await api('demo_finish',{id:start.id});}catch{response={state:'deploying'};}
   await waitForDemo(start.id,response);
  });}finally{running.current=false;}
 }
 function choose(){if(pending){checkProgress();return;}if(!input.current)return;input.current.value='';input.current.click();}
 return <section className="panel folder-demo-panel"><span className="eyebrow">A FIRST LOOK, TOGETHER</span><h3>Create a customer demo</h3><p>Select the finished website folder. Canvas uploads its pages and assets, creates a 24-hour link and opens it in the customer’s demo screen.</p><input ref={input} className="sr-only" type="file" webkitdirectory="" directory="" multiple tabIndex={-1} aria-label="Select the website folder" onChange={upload}/><button className="button" type="button" disabled={busy} onClick={choose}>{busy?'Preparing demo…':pending?'Check demo progress ↗':'＋ Create demo link'}</button><p className="small">Use a folder containing index.html, or a built dist folder. Only select files intended for the customer’s website: anyone with the demo link can view them.</p><p className="small">Up to 100 MB per demo, 10 MB per file and 5,000 files. The free pilot allows 10 demos per day across the studio. Creating a demo uses no customer credits.</p>{error&&<p className="demo-error" role="alert">{error}</p>}{progress&&<div className="demo-progress" aria-live="polite"><progress value={percent} max="100" aria-label="Demo preparation progress"/><p>{progress}</p></div>}{result&&<div className="demo-link-result"><b>Your demo link</b><a href={result.url} target="_blank" rel="noreferrer">{result.url}</a><p className="small">Expires {displayDate(result.expires_at)}.</p><button className="button secondary" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(result.url);setCopied(true);}catch{setError('Copy the demo address shown above.');}}}>{copied?'Link copied ✓':'Copy demo link'}</button></div>}</section>;
}
