import React,{createContext,useContext,useEffect,useRef,useState} from 'react';
import './canvas-motion.css';

const MotionContext=createContext({enabled:true,reduced:false,toggle(){}});
const revealSelector=[
 '.hero-copy > *','.hero-art','.hero-bottom','.intro-grid > *','.section-title',
 '.service-grid > article','.plan-card','.process-grid > article','.case-art','.case-copy',
 '.trial-grid > div','.closing > *','.auth-story > *','.auth-card','.prose > h1','.prose > h2',
 '.workspace-main .panel','.workspace-main .preview-panel','.workspace-main .project-card',
 '.dashboard-summary','.project-heading','.admin-section-heading','.empty-state',
 '.admin-metrics > a','.operations-metrics > article','.domain-search-results > button',
 '.invoice-list > article','.paid-invoice-list > article','.conversation'
].join(',');
const parallaxSelector='.hero-art,.case-art';
const tiltSelector='.browser-card,.case-art';
const feedbackSelector='.button,.mobile-menu-toggle,.project-tabs button,.customer-tabs button,.admin-detail-tabs button';
const clamp=(value,limit=1)=>Math.max(-limit,Math.min(limit,value));

function installMotion(enabled,seen){
 const root=document.documentElement,app=document.getElementById('root');
 if(!app)return()=>{};
 const wide=matchMedia('(min-width: 901px)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
 const animations=new Map(),scenes=new Set(),surfaces=new Set(),headers=new Set(),observed=new Set();
 let frame=0,needsScan=true,needsLayout=true,active=null,disposed=false;
 const animationSupported=typeof Element.prototype.animate==='function';
 root.dataset.canvasMotion=enabled?'on':'off';

 function animate(element,keyframes,options){
  if(!enabled||!animationSupported)return null;
  try{
   const animation=element.animate(keyframes,options);
   animations.set(animation,element);
   animation.finished.then(()=>animations.delete(animation),()=>animations.delete(animation));
   return animation;
  }catch{return null;}
 }
 const observer=enabled&&'IntersectionObserver' in window?new IntersectionObserver(entries=>{
  const visible=entries.filter(entry=>entry.isIntersecting);
  visible.forEach((entry,index)=>{
   const element=entry.target;observer.unobserve(element);observed.delete(element);
   if(element.contains(document.activeElement)||document.hidden)return;
   // Content remains visible without this optional animation; no hidden reveal class is used.
   const keyframes=element.matches(parallaxSelector)?[{opacity:0},{opacity:1}]:[{opacity:0,translate:'0 22px'},{opacity:1,translate:'0 0'}];
   animate(element,keyframes,{duration:element.closest('.workspace')?440:720,delay:Math.min(index,4)*65,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
  });
 },{threshold:.06,rootMargin:'0px 0px -16px 0px'}):null;
 const resizeObserver='ResizeObserver' in window?new ResizeObserver(()=>{needsLayout=true;schedule();}):null;

 function scan(){
  app.querySelectorAll(revealSelector).forEach(element=>{
   if(seen.has(element))return;
   seen.add(element);
   // Keep form focus, private previews and nested panels stable while they are being used.
   if(element.parentElement?.closest('.panel,.auth-card,.conversation,.preview-panel'))return;
   if(element.contains(document.activeElement))return;
   if(observer){observer.observe(element);observed.add(element);}
  });
  app.querySelectorAll(parallaxSelector).forEach(element=>scenes.add(element));
  app.querySelectorAll(tiltSelector).forEach(element=>{
   surfaces.add(element);element.dataset.canvasTilt='';
  });
  app.querySelectorAll('.public-header-shell,.workspace > .sidebar,.workspace-top').forEach(element=>{
   if(!headers.has(element)){headers.add(element);resizeObserver?.observe(element);}
  });
  [scenes,surfaces].forEach(group=>group.forEach(element=>{if(!element.isConnected)group.delete(element);}));
  observed.forEach(element=>{if(!element.isConnected){observer?.unobserve(element);observed.delete(element);}});
  headers.forEach(element=>{if(!element.isConnected){resizeObserver?.unobserve(element);headers.delete(element);}});
 }
 function resetPointer(){
  if(active){active.element.style.removeProperty('--canvas-tilt');active=null;}
 }
 function paint(){
  frame=0;if(disposed)return;
  if(needsScan){scan();needsScan=false;needsLayout=true;}
  // Batch layout reads before writes. Scroll effects use frames only when an event changes them.
  const range=root.scrollHeight-innerHeight,reading=range>0?Math.min(1,Math.max(0,scrollY/range)):0;
  const headerSizes=needsLayout?[...headers].map(element=>({element,height:element.getBoundingClientRect().height})):[];
  const offsets=[...scenes].map(element=>{
   const bounds=enabled&&wide.matches&&fine.matches&&!document.hidden?element.getBoundingClientRect():null;
   const progress=bounds?clamp((innerHeight/2-(bounds.top+bounds.height/2))/((innerHeight+bounds.height)/2)):0;
   return{element,y:progress*(element.matches('.hero-art')?30:18)};
  });
  root.style.setProperty('--canvas-reading',String(reading));
  root.style.setProperty('--canvas-ambient-y',enabled&&wide.matches&&fine.matches?`${Math.min(scrollY*.035,70)}px`:'0px');
  root.dataset.canvasScrolled=scrollY>24?'true':'false';
  if(needsLayout){
   const obstruction=headerSizes.find(({element})=>element.matches(wide.matches?'.workspace-top':'.workspace > .sidebar'))||headerSizes.find(({element})=>element.matches('.public-header-shell'));
   root.style.setProperty('--canvas-header-offset',`${(obstruction?.height||0)+28}px`);
   needsLayout=false;
  }
  offsets.forEach(({element,y})=>element.style.setProperty('--canvas-parallax-y',`${y.toFixed(2)}px`));
  if(active&&enabled&&fine.matches){
   const {element,x,y}=active,angle=Math.hypot(x,y)*2.4;
   element.style.setProperty('--canvas-tilt',angle<.01?'0deg':`${(-y).toFixed(3)} ${x.toFixed(3)} 0 ${angle.toFixed(2)}deg`);
  }
 }
 function schedule(){if(!disposed&&!frame&&!document.hidden)frame=requestAnimationFrame(paint);}
 const mutation=new MutationObserver(records=>{
  if(records.every(record=>[...record.addedNodes,...record.removedNodes].every(node=>node.nodeType!==1||node.classList.contains('canvas-ripple'))))return;
  needsScan=true;schedule();
 });
 mutation.observe(app,{childList:true,subtree:true});
 function scroll(){resetPointer();schedule();}
 function resize(){resetPointer();needsLayout=true;schedule();}
 function pointer(event){
  if(!enabled||!fine.matches||!wide.matches||event.pointerType==='touch')return;
  const element=event.target instanceof Element?event.target.closest(tiltSelector):null;
  if(!element){resetPointer();return;}
  if(active?.element!==element){resetPointer();active={element,bounds:element.getBoundingClientRect()};}
  const bounds=active.bounds;if(!bounds.width||!bounds.height)return;
  active.x=clamp((event.clientX-bounds.left)/bounds.width*2-1);
  active.y=clamp((event.clientY-bounds.top)/bounds.height*2-1);schedule();
 }
 function leave(event){if(active&&!active.element.contains(event.relatedTarget))resetPointer();}
 function feedback(event){
  if(!enabled||!animationSupported)return;
  const element=event.target instanceof Element?event.target.closest(feedbackSelector):null;
  if(!element||element.matches(':disabled,[aria-disabled="true"]'))return;
  const bounds=element.getBoundingClientRect(),diameter=Math.hypot(bounds.width,bounds.height)*2;
  const x=event.detail===0?bounds.width/2:event.clientX-bounds.left;
  const y=event.detail===0?bounds.height/2:event.clientY-bounds.top;
  element.querySelector('.canvas-ripple')?.remove();
  const ripple=document.createElement('span');ripple.className='canvas-ripple';ripple.setAttribute('aria-hidden','true');
  Object.assign(ripple.style,{width:`${diameter}px`,height:`${diameter}px`,left:`${x-diameter/2}px`,top:`${y-diameter/2}px`});
  element.append(ripple);
  const animation=animate(ripple,[{transform:'scale(0)',opacity:.2},{transform:'scale(1)',opacity:0}],{duration:550,easing:'cubic-bezier(.2,.7,.3,1)'});
  if(animation)animation.finished.then(()=>ripple.remove(),()=>ripple.remove());else ripple.remove();
 }
 function focus(event){
  // A keyboard user never has to wait for a field or its containing panel to appear.
  animations.forEach((element,animation)=>{if(element.contains(event.target)){try{animation.finish();}catch{animation.cancel();}}});
 }
 function visibility(){
  root.dataset.canvasVisible=document.hidden?'false':'true';resetPointer();
  if(document.hidden){cancelAnimationFrame(frame);frame=0;animations.forEach((_,animation)=>animation.cancel());}
  else{needsScan=true;needsLayout=true;schedule();}
 }
 const storage=event=>{if(event.key==='tervixa-motion')window.dispatchEvent(new Event('canvas-motion-preference'));};
 window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',resize,{passive:true});
 wide.addEventListener('change',resize);fine.addEventListener('change',resize);
 app.addEventListener('pointermove',pointer,{passive:true});app.addEventListener('pointerout',leave,{passive:true});
 app.addEventListener('click',feedback);app.addEventListener('focusin',focus);
 document.addEventListener('visibilitychange',visibility);window.addEventListener('storage',storage);
 root.dataset.canvasVisible=document.hidden?'false':'true';schedule();
 return()=>{
  disposed=true;cancelAnimationFrame(frame);mutation.disconnect();observer?.disconnect();resizeObserver?.disconnect();resetPointer();
  animations.forEach((_,animation)=>animation.cancel());
  scenes.forEach(element=>element.style.removeProperty('--canvas-parallax-y'));
  surfaces.forEach(element=>{delete element.dataset.canvasTilt;element.style.removeProperty('--canvas-tilt');});
  app.querySelectorAll('.canvas-ripple').forEach(element=>element.remove());
  window.removeEventListener('scroll',scroll);window.removeEventListener('resize',resize);wide.removeEventListener('change',resize);fine.removeEventListener('change',resize);
  app.removeEventListener('pointermove',pointer);app.removeEventListener('pointerout',leave);app.removeEventListener('click',feedback);app.removeEventListener('focusin',focus);
  document.removeEventListener('visibilitychange',visibility);window.removeEventListener('storage',storage);
 };
}

function readPaused(){try{return localStorage.getItem('tervixa-motion')==='paused';}catch{return false;}}
export function CanvasMotion({children}){
 const [paused,setPaused]=useState(readPaused),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 const seen=useRef(new WeakSet()),enabled=!paused&&!reduced;
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setReduced(media.matches),saved=()=>setPaused(readPaused());
  media.addEventListener('change',change);window.addEventListener('canvas-motion-preference',saved);
  return()=>{media.removeEventListener('change',change);window.removeEventListener('canvas-motion-preference',saved);};
 },[]);
 useEffect(()=>installMotion(enabled,seen.current),[enabled]);
 function toggle(){setPaused(value=>{const next=!value;try{localStorage.setItem('tervixa-motion',next?'paused':'enabled');}catch{}return next;});}
 return <MotionContext.Provider value={{enabled,reduced,toggle}}><div className="canvas-atmosphere" aria-hidden="true"/><div className="canvas-scroll-progress" aria-hidden="true"/>{children}</MotionContext.Provider>;
}

export function MotionToggle(){
 const {enabled,reduced,toggle}=useContext(MotionContext);
 const label=reduced?'Reduced motion enabled':enabled?'Pause animations':'Enable animations';
 return <button className="canvas-motion-toggle" type="button" onClick={toggle} disabled={reduced} aria-label={label} aria-pressed={!enabled} title={label}><span aria-hidden="true">{enabled?'Ⅱ':'▷'}</span><span className="canvas-motion-label">{label}</span></button>;
}
