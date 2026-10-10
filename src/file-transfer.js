import {api} from './client';
export const fileSize=n=>{n=Number(n)||0;return n>=1073741824?(n/1073741824).toFixed(1)+' GB':n>=1048576?(n/1048576).toFixed(1)+' MB':n>=1024?(n/1024).toFixed(1)+' KB':n+' bytes';};
export async function uploadFile(entry,projectId,{signal,onProgress=()=>{}}={}){
 let permit=await api('file_prepare',{id:entry.id,project_id:projectId,name:entry.file.name,size_bytes:entry.file.size,mime_type:entry.file.type});
 if(permit.received){onProgress(entry.file.size);return;}
 let issued=Date.now();
 async function request(kind,method='GET',chunk=null,offset=0){
  signal?.throwIfAborted();
  if(Date.now()-issued>45*60000){permit=await api('file_resume',{id:entry.id});issued=Date.now();}
  const r=await fetch(permit.endpoint+'/'+kind+'/'+entry.id,{method,headers:{'x-canvas-ticket':permit.ticket,...(chunk?{'Content-Type':'application/octet-stream','x-canvas-offset':String(offset)}:{})},body:chunk||undefined,signal:signal?AbortSignal.any([signal,AbortSignal.timeout(90000)]):AbortSignal.timeout(90000)});
  let d;try{d=await r.json();}catch{throw new Error('The laptop connection is unavailable. Your original file is still on this device.');}
  if(!r.ok)throw Object.assign(new Error(d.error||'The transfer could not finish.'),{status:r.status});return d;
 }
 let progress=await request('upload'),offset=Number(progress.offset)||0;onProgress(offset);if(progress.received)return;
 while(offset<entry.file.size){
  const chunk=entry.file.slice(offset,Math.min(offset+permit.chunk_size,entry.file.size));let result;
  for(let attempt=0;attempt<3;attempt++){
   try{result=await request('upload','PUT',chunk,offset);break;}
   catch(e){if(e.name==='AbortError'||attempt===2||(e.status&&![409,429,503].includes(e.status)))throw e;
    await new Promise(resolve=>setTimeout(resolve,1000*(attempt+1)));signal?.throwIfAborted();const s=await request('upload');if(s.received){onProgress(entry.file.size);return;}if(Number(s.offset)!==offset){result=s;break;}}
  }
  const next=Number(result.offset);if(!Number.isSafeInteger(next)||next<=offset||next>entry.file.size)throw new Error('The received length does not match. Retry this file.');offset=next;onProgress(offset);
 }
 const finished=await request('finish','POST');if(!finished.received)throw new Error('The laptop has not confirmed receipt yet.');
}
export async function downloadProjectFile(file,{admin=false}={}){
 if(admin){
  const d=await api('file_admin_save',{id:file.id});
  const r=await fetch(d.endpoint+'/save/'+file.id,{method:'POST',headers:{'x-canvas-ticket':d.ticket},signal:AbortSignal.timeout(300000)});
  const saved=await r.json();if(!r.ok)throw new Error(saved.error||'The asset could not be saved.');return saved;
 }
 const d=await api('file_link',{id:file.id});
 // Content-Disposition on the receiver makes cross-origin attachments downloadable.
 const a=document.createElement('a');a.href=d.url;a.rel='noreferrer';a.download=file.name;document.body.appendChild(a);a.click();a.remove();
 return {download_started:true};
}
