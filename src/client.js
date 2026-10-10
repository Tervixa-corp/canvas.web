import {createClient} from '@supabase/supabase-js';
let client;
export async function connect(){
 if(client)return client;
 let config={url:import.meta.env.VITE_SUPABASE_URL,key:import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY};
 if(!config.url||!config.key){const r=await fetch('/api/config');if(r.ok)config=await r.json();}
 if(!config.url||!config.key)throw new Error('Canvas accounts are being connected. Please come back shortly or email Hritvik.');
 client=createClient(config.url,config.key,{auth:{flowType:'pkce',detectSessionInUrl:true}});return client;
}
export async function api(action,payload={}){const s=await connect();const {data,error}=await s.functions.invoke('canvas-api',{body:{action,...payload},...(['demo_file','demo_begin'].includes(action)?{headers:{'x-canvas-demo-file':'1'}}:{})});if(error){let message=error.message;try{message=(await error.context.json()).error||message;}catch{}throw new Error(message);}if(data?.error)throw new Error(data.error);return data;}
export async function generate(payload){const s=await connect();const {data:{session}}=await s.auth.getSession();if(!session)throw new Error('Please sign in first.');const r=await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw new Error(d.error||'The draft could not be created.');return d;}
export const route=(path)=>{window.location.hash=path;};

export function visiblePoll(run,interval){
 let active=true,running=false;
 const tick=async()=>{if(!active||running||document.visibilityState!=='visible')return;running=true;try{await run();}catch{}finally{running=false;}};
 const timer=setInterval(tick,interval);document.addEventListener('visibilitychange',tick);
 return()=>{active=false;clearInterval(timer);document.removeEventListener('visibilitychange',tick);};
}
