// Free-pilot helpers. All writes use the service-only quota and audit functions.
export function needsSecondStep(user:any,token:string) {
  const verified=user.factors?.some((factor:any)=>factor.status==='verified');
  if(!verified)return false;
  try {const part=token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
    const claims=JSON.parse(atob(part));return claims.sub!==user.id||claims.aal!=='aal2';
  } catch {return true;}
}

export async function pilotRpc(db:any,actor:string|null,action:string,data:any={}) {
  const r=await db.rpc('canvas_pilot',{p_actor:actor,p_action:action,p_data:data});
  if(r.error)throw Object.assign(new Error(r.error.message),{status:action==='limit'?429:400});
  return r.data;
}

export async function boundedText(req:Request,limit:number) {
  if(Number(req.headers.get('Content-Length'))>limit)throw Object.assign(new Error('This request is too large.'),{status:413});
  const reader=req.body?.getReader();if(!reader)return '';
  const chunks:Uint8Array[]=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;
    if(size>limit){await reader.cancel();throw Object.assign(new Error('This request is too large.'),{status:413});}chunks.push(value);}
  const all=new Uint8Array(size);let offset=0;for(const chunk of chunks){all.set(chunk,offset);offset+=chunk.length;}
  return new TextDecoder().decode(all);
}

export async function uploadAsset(req:Request,db:any,respond:any) {
  const token=req.headers.get('Authorization')?.replace(/^Bearer\s+/i,'');
  if(!token)return respond({error:'Please sign in.'},401);
  const auth=await db.auth.getUser(token);if(auth.error||!auth.data.user)return respond({error:'Please sign in again.'},401);
  const user=auth.data.user;
  if(needsSecondStep(user,token))return respond({error:'Complete the second sign-in step before uploading.'},403);
  await pilotRpc(db,user.id,'limit',{kind:'upload_asset'});
  if(Number(req.headers.get('Content-Length'))>5500000)return respond({error:'Upload one file of 5 MB or less.'},413);
  const reader=req.body?.getReader();if(!reader)return respond({error:'Choose a file.'},400);
  const chunks:Uint8Array[]=[];let length=0;
  while(true){const {done,value}=await reader.read();if(done)break;length+=value.length;
    if(length>5500000){await reader.cancel();return respond({error:'Upload one file of 5 MB or less.'},413);}chunks.push(value);}
  const body=new Uint8Array(length);let offset=0;for(const chunk of chunks){body.set(chunk,offset);offset+=chunk.length;}
  const form=await new Response(body,{headers:{'Content-Type':req.headers.get('Content-Type')||''}}).formData();const file=form.get('file');
  if(!(file instanceof File)||file.size<1||file.size>5242880)return respond({error:'Upload one image or PDF of 5 MB or less.'},400);
  const bytes=new Uint8Array(await file.arrayBuffer());
  const head=new TextDecoder().decode(bytes.slice(0,12));
  const mime=bytes[0]===255&&bytes[1]===216&&bytes[2]===255?'image/jpeg':
    bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71?'image/png':
    head.startsWith('RIFF')&&head.slice(8,12)==='WEBP'?'image/webp':head.startsWith('%PDF-')?'application/pdf':null;
  if(!mime)return respond({error:'Use a JPEG, PNG, WebP image or a PDF. Other file types are not accepted.'},400);
  const id=crypto.randomUUID();const extension=mime==='application/pdf'?'pdf':mime.split('/')[1];
  const asset=await pilotRpc(db,user.id,'reserve_asset',{id,project_id:String(form.get('project_id')||''),name:file.name.replace(/[\u0000-\u001f]/g,''),object_path:id+'.'+extension,size_bytes:bytes.length,mime_type:mime});
  try {
    const stored=await db.storage.from('canvas-files').upload(asset.object_path,bytes,{contentType:mime,upsert:false});
    if(stored.error)throw stored.error;
    await pilotRpc(db,user.id,'finish_asset',{id,state:'ready'});
    await pilotRpc(db,user.id,'event',{action:'file_uploaded',project_id:asset.project_id}).catch(()=>{});
    return respond({asset:{...asset,state:'ready'}});
  } catch {
    // Keep the reservation until removal succeeds, so an orphan never frees quota.
    const removed=await db.storage.from('canvas-files').remove([asset.object_path]);
    if(!removed.error)await pilotRpc(db,user.id,'finish_asset',{id,state:'failed'});
    return respond({error:'The upload could not finish. Your project and existing files are unchanged.'},503);
  }
}

export async function handlePilot({db,action,data,user,admin,config,respond,requireAdmin}:any) {
  if(action==='files') {
    let q=db.from('canvas_assets').select('*').eq('project_id',data.project_id).eq('state','ready').order('created_at',{ascending:false});
    if(!admin)q=q.eq('user_id',user.id);const r=await q;if(r.error)throw r.error;
    return respond({files:r.data,allowance:26214400,file_limit:5242880});
  }
  if(['file_link','delete_file'].includes(action)) {
    let q=db.from('canvas_assets').select('*').eq('id',data.id).eq('state','ready');if(!admin)q=q.eq('user_id',user.id);
    const r=await q.maybeSingle();if(r.error||!r.data)return respond({error:'This file is not available.'},404);
    if(action==='file_link') {const link=await db.storage.from('canvas-files').createSignedUrl(r.data.object_path,600,{download:r.data.name});
      if(link.error)throw link.error;return respond({url:link.data.signedUrl});}
    const removed=await db.storage.from('canvas-files').remove([r.data.object_path]);if(removed.error)throw removed.error;
    await pilotRpc(db,user.id,'finish_asset',{id:r.data.id,state:'failed'});await pilotRpc(db,user.id,'event',{action:'file_removed',project_id:r.data.project_id});
    return respond({removed:true});
  }
  if(action==='privacy_request')return respond(await pilotRpc(db,user.id,'privacy_request',{kind:data.kind,note:String(data.note||'').slice(0,1000)}));
  if(action==='my_data')return respond(await pilotRpc(db,user.id,'user_export'));
  if(action==='admin_operations') {
    requireAdmin();const stats=await pilotRpc(db,user.id,'operations');
    return respond({...stats,merchant_approved:config.merchant_approved===true,paid_ai_enabled:config.pilot_paid_ai_enabled===true,email_sender_verified_at:config.email_sender_verified_at||null,spending_mode:'free-pilot'});
  }
  if(action==='admin_backup') {
    requireAdmin();await pilotRpc(db,user.id,'limit',{kind:'admin_backup'});
    const snapshot=await pilotRpc(db,user.id,'backup');
    if(JSON.stringify(snapshot).length>24000000)return respond({error:'This records export is too large for the browser. Use the documented database export process.'},413);
    return respond(snapshot);
  }
  if(action==='backup_prepared') {
    requireAdmin();await pilotRpc(db,user.id,'event',{action:'backup_download_prepared'});return respond({recorded:true});
  }
  if(action==='publish_preview') {
    const slug=String(data.slug||'');
    if(!/^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/.test(slug))return respond({error:'Choose a 3–40 character link name using lowercase letters, numbers and hyphens.'},400);
    let q=db.from('canvas_projects').select('id,user_id').eq('id',data.project_id);if(!admin)q=q.eq('user_id',user.id);
     const p=await q.maybeSingle();if(p.error||!p.data)return respond({error:'This project is not available.'},404);
     // Use the customer's transaction so approval and human-build payment remain mandatory for an owner launch.
     const published=await pilotRpc(db,p.data.user_id,'publish_preview',{project_id:p.data.id,slug,request_id:data.request_id});
    await pilotRpc(db,user.id,'event',{action:'canvas_link_published',project_id:data.project_id});return respond(published);
  }
  return null;
}
