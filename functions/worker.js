const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
async function backend(env,action,body={},token,timeout=15000){
  const r=await fetch(env.SUPABASE_URL+'/functions/v1/canvas-api',{method:'POST',headers:{'Content-Type':'application/json',apikey:env.SUPABASE_PUBLISHABLE_KEY,...(token?{Authorization:token}:{}),'x-canvas-worker':env.CANVAS_WORKER_SECRET||''},body:JSON.stringify({action,...body}),signal:AbortSignal.timeout(timeout)});
 const data=await r.json();if(!r.ok)throw Object.assign(new Error(data.error||'Canvas is unavailable'),{status:r.status});return data;
}
async function limitedText(request,max){
 if(Number(request.headers.get('Content-Length'))>max)throw Object.assign(new Error('Please shorten this request.'),{status:413});
 const reader=request.body?.getReader();if(!reader)return '';const chunks=[];let size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>max){await reader.cancel();throw Object.assign(new Error('Please shorten this request.'),{status:413});}chunks.push(value);}
 const bytes=new Uint8Array(size);let at=0;for(const value of chunks){bytes.set(value,at);at+=value.length;}return new TextDecoder().decode(bytes);
}
async function cached(request,context,seconds,make){
 // Only public responses use this cache. Account, payment and project requests bypass it.
 const u=new URL(request.url);u.search='';const key=new Request(u.toString(),{method:'GET'});
 if(request.method==='GET'){const hit=await caches.default.match(key);if(hit)return hit;}
 const result=await make();
 if(request.method==='GET'&&result.ok){const copy=new Response(result.body,{status:result.status,headers:result.headers});copy.headers.set('Cache-Control','public,max-age='+seconds);context.waitUntil(caches.default.put(key,copy.clone()).catch(()=>{}));return copy;}
 return result;
}
function securePage(response,path){
 const result=new Response(response.body,{status:response.status,headers:response.headers});
 result.headers.set('X-Content-Type-Options','nosniff');result.headers.set('Referrer-Policy','strict-origin-when-cross-origin');
 result.headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');result.headers.set('Strict-Transport-Security','max-age=31536000');
 const offline=path==='/backup-reader.html'||path==='/backup-reader';
   result.headers.set('Content-Security-Policy',offline?"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'":"default-src 'self'; script-src 'self' https://checkout.razorpay.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https: data: blob:; media-src 'self' blob: https://canvas-files.tervixa.in; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://*.razorpay.com https://canvas-files.tervixa.in https://www.googleapis.com; frame-src https: about:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
 return result;
}
function demoPage(data){
 const escape=value=>String(value||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ready=data.status==='ready',expired=data.status==='expired',nonce=crypto.randomUUID().replace(/-/g,'');
 let source='';if(ready){const address=new URL(data.url);if(address.protocol!=='https:'||!address.hostname.endsWith('.tervixa-canvas-demos.pages.dev'))throw new Error('The demo address is unavailable.');source=address.href;}
 const deadline=ready?new Date(data.expires_at).getTime():0;if(ready&&!Number.isFinite(deadline))throw new Error('The demo expiry is unavailable.');
 const message=expired?'This 24-hour demo has expired. Ask Hritvik for a fresh preview.':'This demo is not available yet. Ask Hritvik to share the latest preview.';
 // Only this trusted wrapper runs on Canvas. All uploaded scripts run on the separate preview origin.
  const bridge=ready?`(()=>{
   const frame=document.getElementById('preview'),previewOrigin=${JSON.stringify(new URL(source).origin)};
   let parentOrigin='https://canvas.tervixa.in';
   const allowed=value=>{try{const u=new URL(value);return (u.protocol==='https:'&&(u.hostname==='canvas.tervixa.in'||u.hostname==='tervixa-canvas.pages.dev'||u.hostname.endsWith('.tervixa-canvas.pages.dev')))||(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)&&u.port==='4196');}catch{return false;}};
   const connect=()=>frame?.contentWindow?.postMessage({type:'canvas-demo-command',action:'connect'},previewOrigin);
   frame.addEventListener('load',connect);
   window.addEventListener('message',event=>{
    if(event.source===frame.contentWindow&&event.origin===previewOrigin&&event.data?.type==='canvas-demo-navigation'){
     try{const u=new URL(event.data.url);if(u.origin!==previewOrigin)return;if(window.parent!==window)window.parent.postMessage({type:'canvas-demo-navigation',url:u.href,title:String(event.data.title||'').slice(0,200),home:previewOrigin+'/'},parentOrigin);}catch{}return;
    }
    if(window.parent===window||event.source!==window.parent||!allowed(event.origin)||event.data?.type!=='canvas-demo-command')return;
    parentOrigin=event.origin;const action=event.data.action;
    if(['connect','reload'].includes(action))frame.contentWindow.postMessage({type:'canvas-demo-command',action},previewOrigin);
    else if(action==='navigate'){try{const u=new URL(event.data.url);if(u.origin===previewOrigin)frame.contentWindow.postMessage({type:'canvas-demo-command',action,url:u.href},previewOrigin);}catch{}}
   });
   connect();
   setTimeout(()=>{frame.remove();const box=document.createElement('div');box.className='expired';box.textContent='This 24-hour demo has expired. Ask Hritvik for a fresh preview.';document.body.append(box);},Math.max(0,${deadline}-Date.now()));
  })();`:'';
  const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>'+escape(data.title||'Website demo')+' · Canvas demo</title><style>html,body{margin:0;width:100%;height:100%;font-family:system-ui,sans-serif;background:#f2f6f3;color:#254d40}iframe{display:block;border:0;width:100%;height:100%}.expired{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:100%;padding:32px;text-align:center}.expired div{max-width:440px}h1{font-size:30px}p{line-height:1.7}a{color:#215b4a}</style></head><body>'+(ready?'<iframe id="preview" title="'+escape(data.title)+' website preview" src="'+escape(source)+'" sandbox="allow-scripts allow-forms allow-same-origin" referrerpolicy="no-referrer"></iframe><script nonce="'+nonce+'">'+bridge+'</script>':'<main class="expired"><div><h1>'+(expired?'Demo expired':'Demo unavailable')+'</h1><p>'+message+'</p><a href="https://canvas.tervixa.in/#/workspace">Return to your Canvas workspace ↗</a></div></main>')+'</body></html>';
 const headers={'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store, max-age=0','CDN-Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow, noarchive','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-"+nonce+"'; frame-src "+(source?new URL(source).origin:"'none'")+"; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors https://canvas.tervixa.in https://tervixa-canvas.pages.dev https://*.tervixa-canvas.pages.dev http://localhost:4196 http://127.0.0.1:4196"};
 return new Response(html,{status:ready?200:expired?410:404,headers});
}
export default {async fetch(request,env,context){
 const u=new URL(request.url);const platform=['canvas.tervixa.in','tervixa-canvas.pages.dev','127.0.0.1','localhost'].includes(u.hostname)||u.hostname.endsWith('.tervixa-canvas.pages.dev');
 const configured=env.SUPABASE_URL&&env.SUPABASE_PUBLISHABLE_KEY;
 try{
  if(platform&&u.pathname.startsWith('/demo/')){
   if(!['GET','HEAD'].includes(request.method))return json({error:'Use GET'},405);
   if(!configured)return demoPage({status:'missing'});
   const path=u.pathname.replace(/\/$/,'');
   if(!/^\/demo\/[a-z0-9][a-z0-9-]{0,79}\/[a-z0-9][a-z0-9-]{0,79}$/.test(path))return demoPage({status:'missing'});
   const data=await backend(env,'demo_lookup',{path,review:u.searchParams.get('review')||''});
   if(data.status==='ready'&&u.searchParams.has('page')){
    const source=new URL(data.url),relative=u.searchParams.get('page');
    const selected=new URL(relative,source);
    if(selected.origin===source.origin&&!selected.username&&!selected.password)data.url=selected.href;
   }
   const page=demoPage(data);
   return request.method==='HEAD'?new Response(null,{status:page.status,headers:page.headers}):page;
  }
  if(!platform||u.pathname.startsWith('/s/')){
   if(!configured)return new Response('This website is not published yet.',{status:503});
   return await cached(request,context,60,async()=>{const data=await backend(env,'public_site',platform?{slug:u.pathname.slice(3).split('/')[0]}:{hostname:u.hostname});
    if(data.url&&!data.html)return Response.redirect(data.url,302);
    return new Response(data.html,{headers:{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"sandbox allow-popups allow-top-navigation-by-user-activation; default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src https: data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});
   });
  }
  if(u.pathname==='/api/health'){
   if(request.method!=='GET')return json({error:'Use GET'},405);
   return await cached(request,context,300,async()=>{try{if(!configured||!env.CANVAS_WORKER_SECRET)throw new Error('Not configured');const data=await backend(env,'health');return json({status:'operational',database:data.database===true,checked_at:data.checked_at});}catch{return json({status:'unavailable',database:false,checked_at:new Date().toISOString()},503);}});
  }
  if(u.pathname==='/api/status'){
   if(request.method!=='GET')return json({error:'Use GET'},405);
   return await cached(request,context,300,async()=>{const data=env.CANVAS_STATUS?await env.CANVAS_STATUS.get('report',{type:'json',cacheTtl:300}):null;return json(data||{checked_at:null,services:[],incidents:[],state:'pending'});});
  }
  if(u.pathname==='/api/config')return json({url:env.SUPABASE_URL||'',key:env.SUPABASE_PUBLISHABLE_KEY||''});
   if(u.pathname==='/api/drive/callback'){
    if(request.method!=='GET')return json({error:'Use GET'},405);
    const result=new URL('https://canvas.tervixa.in/');let fragment='/settings?';
    try{await backend(env,'drive_oauth_callback',{code:u.searchParams.get('code'),state:u.searchParams.get('state'),error:u.searchParams.get('error')},undefined,60000);fragment+='drive=connected';}
    catch(e){fragment+='drive_error='+encodeURIComponent(String(e.message||'Connection could not finish.').slice(0,250));}
    result.hash=fragment;return new Response(null,{status:303,headers:{Location:result.href,'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
   }
   const driveFile=/^\/api\/drive\/file\/([a-f0-9-]{36})$/.exec(u.pathname);
   if(driveFile){
    if(request.method!=='GET')return json({error:'Use GET'},405);
    const ticket=u.searchParams.get('ticket')||'';if(!/^[a-f0-9-]{72}$/.test(ticket))return json({error:'Sign in and click Download to access this file.'},403);
    const preview=u.searchParams.get('preview')==='1',owner_save=u.searchParams.get('owner_save')==='1';
    const permit=await backend(env,'drive_delivery',{id:driveFile[1],ticket,preview,owner_save});
    const range=request.headers.get('Range');if(range&&!/^bytes=(?:\d+-\d*|-\d+)$/.test(range))return json({error:'Invalid download range.'},416);
    // Never buffer a customer's file or expose the owner's Drive access token.
    const upstream=await fetch(permit.url,{headers:{Authorization:permit.authorization,...(range?{Range:range}:{})},redirect:'error'});
    if(!upstream.ok){await upstream.body?.cancel();return json({error:'The file is unavailable in Drive. Ask the sender to send it again.'},upstream.status===404?410:503);}
    const headers=new Headers({'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; sandbox; frame-ancestors 'none'",'Content-Type':permit.mime_type,'Content-Disposition':(preview?'inline':'attachment')+"; filename*=UTF-8''"+encodeURIComponent(permit.name),'Accept-Ranges':'bytes'});
    for(const name of ['Content-Length','Content-Range'])if(upstream.headers.has(name))headers.set(name,upstream.headers.get(name));
    return new Response(upstream.body,{status:upstream.status,headers});
   }
 if(u.pathname==='/api/generate'){
 if(request.method!=='POST')return json({error:'Use POST'},405);if(!configured||!env.CANVAS_WORKER_SECRET)return json({error:'The AI workspace is being connected. No credits have been used.'},503);const origin=request.headers.get('Origin');if(origin&&origin!==u.origin)return json({error:'Origin not permitted'},403);const raw=await limitedText(request,14000);const body=JSON.parse(raw);if(typeof body.prompt!=='string'||!body.prompt.trim()||body.prompt.length>3000)return json({error:'Describe the website or edit in 3,000 characters or fewer.'},400);const token=request.headers.get('Authorization');if(!token)return json({error:'Please sign in.'},401);
  const start=await backend(env,'start_generation',{project_id:body.project_id,request_id:body.request_id,prompt:body.prompt},token);if(start.job.state==='completed')return json({saved:true});if(start.job.already_exists&&start.job.state==='pending')return json({pending:true},202);if(start.job.state==='failed')return json({error:'This attempt has been refunded. Please start a fresh request.'},400);
 try{if(!env.AI)throw new Error('The AI service is not connected. Your credits have been returned.');const result=await Promise.race([env.AI.run('@cf/meta/llama-3.1-8b-instruct',{messages:[{role:'system',content:'You are the Canvas starter website assistant. Return ONLY one complete valid HTML document, starting <!doctype html> and ending </html>. Use inline CSS, thoughtful modern responsive design, semantic accessible text, and real placeholder copy relevant to the brief. Never include JavaScript, event handlers, iframes, forms requesting credentials, external scripts or backend claims. Use mailto or clearly labelled contact links instead of pretending a form works. Preserve existing content except the requested changes. Keep it under 18000 characters. No markdown explanations.'},{role:'user',content:'Brief: '+start.brief+'\n'+(start.html?'Existing HTML:\n'+start.html.slice(0,40000)+'\nRequested edit: ':'Create a starter for: ')+body.prompt}],max_tokens:6500,temperature:0.65}),new Promise((_,reject)=>setTimeout(()=>reject(new Error('The AI took too long. Your credits have been returned.')),110000))]);let html=String(result.response||'').replace(/^```(?:html)?\s*/i,'').replace(/```\s*$/,'').trim();const first=html.search(/<!doctype|<html/i);if(first>=0)html=html.slice(first);if(!/<html[\s>]/i.test(html)||!/<\/html>\s*$/i.test(html)||html.length<300||html.length>200000)throw new Error('The AI returned an incomplete page. Your credits have been returned.');html=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,'').replace(/<base\b[^>]*>/gi,'');await backend(env,'complete_generation',{job_id:start.job.id,html},token);return json({saved:true});
 }catch(error){await backend(env,'failed_generation',{job_id:start.job.id},token).catch(()=>{});return json({error:'The free AI service could not complete this request. Your credits are refunded. Please try again later or talk to Hritvik.'},503);}
 }

  return securePage(await env.ASSETS.fetch(request),u.pathname);
 }catch(e){return u.pathname.startsWith('/api/')?json({error:e.message},e.status||500):new Response(e.message||'Website not found',{status:e.status||404,headers:{'Content-Type':'text/plain','Cache-Control':'no-store'}});}
}};
