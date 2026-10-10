import React,{useEffect,useRef,useState} from 'react';
import {api,visiblePoll} from './client';
import './transfers.css';
const bytes=n=>{n=Number(n)||0;return n>=1073741824?(n/1073741824).toFixed(1)+' GB':n>=1048576?(n/1048576).toFixed(1)+' MB':n>=1024?(n/1024).toFixed(1)+' KB':n+' bytes';};
const time=s=>s?new Date(s).toLocaleString('en-IN'):'Waiting for the laptop';
export function ProjectFiles({project,admin=false}){
 const [records,setRecords]=useState(null),[queue,setQueue]=useState([]),[busy,setBusy]=useState(false),[error,setError]=useState(''),[note,setNote]=useState(''),[page,setPage]=useState(0);
 const running=useRef(false),controller=useRef(null),alive=useRef(true),items=useRef([]),projectRef=useRef(project.id);
 useEffect(()=>{items.current=[];setQueue([]);setRecords(null);setPage(0);setError('');setNote('');},[project.id]);
 async function reload(){const r=await api('files',{project_id:project.id,page});if(alive.current&&projectRef.current===project.id)setRecords(r);}
 useEffect(()=>{alive.current=true;projectRef.current=project.id;reload().catch(e=>setError(e.message));const stop=visiblePoll(()=>reload().catch(()=>{}),30000);return()=>{alive.current=false;controller.current?.abort();stop();};},[project.id,page]);
 function update(id,patch){items.current=items.current.map(i=>i.id===id?{...i,...patch}:i);if(alive.current)setQueue([...items.current]);}
 async function transfer(entry){
  let permit=await api('file_prepare',{id:entry.id,project_id:project.id,name:entry.file.name,size_bytes:entry.file.size,mime_type:entry.file.type});if(permit.received)return;
  let issued=Date.now();
  async function request(kind,method='GET',chunk=null,offset=0){
   if(controller.current.signal.aborted)throw new DOMException('Transfer paused.','AbortError');
   if(Date.now()-issued>45*60000){permit=await api('file_resume',{id:entry.id});issued=Date.now();}
   const r=await fetch(permit.endpoint+'/'+kind+'/'+entry.id,{method,headers:{'x-canvas-ticket':permit.ticket,...(chunk?{'Content-Type':'application/octet-stream','x-canvas-offset':String(offset)}:{})},body:chunk||undefined,signal:AbortSignal.any([controller.current.signal,AbortSignal.timeout(90000)])});
   let d;try{d=await r.json();}catch{throw new Error('The laptop connection is unavailable. Your original file is still on this device.');}
   if(!r.ok)throw Object.assign(new Error(d.error||'The transfer could not finish.'),{status:r.status});return d;
  }
  let progress=await request('upload'),offset=Number(progress.offset)||0;if(progress.received)return;
  while(offset<entry.file.size){
   const chunk=entry.file.slice(offset,Math.min(offset+permit.chunk_size,entry.file.size));let result;
   for(let attempt=0;attempt<3;attempt++){
    try{result=await request('upload','PUT',chunk,offset);break;}
    catch(e){if(e.name==='AbortError'||attempt===2||(e.status&&![409,429,503].includes(e.status)))throw e;
     await new Promise(resolve=>setTimeout(resolve,1000*(attempt+1)));const s=await request('upload');if(s.received)return;if(Number(s.offset)!==offset){result=s;break;}}
   }
   const next=Number(result.offset);if(!Number.isSafeInteger(next)||next<=offset||next>entry.file.size)throw new Error('The received length does not match. Retry this file.');offset=next;update(entry.id,{sent:offset});
  }
  const finished=await request('finish','POST');if(!finished.received)throw new Error('The laptop has not confirmed receipt yet.');
 }
 async function send(){
  if(running.current)return;running.current=true;controller.current=new AbortController();setBusy(true);setError('');setNote('');let complete=0;
  try{for(const entry of items.current){if(entry.state==='done')continue;if(controller.current.signal.aborted)break;update(entry.id,{state:'sending',message:''});
   try{await transfer(entry);update(entry.id,{state:'done',sent:entry.file.size,message:'Received on Hritvik’s laptop'});complete++;}
   catch(e){update(entry.id,{state:e.name==='AbortError'?'waiting':'failed',message:e.name==='AbortError'?'Paused — retry to resume':e.message});if(e.name==='AbortError')break;setError(e.message);if(!e.status||e.status===503)break;}
  }}finally{running.current=false;if(alive.current){setBusy(false);setNote(complete?complete+' file'+(complete===1?'':'s')+' received on the laptop.':'Your selected files stay on this device until transfer finishes.');await reload().catch(()=>{});}}
 }
 async function remove(file){if(!window.confirm('Remove this file from the project and request deletion of its laptop copy? Previous private backup versions may remain.'))return;setError('');try{await api('delete_file',{id:file.id});setNote('Removal requested. The laptop will delete its copy when connected.');await reload();}catch(e){setError(e.message);}}
 const online=!!records?.online,waiting=queue.filter(q=>q.state!=='done').length;
 return <section className="panel project-files"><p className="eyebrow">PRIVATE FILE TRANSFER</p><h3>{admin?'Receive files and send deliverables.':'Send your project files.'}</h3><p>{admin?'Customer files arrive directly on your laptop. Upload deliverables here to share them privately with this customer.':'Select photos, documents, videos or website files together and send them to Hritvik.'} File contents are kept on the studio laptop and are not published automatically.</p>
  <div className={'laptop-banner '+(online?'online':'offline')}><span className="laptop-dot"/><div><b>{online?'Hritvik’s laptop is available':'Hritvik’s laptop is offline'}</b><span>{online?'Ready to receive your files.':'Keep your files and retry when the laptop is online.'}</span></div><button className="text-link" disabled={busy} onClick={()=>reload().catch(e=>setError(e.message))}>Refresh</button></div>
  {error&&<p className="notice error" role="alert">{error}</p>}{note&&<p className="notice" role="status">{note}</p>}
  <label className="batch-file-picker">Choose files — no limit on the number selected<input type="file" multiple disabled={busy} onChange={e=>{const selected=Array.from(e.target.files||[]);items.current=selected.map(file=>({id:crypto.randomUUID(),file,state:'waiting',sent:0}));setQueue([...items.current]);setError('');setNote('');}}/></label>
  <p className="small">Original file quality is preserved. Files transfer one at a time in small parts. Keep this page open while sending. Available laptop space and connection speed determine how much can be received.</p>
  {queue.length>0&&<><div className="batch-toolbar"><b>{queue.length} selected · {queue.filter(q=>q.state==='done').length} received</b>{busy?<button className="button secondary" onClick={()=>controller.current?.abort()}>Pause transfer</button>:<button className="button" disabled={!online||!waiting} onClick={send}>{queue.some(q=>q.sent>0||q.state==='failed')?'Retry remaining files ↗':'Send selected files ↗'}</button>}</div><ul className="transfer-queue">{queue.map(q=><li key={q.id}><div><b>{q.file.name}</b><span>{bytes(q.file.size)} · {q.state==='sending'?'Sending '+Math.round(q.sent/Math.max(q.file.size,1)*100)+'%':q.message||'Waiting to send'}</span></div><progress value={q.state==='done'?Math.max(q.file.size,1):q.sent} max={Math.max(q.file.size,1)}/></li>)}</ul></>}
  <h4>Project files {records?.total?('('+records.total+')'):''}</h4>
  <ul className="file-list">{records?.files.map(f=><li key={f.id}><div><b>{f.name}</b><small>{bytes(f.size_bytes)} · {f.direction==='to_customer'?'From the studio':'Customer reference'} · {f.state==='ready'?'Received on laptop':f.state==='delete_requested'?'Removal pending':'Transfer incomplete'}{admin&&f.state==='ready'?' · '+(f.backup_state==='github'?'Private GitHub copy saved':f.backup_state==='local_only'?'Laptop copy only':'Backup pending'):''}</small></div>{f.state==='ready'&&<button className="text-link" disabled={!online} onClick={async()=>{setError('');try{const d=await api('file_link',{id:f.id});const a=document.createElement('a');a.href=d.url;a.rel='noreferrer';a.download=f.name;document.body.appendChild(a);a.click();a.remove();}catch(e){setError(e.message);}}}>Download</button>}{f.state!=='delete_requested'&&<button className="text-link" disabled={busy} onClick={()=>remove(f)}>Remove</button>}</li>)}</ul>
  {!records?.files.length&&<p className="small">Received files and incomplete transfers will appear here.</p>}
  {records?.total>100&&<div className="batch-toolbar"><button className="button secondary" disabled={page===0||busy} onClick={()=>setPage(p=>p-1)}>Previous</button><span>Page {page+1} of {Math.ceil(records.total/100)}</span><button className="button secondary" disabled={(page+1)*100>=records.total||busy} onClick={()=>setPage(p=>p+1)}>Next</button></div>}
  {admin&&<p className="small">Laptop file folder: Documents / Canvas Client Files. Last connection: {time(records?.last_seen)}.</p>}
 </section>;
}

export function LaptopOperations({status,onRefresh}){
 const [busy,setBusy]=useState(false),[note,setNote]=useState('');const backup=status?.backup||{};
 return <section className="panel laptop-operations"><p className="eyebrow">YOUR LAPTOP / PRIVATE BACKUPS</p><h3>Customer files stay with you.</h3><div className="service-checks"><div><b>Laptop receiver</b><span className={'connection-status '+(status?.online?'ready':'pending')}>{status?.online?'Available':'Offline'}</span></div><div><b>Files on laptop</b><span>{bytes(status?.stored_bytes)}</span></div><div><b>Free disk space</b><span>{bytes(status?.free_bytes)}</span></div><div><b>Private GitHub backup</b><span>{backup.state==='ready'?'Saved':backup.state==='local_only'?'Some files kept locally':backup.state==='failed'?'Needs attention':'Preparing / waiting'}</span></div></div><p>{backup.message||'The companion backs up project records, website versions and supported received files privately while your laptop is online.'}</p><p className="small">Last successful backup: {time(backup.last_success)} · {backup.files||0} files in GitHub · {backup.local_only||0} files kept locally.</p><a className="text-link" href="https://github.com/Tervixa-corp/canvas.customer-backups" target="_blank" rel="noreferrer">Open private backup repository ↗</a><button className="button secondary" disabled={busy||!status?.online} onClick={async()=>{setBusy(true);try{await api('admin_backup_now');setNote('Backup requested. The laptop companion will prepare it shortly.');await onRefresh();}catch(e){setNote(e.message);}finally{setBusy(false);}}}>Back up now ↗</button>{note&&<p className="notice" role="status">{note}</p>}<p className="small">GitHub copies are encrypted. Automatic file backups support up to 50 MB per file and 200 MB total current content, with a repository history safeguard. Larger media remains on the laptop. Store a separate copy of your recovery key from Documents / Canvas Recovery so it survives a laptop failure. File transfers and downloads stop while your laptop is off or asleep.</p></section>;
}
