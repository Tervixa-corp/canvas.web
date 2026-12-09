import {AnimatedField as AnimatedInput,ConsoleShell,ConsoleHeader,ConsoleRail,ConsoleOverview,ProjectBrowser} from './workspace-ui';
import {DemoPreview,useDemoExpiry} from './folder-demos';
import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import DOMPurify from 'dompurify';
import {connect,api,route,visiblePoll} from './client';
import {humanPlans,money} from './plans';
import './style.css';
import {AccountChats,InvoicePage,InvoiceLink,checkout} from './commerce';
const AdminWorkspace=React.lazy(()=>import('./admin').then(module=>({default:module.AdminWorkspace})));

import {PlanCatalog,NewProject,ProjectPurchase,ProjectCredits,DomainShop} from './project-plans';
import {SecondStep,Security,StatusPage,ServiceTerms} from './pilot';
import {MobileNavigation} from './mobile-nav';
import './mobile.css';
import {CanvasMotion} from './canvas-motion';
import {AiStudio} from './ai-studio';
import './canvas-density.css';
import './canvas-atelier.css';
import './concert.css';
import './ai-workbench.css';
/* Public site — Canvas Atelier edition. Scoped to .canvas-public; the private
   console keeps its own tokens so embedded previews never inherit these values. */
import './vnext/tokens.css';
import './vnext/chrome.css';
import {SiteHeader,SiteFooter,AmbientCursor} from './vnext/Chrome';
import {CommandPalette} from './vnext/CommandPalette';
import {loadLenis} from './vnext/motion';
const SiteHome=React.lazy(()=>import('./vnext/Home').then(module=>({default:module.Home})));
const SiteWork=React.lazy(()=>import('./vnext/pages/Inner').then(module=>({default:module.WorkPage})));
const SitePlans=React.lazy(()=>import('./vnext/pages/Inner').then(module=>({default:module.PlansPage})));
const SiteHow=React.lazy(()=>import('./vnext/pages/Inner').then(module=>({default:module.HowPage})));

const Arrow=()=> <span aria-hidden="true">↗</span>;
function Brand(){return <a className="brand" href="#/"><img src="/canvas-mark.png" alt=""/><span>tervixa <b>canvas.</b><small>A PERSONAL WEB STUDIO</small></span></a>;}
function Button({children,to,secondary=false,...props}){return to?<a className={'button '+(secondary?'secondary':'')} href={'#'+to}>{children}<Arrow/></a>:<button className={'button '+(secondary?'secondary':'')} {...props}>{children}</button>;}
function Notice({children,error=false,warning=false}){return children?<div role={error?'alert':'status'} className={'notice '+(error?'error':warning?'warning':'')}>{children}</div>:null;}
function Loading({admin=false}){return <div className="loading"><span className="spinner"/>{admin?'Opening the studio…':'Opening Canvas…'}</div>;}
function PublicHeader({user,admin=false,current,onOpenSearch}){
 const path=current||location.hash.split('?')[0].slice(1)||'/';
 return <SiteHeader user={user} admin={admin} current={path} onOpenSearch={onOpenSearch}/>;
}
function PublicPage({path,children}){
 // The canvas-public wrapper owns every public token; nothing here leaks into the console.
 return <div className="canvas-public" data-public-route={path}>{children}</div>;
}
function Footer(){return <SiteFooter/>;}
function Home({onOpenSearch}){return <React.Suspense fallback={<Loading/>}><SiteHome onOpenSearch={onOpenSearch}/></React.Suspense>;}
function Work(){return <React.Suspense fallback={<Loading/>}><SiteWork/></React.Suspense>;}
function Plans(){return <React.Suspense fallback={<Loading/>}><SitePlans/></React.Suspense>;}
function How(){return <React.Suspense fallback={<Loading/>}><SiteHow/></React.Suspense>;}
function Auth({kind,onReady,next}){const signup=kind==='signup',admin=kind==='admin-login';const target=next?.startsWith('/')&&!next.startsWith('//')?next:admin?'/admin':'/workspace';const [busy,setBusy]=useState(false),[error,setError]=useState(''),[note,setNote]=useState(''),[providers,setProviders]=useState(null),[ready,setReady]=useState(false);useEffect(()=>{connect().then(async s=>{setReady(true);const r=await fetch(s.supabaseUrl+'/auth/v1/settings',{headers:{apikey:s.supabaseKey}});const d=await r.json();setProviders(d.external||{});}).catch(e=>{setProviders({});setError(e.message);});},[]);async function submit(e){e.preventDefault();setBusy(true);setError('');try{const form=new FormData(e.currentTarget);const s=await connect();const credentials={email:form.get('email'),password:form.get('password')};if(signup){const {data,error}=await s.auth.signUp({...credentials,options:{data:{full_name:form.get('name')},emailRedirectTo:location.origin+'/#'+target}});if(error)throw error;if(!data.session){setNote('Check your email to confirm your account, then sign in here.');return;}}else{const {error}=await s.auth.signInWithPassword(credentials);if(error)throw error;}const workspace=await onReady();route(workspace?.profile?.role==='admin'&&(target==='/workspace'||/^\/(new|start|buy)(\?|\/|$)/.test(target))?'/admin':target);}catch(e){setError(e.message);}finally{setBusy(false);}}
 async function oauth(provider){setBusy(true);try{const s=await connect();const {error}=await s.auth.signInWithOAuth({provider,options:{redirectTo:location.origin+'/#'+target}});if(error)throw error;}catch(e){setError(e.message);setBusy(false);}}
 async function reset(){const email=document.querySelector('[name=email]').value;if(!email){setError('Enter your email address first.');return;}try{const s=await connect();const {error}=await s.auth.resetPasswordForEmail(email,{redirectTo:location.origin+'/#/reset-password'});if(error)throw error;setNote('If this account exists, a reset link has been sent.');}catch(e){setError(e.message);}}
 return <section className="auth-layout canvas-auth"><div className="auth-story"><p className="v-index">Canvas / {admin?'Owner access':'Your workspace'}</p><h1>{admin?'Studio access':'Your Canvas workspace'}</h1><p>{admin?'Manage customers, projects and delivery. One owner, one console.':'Talk with Hritvik, review demos and launch your website.'}</p><div className="auth-symbol"><img src="/canvas-mark.png" alt=""/></div><ul aria-label="What you get"><li><i/>Private project workspace</li><li><i/>Demos, versions and notes in one place</li><li><i/>Direct conversation with Hritvik</li><li><i/>Care included from launch</li></ul></div><div className="auth-card"><div className="auth-heading"><h2>{signup?'Create your Canvas':admin?'Admin sign in':'Welcome back'}</h2><p>{signup?'Go straight to your dashboard after signing up. Your first project can use a 30-day trial or Try and pay.':admin?'Only the designated admin can enter the studio.':'Your projects and conversation are waiting for you.'}</p></div><Notice error>{error}</Notice><Notice>{note}</Notice>{!admin&&<><div className="oauth-buttons">{[['google','G','Google'],['github','⌘','GitHub']].map(([id,symbol,label])=><button disabled={busy||!providers?.[id]} key={id} onClick={()=>oauth(id)}><b>{symbol}</b>Continue with {label}{!providers?.[id]&&<small>{providers?'Not connected yet':'Checking connection…'}</small>}</button>)}</div><div className="divider">or use your email</div></>}<form onSubmit={submit} className="auth-animated-form">
  {signup && (
    <div style={{ marginBottom: '1.25rem' }}>
      <AnimatedInput
        label="Your name"
        name="name"
        autoComplete="name"
        required
        maxLength="80"
      />
    </div>
  )}
  <div style={{ marginBottom: '1.25rem' }}>
    <AnimatedInput
      label="Email address"
      name="email"
      type="email"
      autoComplete="email"
      defaultValue={admin ? 'hritvikkrishnansajeev@gmail.com' : ''}
      required
    />
  </div>
  <div style={{ marginBottom: '1.5rem' }}>
    <AnimatedInput
      label="Password"
      name="password"
      type="password"
      autoComplete={signup ? 'new-password' : 'current-password'}
      required
      minLength={signup ? 12 : 8}
    />
  </div>
  <Button disabled={busy || !ready}>
    {busy ? 'One moment…' : signup ? 'Create account' : admin ? 'Open the studio' : 'Sign in'}
    <Arrow/>
  </Button>
</form>{!signup&&<button className="text-link" onClick={reset}>Forgot your password?</button>}{!admin&&<p className="small auth-switch">{signup?'Already have an account? ':'New to Canvas? '}<a href={(signup?'#/login':'#/signup')+(next?'?next='+encodeURIComponent(target):'')}>{signup?'Sign in':'Create an account'}</a></p>}<p className="small">Read our <a href="#/privacy">privacy and service information</a>. {admin?'Studio tools and customer records are restricted to the designated owner.':'Your private workspace is shared only with you and Hritvik.'}</p></div></section>;}

function ResetPassword(){const [error,setError]=useState(''),[note,setNote]=useState('');return <section className="section wrap"><div className="auth-card"><h2>A fresh password.</h2><Notice error>{error}</Notice><Notice>{note}</Notice><form onSubmit={async e=>{e.preventDefault();const password=new FormData(e.currentTarget).get('password');try{const s=await connect();const {error}=await s.auth.updateUser({password});if(error)throw error;setNote('Password updated. You can open your workspace.');}catch(e){setError(e.message);}}}><label>New password<input name="password" type="password" minLength="12" required/></label><Button>Save password</Button></form><a href="#/workspace">Open workspace ↗</a></div></section>;}
function Workspace({user,data,refresh,page,params,flow,invoice}){const initialProject=params?.get('project');const [error,setError]=useState(''),[busy,setBusy]=useState(false),[active,setActive]=useState(initialProject||null),[tab,setTab]=useState('preview');const projects=data.projects||[];const project=projects.find(p=>p.id===active)||projects[0];const profile=data.profile;const showProjectCredits=project?.kind==='ai'&&!['new','purchase'].includes(page)&&(page!=='ai'||initialProject===project.id);const credits=showProjectCredits?(project.billing_model==='project'?project.ai_credits:profile.credits)||0:profile.credits||0;
 const aiWorkspace=page==='ai'&&projects.find(item=>item.id===initialProject)?.kind==='ai';
 const demoExpired=useDemoExpiry(project);
 useEffect(()=>setTab('preview'),[project?.id,project?.latest_version_id]);
 useEffect(()=>{if(initialProject)setActive(initialProject);},[initialProject]);
 useEffect(()=>{return visiblePoll(refresh,page==='workspace'?15000:60000);},[refresh,page]);
 async function task(fn){setError('');setBusy(true);try{await fn();await refresh();}catch(e){setError(e.message);}finally{setBusy(false);}}

 async function publish(e){e.preventDefault();const form=new FormData(e.currentTarget);await task(()=>api('publish',{project_id:project.id,mode:form.get('mode'),domain:form.get('domain'),slug:form.get('slug'),request_id:crypto.randomUUID()}));}
 const safeHtml=DOMPurify.sanitize(project?.latest_html||'',{WHOLE_DOCUMENT:true,ADD_TAGS:['style'],FORBID_TAGS:['script','iframe','object','embed','base'],FORBID_ATTR:['srcdoc']});
 return <ConsoleShell activeView={page} className={aiWorkspace?'ai-workspace cc-is-editor':''}>
 {!aiWorkspace&&<ConsoleHeader current={page} name={profile.full_name||user.email||'Your Canvas'} onSearch={query=>route('/workspace?q='+encodeURIComponent(query))}/>}
 <ConsoleRail current={page} items={[['workspace','Projects'],['ai','Canvas AI'],['chat','Conversations'],['billing','Plans & credits'],['domains','Domains & launch'],['security','Account security']]} onSignOut={async()=>{const s=await connect();await s.auth.signOut();route('/');}}/>
 <div className="workspace-main"><header className="workspace-top"><div><h1>{page==='new'||page==='purchase'?'New project':page==='ai'?'Canvas AI':page==='invoice'?'Invoice':page==='chat'?'Conversation':page==='billing'?'Plans & credits':page==='domains'?'Domains & launch':page==='security'?'Account security':'Projects'}</h1></div><a className={'credits-badge '+(credits<=20?'low':'')} href="#/billing"><span>✦</span>{credits} credits<small>{showProjectCredits?'This AI project':'Account balance'}</small></a></header><Notice error>{error}</Notice>{busy&&<div className="busy-line" role="status">Working on it. You can stay right here…</div>}
 {page==='workspace'&&<><ConsoleOverview data={data}/>{projects.length>0&&<><div className="cc-section-heading"><h2>Your projects</h2><p>Open a project to review its drafts and next steps.</p></div><ProjectBrowser projects={projects} active={project?.id} initialQuery={params?.get('q')||''} onSelect={p=>p.kind==='ai'?route('/ai?project='+p.id):setActive(p.id)}/></>}{!project?<div className="empty-state"><span aria-hidden="true">✳</span><h2>No projects yet</h2><p>Choose a plan and tell Hritvik what you need.</p><Button to="/new">Start your first project</Button></div>:project.kind==='ai'?<section className="panel ai-resume-panel"><h2>{project.title}</h2><p>Continue your AI conversation, preview and source in one workspace.</p><Button to={'/ai?project='+project.id}>Open AI workspace</Button></section>:<><div className="project-heading"><div><span className="tag">{project.kind==='ai'?'AI STARTER':project.kind==='domain'?'DOMAIN REQUEST':'HUMAN BUILD'} / {project.status.replaceAll('_',' ')}</span><h2>{project.title}</h2>{project.brief&&<details className="project-brief-summary"><summary>Project brief</summary><p>{project.brief}</p></details>}</div><div className="actions">{project.demo_url&&!demoExpired&&<a className="text-link" href={project.demo_url} target="_blank" rel="noreferrer">Open demo ↗</a>}<button onClick={()=>setTab(tab==='preview'?'history':'preview')}>{tab==='preview'?'Version history':'Preview'}</button>{(project.latest_html||project.demo_url)&&<Button secondary disabled={busy||demoExpired} onClick={()=>task(()=>api('approve_demo',{project_id:project.id,version_id:project.latest_version_id}))}>Approve this version</Button>}</div></div>{project.kind==='domain'?<DomainShop data={data} project={project} task={task} busy={busy}/>:<div className="editor-layout"><section className="preview-panel"><div className="preview-toolbar"><span>YOUR WEBSITE / {project.latest_label||'DRAFT'}</span><span>◫</span></div>{tab==='history'?<div className="version-list">{(project.versions||[]).map(v=><button key={v.id} disabled={busy||v.demo_expired} onClick={()=>task(()=>api('restore_version',{project_id:project.id,version_id:v.id}))}>{v.label}<small>{new Date(v.created_at).toLocaleString()} · {v.demo_expired?'24-hour demo expired':'restore version'}</small></button>)}</div>:<DemoPreview project={project} safeHtml={safeHtml}/>}</section><aside className="editor-side"><ProjectPurchase project={project} data={data} refresh={refresh} task={task} busy={busy}/><div className="panel"><h3>Conversation</h3><p>Share your ideas and files with Hritvik.</p><Button to={'/chat?user='+project.user_id+'&project='+project.id}>Start conversation</Button></div><div className="panel"><h3>Launch & care</h3><p>{project.public_url?<a href={project.public_url} target="_blank" rel="noreferrer">Open published website ↗</a>:'Your launch options appear on the Domains page.'}</p>{project.maintenance_until&&<p>Maintenance ends {new Date(project.maintenance_until).toLocaleDateString()}.</p>}<a className="text-link" href={'#/domains?project='+project.id}>Choose an address ↗</a></div></aside></div>}</> }</>}
 {page==='chat'&&<AccountChats user={user} data={data} initialCustomer={params?.get('user')} initialProject={params?.get('project')}/>}
  {(page==='new'||page==='purchase')&&(['trial','pro','ultra'].includes(flow?.[2]||params?.get('plan'))?<AiStudio key={'ai-new-'+(params?.get('plan')||'trial')} data={data} refresh={refresh} planId={params?.get('plan')}/>:<NewProject key={params?.get('plan')||flow?.[2]||'new'} planId={flow?.[2]||params?.get('plan')} mode={flow?flow[1]==='start'?'try':flow[2]==='studio'?'quote':'buy':params?.get('mode')} period={params?.get('period')} data={data} refresh={refresh}/>)}
  {page==='ai'&&(initialProject?(projects.find(p=>p.id===initialProject)?<AiStudio key={initialProject} project={projects.find(p=>p.id===initialProject)} data={data} refresh={refresh}/>:<Notice error>This project is unavailable. Open an existing project from Projects, or start a new AI idea.</Notice>):<AiStudio key="ai-new" data={data} refresh={refresh}/>)}
 {page==='invoice'&&<InvoicePage orderId={invoice[1]}/>}
 {page==='billing'&&<><section className="panel"><p>Select a project to view its plan, payments and credits.</p><label className="project-credit-select">Project<select value={project?.id||''} onChange={e=>setActive(e.target.value)}><option value="">Choose…</option>{projects.map(p=><option key={p.id} value={p.id}>{p.title}</option>)}</select></label><Button secondary to="/new">＋ New project</Button></section><ProjectPurchase project={project} data={data} refresh={refresh} busy={busy} task={task}/><ProjectCredits project={project} data={data} refresh={refresh} busy={busy} task={task}/><Notice warning={!data.payment_ready}>{data.payment_mode==='test'?'Razorpay is in test mode. Customer checkout is paused until live setup is ready.':data.payment_ready?'Secure checkout is connected. Review your order before paying.':'Paid checkout is awaiting the merchant connection. Your projects and chosen plans are saved.'}</Notice><div className="invoice-list"><h2>Your quotes & orders</h2>{(data.invoices||[]).map(inv=><article className="panel" key={inv.id}><span className="tag">{inv.status.toUpperCase()}</span><h3>{inv.title}</h3><p>{inv.notes}</p><div className="quote-total"><span>{inv.scope?.kind==='domain'?'Domain registration':'Website including agreed care'}: {money(inv.amount)}</span>{inv.domain_amount>0&&<span>Extra domain purchase: {money(inv.domain_amount)}</span>}<strong>Total: {money(inv.amount+inv.domain_amount)}</strong></div>{inv.status==='quoted'?<Button disabled={busy} onClick={()=>task(()=>api('accept_quote',{invoice_id:inv.id}))}>Accept this scope & price</Button>:inv.status==='accepted'?<Button disabled={busy||!data.payment_ready} onClick={()=>task(()=>checkout('invoice','once',refresh,inv.id))}>Pay accepted quote</Button>:null}</article>)}</div><section className="paid-invoice-list"><h2>Paid invoices</h2>{data.receipts?.length?data.receipts.map(r=><article className="panel" key={r.order_id}><span className="tag">PAID / VERIFIED</span><h3>{r.title}</h3><p>{money(r.amount/100)} · {new Date(r.issued_at).toLocaleDateString()} · {r.invoice_number}</p><InvoiceLink receipt={r}/></article>):<p>No verified payments yet. Your invoices appear here after payment.</p>}</section><section className="panel"><h3>Credit history</h3>{(data.ledger||[]).map(l=><div className="ledger-row" key={l.id}><span>{l.description}<small>{new Date(l.created_at).toLocaleString()}</small></span><b>{l.amount>0?'+':''}{l.amount}</b></div>)}</section></>}
 {page==='domains'&&<><section className="panel"><label>Choose a project<select value={project?.id||''} onChange={e=>setActive(e.target.value)}><option value="">Choose…</option>{projects.map(p=><option key={p.id} value={p.id}>{p.title}</option>)}</select></label></section><div className="domain-layout"><form className="panel" onSubmit={publish}><h2>Launch options</h2><label>How would you like to launch?<select name="mode" required><option value="subdomain">Canvas subdomain · free publishing</option><option value="existing">Connect a domain I own · 0 publishing credits</option></select></label><label>Canvas subdomain name<input name="slug" pattern="[a-z0-9-]{3,40}" placeholder="my-little-business" minLength="3" maxLength="40"/></label><label>Your existing domain (if applicable)<input name="domain" placeholder="your-business.in" maxLength="253"/></label><Button disabled={busy||!project||project.kind==='domain'}>Prepare my launch ↗</Button><p className="small">{project?.kind==='ai'?'Launch your current AI draft directly. Publishing and republishing are free.':'Human websites require demo approval and verified build payment.'}</p><details className="compact-help"><summary>Website addresses</summary><p className="small">Canvas subdomains and connecting a domain you already own use no publishing credits. DNS and HTTPS verification complete before your website goes live. Buying or renewing a domain costs extra.</p></details></form><div><section className="panel"><h3>DNS & HTTPS</h3><p>Custom domains go live after verification. Connect your own or request a domain below.</p></section>{(data.domains||[]).map(d=><section className="panel domain-card" key={d.id}><span className="tag">{d.status.replaceAll('_',' ')}</span><h3>{d.hostname||d.requested_domain||d.slug}</h3><p>{d.message||'We’ll keep your launch progress here.'}</p>{d.url&&<a href={d.url} target="_blank" rel="noreferrer">Visit website ↗</a>}</section>)}</div></div><DomainShop key={project?.id||'none'} data={data} project={project} task={task} busy={busy}/></>}
 {page==='security'&&<Security refresh={refresh}/>} <div className="workspace-foot">A personal studio by Hritvik · <a href="#/privacy">Privacy & service terms</a></div></div></ConsoleShell>;
}
const consoleRoutes=['/workspace','/admin','/projects','/chat','/billing','/domains','/settings','/users','/new','/ai','/security','/operations'];
function isPublicPath(p){return !consoleRoutes.includes(p.slice(1))&&!/^\/(start|buy|invoice)\//.test(p);}
function App(){
 const [hash,setHash]=useState(location.hash.slice(1)||'/'),[user,setUser]=useState(null),[data,setData]=useState(null),[loading,setLoading]=useState(false),[connecting,setConnecting]=useState(true),[authError,setAuthError]=useState('');
 const [search,setSearch]=useState(false);
 // Command palette (⌘K / Ctrl+K) for every public route; the console owns its own search.
 useEffect(()=>{const key=event=>{const p=(location.hash.slice(1)||'/').split('?')[0];if(isPublicPath(p)&&event.key.toLowerCase()==='k'&&(event.metaKey||event.ctrlKey)&&!event.altKey){event.preventDefault();setSearch(true);}if(event.key==='Escape')setSearch(false);};addEventListener('keydown',key);return()=>removeEventListener('keydown',key);},[]);
 const nativeScroll=consoleRoutes.includes((hash.split('?')[0]).slice(1))||['/login','/signup','/admin-login','/reset-password'].includes(hash.split('?')[0]);
 // Smooth scrolling belongs to the marketing pages; the console keeps native scroll.
 useEffect(()=>loadLenis(!nativeScroll),[nativeScroll]);
 const [path,query='']=hash.split('?');const params=new URLSearchParams(query);const requestedProject=params.get('project');
 const publicRoute=!['/workspace','/admin','/projects','/chat','/billing','/domains','/settings','/users','/new','/ai','/security','/operations','/login','/signup','/admin-login','/reset-password'].includes(path.slice(1))&&!/^\/(start|buy|invoice)\//.test(path);
 const flow=/^\/(start|buy)\/(launch|signature|studio)$/.exec(path);
 const invoice=/^\/invoice\/(order_[a-zA-Z0-9]+)$/.exec(path);
 const privatePage=!!flow||!!invoice||['workspace','admin','projects','chat','billing','domains','settings','users','new','ai','security','operations'].includes(path.slice(1));
 const adminPage=['/admin','/projects','/users','/settings','/operations'].includes(path);
 useEffect(()=>{const change=()=>{setHash(location.hash.slice(1)||'/');window.scrollTo(0,0);};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change);},[]);
 const refresh=React.useCallback(async()=>{const s=await connect();const {data:{user},error}=await s.auth.getUser();if(error&&error.name!=='AuthSessionMissingError')throw error;setUser(user);if(user){const d=await api('workspace',{project_id:requestedProject||undefined});setData(d);return d;}else setData(null);},[requestedProject]);
 useEffect(()=>{let sub,active=true;connect().then(async s=>{const {data:{session}}=await s.auth.getSession();if(!active)return;setUser(session?.user||null);if(session)await refresh();sub=s.auth.onAuthStateChange(()=>{setTimeout(()=>{if(active)refresh().catch(e=>setAuthError(e.message));},0);}).data.subscription;}).catch(e=>{if(active)setAuthError(e.message);}).finally(()=>{if(active)setConnecting(false);});return()=>{active=false;sub?.unsubscribe();};},[refresh]);
 useEffect(()=>{if(privatePage){setLoading(true);refresh().catch(e=>setAuthError(e.message)).finally(()=>setLoading(false));}},[privatePage,refresh]);
 if(privatePage){
  if(connecting||(loading&&!data))return <Loading/>;
  if(!user)return <PublicPage path={path}><PublicHeader/><main><Auth kind={adminPage?'admin-login':'login'} onReady={refresh} next={hash}/></main><Footer/></PublicPage>;
  if(!data)return <div className="wrap section"><Notice error>{authError||'Your workspace could not be loaded.'}</Notice><Button onClick={()=>refresh().catch(e=>setAuthError(e.message))}>Try again</Button></div>;
  if(data.security_required)return <PublicPage path={path}><PublicHeader user={user} admin={data.profile.role==='admin'}/><main><SecondStep onReady={refresh} admin={data.profile.role==='admin'}/></main><Footer/></PublicPage>;
  if(adminPage&&data.profile.role!=='admin')return <div className="wrap section"><h2>This studio is for the admin.</h2><Button to="/workspace">Open my workspace</Button></div>;
  return data.profile.role==='admin'?<React.Suspense fallback={<Loading admin/>}><AdminWorkspace user={user} data={data} refresh={refresh} page={flow?'purchase':invoice?'invoice':path.slice(1)} params={params} invoice={invoice}/></React.Suspense>:<Workspace user={user} data={data} refresh={refresh} page={flow?'purchase':invoice?'invoice':path.slice(1)} params={params} flow={flow} invoice={invoice}/>;
 }
 const searchPalette=<CommandPalette open={search} onClose={()=>setSearch(false)}/>;
 const isPublic=publicRoute;
 if(path==='/')return <div className="canvas-public"><AmbientCursor/>{isPublic&&<PublicHeader user={user} admin={data?.profile.role==='admin'} current={path} onOpenSearch={()=>setSearch(true)}/>}<main><Home onOpenSearch={()=>setSearch(true)}/></main>{searchPalette}</div>;
 return <PublicPage path={path}>{isPublic&&<><AmbientCursor/><PublicHeader user={user} admin={data?.profile.role==='admin'} current={path} onOpenSearch={()=>setSearch(true)}/></>}<main>{path==='/plans'?<Plans/>:path==='/work'?<Work/>:path==='/how'?<How/>:['/login','/signup','/admin-login'].includes(path)?<Auth key={path} kind={path.slice(1)} onReady={refresh} next={params.get('next')}/>:path==='/reset-password'?<ResetPassword/>:path==='/privacy'?<ServiceTerms/>:path==='/status'?<StatusPage/>:<section className="vwrap vpage" style={{paddingBlock:'180px 220px'}}><p className="v-index">404</p><h1 style={{fontSize:'clamp(40px,6vw,84px)',marginBlock:'16px'}}>A little off the canvas.</h1><p style={{maxWidth:520,marginBottom:26}}>That page doesn’t exist — or it moved while the studio was rebuilt. The homepage has everything.</p><a className="vbtn is-accent" href="#/"><span>Back home</span><span className="vbtn-arrow">↗</span></a></section>}</main>{isPublic&&<Footer/>}{searchPalette}</PublicPage>;
}
createRoot(document.getElementById('root')).render(<CanvasMotion><App/></CanvasMotion>);
