import React,{forwardRef,useEffect,useId,useMemo,useRef,useState} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import './workspace-ui.css';

const paths={
 grid:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6z',
 folder:'M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9H3z',
 spark:'m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z',
 chat:'M4 4h16v12H9l-5 4zM8 8h8M8 12h5',
 receipt:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h3',
 globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z',
 shield:'m12 3 8 3v5c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 11l3 3 5-5',
 users:'M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM1 21v-3a7 7 0 0 1 14 0v3M16 4a4 4 0 0 1 0 7M19 15a6 6 0 0 1 4 6',
 settings:'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM9 3l-1 3-3 1-2 3 2 3v4l3 1 2 3 3-1 3 1 2-3 3-1v-4l2-3-2-3-3-1-1-3z',
 activity:'M3 13h4l3-8 4 15 3-7h4',
 search:'m20 20-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
 plus:'M12 5v14M5 12h14',
 arrow:'M5 12h14m-6-6 6 6-6 6',
 logout:'M9 4H4v16h5M10 12h11m-4-4 4 4-4 4',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1',
 link:'m9 15 6-6M8 8l2-2a5 5 0 0 1 7 7l-2 2M16 16l-2 2a5 5 0 0 1-7-7l2-2',
 close:'m6 6 12 12M18 6 6 18',
 file:'M6 3h8l4 4v14H6zM14 3v5h4',
 attach:'m8 13 6-6a3 3 0 0 1 4 4l-8 8a5 5 0 0 1-7-7l9-9',
 check:'m5 12 4 4L19 6'
};
export function ConsoleIcon({name='grid',size=20,...props}){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name]||paths.grid}/></svg>;
}

export function ConsoleHeader({admin=false,name='Your Canvas',onSearch}){
 const [query,setQuery]=useState('');
 return <header className="cc-topbar">
  <a className="cc-top-brand" href={admin?'#/admin':'#/workspace'}><img src="/canvas-mark.png" alt=""/><span>Canvas<small>{admin?'Studio administration':'Your creative workspace'}</small></span></a>
  <div className="cc-top-switch"><a className="is-active" href={admin?'#/projects':'#/workspace'}>Projects</a><a href="#/chat">Conversations</a></div>
  <form className="cc-top-search" role="search" onSubmit={e=>{e.preventDefault();onSearch?.(query);}}><ConsoleIcon name="search" size={17}/><input aria-label="Find a project" placeholder="Find a project" maxLength={100} value={query} onChange={e=>setQuery(e.target.value)}/><button type="submit" aria-label="Search projects"><ConsoleIcon name="arrow" size={16}/></button></form>
  <a className="cc-top-security" href="#/security" aria-label="Account security"><ConsoleIcon name="shield"/></a>
  <a className="cc-new-button" href="#/new"><ConsoleIcon name="plus" size={17}/><span>New project</span></a>
  <a className="cc-profile" href="#/security"><span>{name.trim().slice(0,1).toUpperCase()||'C'}</span><div><small>{admin?'Owner access':'Welcome back'}</small><b>{name}</b></div></a>
 </header>;
}
const navIcons={admin:'grid',workspace:'grid',projects:'folder',ai:'spark',users:'users',chat:'chat',billing:'receipt',domains:'globe',operations:'activity',security:'shield',settings:'settings'};
export function ConsoleRail({items,current,admin=false,onSignOut}){
 const [open,setOpen]=useState(false),id=useId();
 useEffect(()=>{const close=()=>setOpen(false),escape=e=>{if(e.key==='Escape')close();};window.addEventListener('hashchange',close);window.addEventListener('keydown',escape);return()=>{window.removeEventListener('hashchange',close);window.removeEventListener('keydown',escape);};},[]);
 return <aside className={'cc-rail'+(open?' is-open':'')}><nav id={id} aria-label={admin?'Studio administration':'Customer workspace'}>{items.map(([id,label])=><a key={id} href={'#/'+id} className={current===id?'is-active':''} aria-current={current===id?'page':undefined}><ConsoleIcon name={navIcons[id]}/><span className="cc-rail-label">{label}</span></a>)}</nav><div className="cc-rail-bottom"><a href="#/status"><ConsoleIcon name="activity"/><span className="cc-rail-label">Service status</span></a><button type="button" onClick={onSignOut}><ConsoleIcon name="logout"/><span className="cc-rail-label">Sign out</span></button></div><button className="cc-rail-expand" type="button" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(v=>!v)}><ConsoleIcon name={open?'close':'list'}/><span>{open?'Close':'More'}</span></button></aside>;
}

function versionDays(projects){
 const today=new Date();today.setHours(0,0,0,0);
 const days=Array.from({length:7},(_,i)=>{const at=new Date(today);at.setDate(at.getDate()-6+i);return {at,value:0};});
 for(const p of projects){for(const v of p.versions||[]){const at=new Date(v.created_at);const day=days.find(d=>at>=d.at&&at<new Date(+d.at+86400000));if(day)day.value++;}}
 return days;
}
function chartPoints(values,width=520,height=126,pad=13){
 const max=Math.max(1,...values);return values.map((n,i)=>`${pad+i*(width-pad*2)/Math.max(1,values.length-1)},${height-pad-n/max*(height-pad*2)}`).join(' ');
}
function ActivityChart({projects}){
 const days=useMemo(()=>versionDays(projects),[projects]),values=days.map(d=>d.value),total=values.reduce((a,b)=>a+b,0),reduce=useReducedMotion();
 const points=chartPoints(values),line='M'+points.replaceAll(' ',' L'),fill=`${line} L507,126 L13,126 Z`;
 return <section className="cc-activity"><div className="cc-chart-title"><div><span className="cc-kicker">SAVED VERSION ACTIVITY</span><h3>{total} <small>{total===1?'version':'versions'} this week</small></h3></div><span className="cc-period">Last 7 days</span></div><svg viewBox="0 0 520 144" role="img" aria-label={`${total} saved versions in the last seven days, from loaded project records`}><defs><linearGradient id="cc-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#be5526" stopOpacity=".2"/><stop offset="1" stopColor="#be5526" stopOpacity="0"/></linearGradient></defs>{[30,65,100].map(y=><path key={y} d={`M13 ${y}H507`} stroke="#dde3dc" strokeDasharray="3 6"/>)}<path d={fill} fill="url(#cc-chart-fill)"/><motion.path d={line} fill="none" stroke="#b6542c" strokeWidth="2.6" initial={{pathLength:reduce?1:0}} animate={{pathLength:1}} transition={{duration:1.1,ease:'easeOut'}}/>{days.map((d,i)=><text key={i} x={13+i*494/6} y="143" textAnchor={i===0?'start':i===6?'end':'middle'}>{d.at.toLocaleDateString('en',{weekday:'short'})}</text>)}</svg>{!total&&<p className="cc-chart-empty">Your saved versions will shape this chart as work progresses.</p>}</section>;
}
export function ConsoleOverview({data,admin=false}){
 const projects=data.projects||[],waiting=projects.filter(p=>p.latest_version_id&&p.approved_version_id!==p.latest_version_id),live=projects.filter(p=>p.public_url),ai=projects.filter(p=>p.kind==='ai');
 const values=admin?[[projects.length,'Recent projects','folder'],[waiting.length,'Ready for review','check'],[live.length,'Published websites','globe'],[(data.clients||[]).length,'Loaded customers','users']]:[[projects.length,'Your projects','folder'],[waiting.length,'Ready for review','check'],[live.length,'Live websites','globe'],[Number(data.profile?.credits)||0,'Account credits','spark']];
 const types=[['Human websites',projects.filter(p=>p.kind==='human').length,'#b75328'],['Canvas AI',ai.length,'#44756b'],['Domain requests',projects.filter(p=>p.kind==='domain').length,'#a6925e']];
 return <div className="cc-overview"><div className="cc-metrics">{values.map(([value,label,icon],i)=><motion.article key={label} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*.035,duration:.3}}><span className={'cc-metric-icon cc-tone-'+i}><ConsoleIcon name={icon} size={17}/></span><span>{label}</span><strong>{value.toLocaleString('en-IN')}</strong></motion.article>)}</div><div className="cc-overview-charts"><ActivityChart projects={projects}/><section className="cc-distribution"><span className="cc-kicker">PROJECT MIX</span><h3>One place for every idea.</h3><div className="cc-type-bar" role="img" aria-label={types.map(([l,n])=>`${l}: ${n}`).join(', ')}>{projects.length?types.filter(([,n])=>n>0).map(([label,n,color])=><span key={label} style={{flex:n,background:color}}/>):<span style={{flex:1,background:'#e0e7db'}}/>}</div>{types.map(([label,n,color])=><div className="cc-type-row" key={label}><i style={{background:color}}/><span>{label}</span><b>{n}</b></div>)}<small>{admin?'Counts reflect the loaded workspace records.':'Your projects stay together as they grow.'}</small></section></div></div>;
}

export function ProjectBrowser({projects,active,onSelect,admin=false,customerName=()=>'',initialQuery='',showFilters=true}){
 const [query,setQuery]=useState(initialQuery),[filter,setFilter]=useState('all'),[layout,setLayout]=useState('grid'),reduce=useReducedMotion();
 useEffect(()=>setQuery(initialQuery),[initialQuery]);
 const shown=projects.filter(p=>(filter==='all'||p.kind===filter)&&[p.title,p.brief,customerName(p)].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <section className="cc-browser" aria-label="Project browser"><div className="cc-browser-toolbar">{showFilters?<><div className="cc-filter-pills">{[['all','All projects'],['human','Human builds'],['ai','Canvas AI']].map(([id,label])=><button key={id} type="button" className={filter===id?'is-active':''} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}<span>{id==='all'?projects.length:projects.filter(p=>p.kind===id).length}</span></button>)}</div><label className="cc-project-search"><ConsoleIcon name="search" size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Project name or brief…" aria-label="Filter projects"/></label></>:<span className="cc-browser-count">{shown.length} {shown.length===1?'project':'projects'}</span>}<div className="cc-view-toggle" role="group" aria-label="Project layout">{[['grid','Card grid'],['list','Compact list']].map(([id,label])=><button key={id} className={layout===id?'is-active':''} type="button" aria-label={label} aria-pressed={layout===id} onClick={()=>setLayout(id)}><ConsoleIcon name={id} size={17}/></button>)}</div></div><motion.div layout={!reduce} className={'cc-project-grid is-'+layout}>{shown.map((p,i)=>{const versions=p.versions?.length||0,selected=active===p.id;return <motion.button layout={!reduce} type="button" className={'cc-project-card'+(selected?' is-selected':'')} key={p.id} onClick={()=>onSelect(p)} aria-pressed={selected} whileHover={reduce?undefined:{y:-3}} transition={{duration:.2}}><div className="cc-project-card-top"><span className={'cc-project-avatar cc-avatar-'+i%4}>{(p.title||'C').split(/\s/).map(w=>w[0]).join('').slice(0,2).toUpperCase()}</span><div><h3>{p.title}</h3><small>{admin?customerName(p):p.kind==='ai'?'Canvas AI project':p.kind==='domain'?'Website address':'Human website project'}</small></div><ConsoleIcon name="arrow" size={16}/></div><span className={'cc-status cc-status-'+p.status}>{String(p.status||'new').replaceAll('_',' ')}</span><p>{p.brief||'Your next website starts with a conversation.'}</p><div className="cc-card-facts"><span><small>{p.public_url?'Website':'Current stage'}</small><b>{p.public_url?'Published':p.latest_version_id?'Demo available':'Brief & planning'}</b></span><span><small>Saved versions</small><b>{versions||'—'}</b></span></div><div className="cc-card-foot"><span>{p.kind==='ai'?'Open AI workspace':admin?'Manage project':'Review project'}</span><ConsoleIcon name={p.kind==='ai'?'spark':'folder'} size={16}/></div></motion.button>;})}</motion.div>{!shown.length&&<div className="cc-browser-empty"><ConsoleIcon name="folder" size={28}/><h3>{projects.length?'No projects match this view.':'A fresh canvas.'}</h3><p>{projects.length?'Try another search or filter.':'Create your first project when you’re ready.'}</p></div>}</section>;
}

export const AnimatedField=forwardRef(function AnimatedField({label,value,defaultValue='',onChange,onFocus,onBlur,className='',id:providedId,...props},ref){
 const generatedId=useId(),id=providedId||generatedId,[focused,setFocused]=useState(false),[localValue,setLocalValue]=useState(defaultValue),reduce=useReducedMotion(),controlled=value!==undefined;
 const filled=String(controlled?value:localValue).length>0,raised=focused||filled;
 return <div className={'cc-field '+className+(raised?' is-raised':'')}><label htmlFor={id} className="cc-field-label" aria-label={label}><span className="sr-only">{label}</span><span aria-hidden="true">{label.split('').map((letter,index)=><motion.span key={index} animate={{y:raised?-22:0,scale:raised?.84:1}} transition={reduce?{duration:0}:{type:'spring',stiffness:400,damping:30,delay:index*.009}}>{letter===' '?'\u00a0':letter}</motion.span>)}</span></label><input {...props} ref={ref} id={id} {...(controlled?{value}:{defaultValue})} placeholder=" " onFocus={e=>{setFocused(true);onFocus?.(e);}} onBlur={e=>{setFocused(false);setLocalValue(e.target.value);onBlur?.(e);}} onChange={e=>{setLocalValue(e.target.value);onChange?.(e);}} onAnimationStart={e=>{if(e.animationName==='cc-autofill')setLocalValue(e.currentTarget.value);}}/></div>;
});

export const PromptComposer=forwardRef(function PromptComposer({value,onChange,disabled,canSubmit,busy,attachments,onAttachments,onRemove},ref){
 const [focused,setFocused]=useState(false),[preview,setPreview]=useState(null),fileRef=useRef(),dialogRef=useRef(),reduce=useReducedMotion();
 const expanded=focused||value.length>110||attachments.length>0;
 useEffect(()=>{if(preview)dialogRef.current?.showModal();},[preview]);
 return <motion.div layout={!reduce} className={'cc-prompt '+(expanded?'is-expanded':'')}><div className="cc-prompt-topline"><span><ConsoleIcon name="spark" size={15}/> CANVAS AI</span><b>Your idea, made visible.</b></div>{attachments.length>0&&<div className="cc-prompt-files">{attachments.map(item=><motion.div layout key={item.id} initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} className="cc-prompt-file"><button type="button" onClick={()=>setPreview(item)} aria-label={'Preview '+item.file.name}>{item.url?<img src={item.url} alt=""/>:<ConsoleIcon name="file"/>}<span>{item.file.name}</span></button><button type="button" disabled={disabled} aria-label={'Remove '+item.file.name} onClick={()=>onRemove(item.id)}><ConsoleIcon name="close" size={13}/></button></motion.div>)}</div>}<textarea ref={ref} id="canvas-ai-new-prompt" aria-label="Describe your website" value={value} onChange={e=>{onChange(e.target.value);e.target.style.height='auto';e.target.style.height=Math.min(240,Math.max(96,e.target.scrollHeight))+'px';}} required maxLength={3000} rows={4} disabled={disabled} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} placeholder="Tell us what you want to create. Your business, the pages, the feeling…" onKeyDown={e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();e.currentTarget.form?.requestSubmit();}}}/><div className="cc-prompt-bottom"><div><input ref={fileRef} type="file" multiple hidden disabled={disabled} onChange={e=>{onAttachments(Array.from(e.target.files||[]));e.target.value='';}}/><button className="cc-add-files" type="button" disabled={disabled||attachments.length>=6} onClick={()=>fileRef.current?.click()} aria-label="Add private project reference files"><ConsoleIcon name="plus" size={20}/></button><span className="cc-prompt-count">{value.length}/3000</span></div><button className="cc-prompt-submit" type="submit" disabled={disabled||!canSubmit||!value.trim()}>{busy?<><i/>Preparing…</>:<>Create my website<ConsoleIcon name="arrow" size={17}/></>}</button></div><p className="cc-reference-note">{attachments.length?'Reference files are shared privately with Hritvik. AI uses your written prompt.':'Add reference files, or start with a clear description.'}</p>{preview&&<dialog ref={dialogRef} className="cc-file-dialog" onCancel={()=>setPreview(null)} onClick={e=>{if(e.target===e.currentTarget){dialogRef.current?.close();setPreview(null);}}}><button type="button" aria-label="Close file preview" onClick={()=>{dialogRef.current?.close();setPreview(null);}}><ConsoleIcon name="close"/></button>{preview.url?<img src={preview.url} alt={preview.file.name}/>:<div><ConsoleIcon name="file" size={48}/><h3>{preview.file.name}</h3><p>{Math.ceil(preview.file.size/1024).toLocaleString()} KB · Private project reference</p></div>}</dialog>}</motion.div>;
});
