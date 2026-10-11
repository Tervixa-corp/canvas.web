// Prepare entrances before paint; a revealed element is never hidden a second time.
export function installReveals({
 container=document,selector='[data-reveal]',seen=new WeakSet(),
 isEnabled=()=>document.documentElement.dataset.motion==='on',
 duration=700,distance=22,delayLimit=180,stagger=0,
 beforePaint=false,dynamic=false,skip=()=>false,fadeOnly=element=>element.matches('[data-parallax-image]')
}={}) {
 const root=document.documentElement;
 const pending=new Set(),running=new Map();
 const supported='IntersectionObserver' in window&&typeof Element.prototype.animate==='function';
 const translateSupported=CSS.supports('translate','0 1px');
 const armed=root.hasAttribute('data-reveal-ready')||beforePaint;
 clearTimeout(window.__tervixaRevealFallback);
 let disposed=false;
 const inView=element=>{
  const bounds=element.getBoundingClientRect();
  return bounds.width>0&&bounds.height>0&&bounds.bottom>0&&bounds.top<innerHeight;
 };
 function complete(element){
  element.dataset.revealState='done';
  pending.delete(element);observer?.unobserve(element);
  const record=running.get(element);
  if(record){
   running.delete(element);
   element.style.willChange=record.willChange;
   record.animation.cancel();
  }
 }
 function play(element,index=0){
  if(disposed||!pending.has(element)||document.hidden)return;
  if(!isEnabled()||element.contains(document.activeElement)){complete(element);return;}
  pending.delete(element);observer.unobserve(element);
  const offset=typeof distance==='function'?distance(element):distance;
  const frames=translateSupported&&!fadeOnly(element)
   ?[{opacity:0,translate:`0 ${offset}px`},{opacity:1,translate:'0 0'}]
   :[{opacity:0},{opacity:1}];
  const explicit=Number(element.dataset.delay);
  const delay=Math.min(delayLimit,Math.max(0,Number.isFinite(explicit)&&element.hasAttribute('data-delay')?explicit:index*stagger));
  const willChange=element.style.willChange;
  try{
   element.style.willChange=translateSupported&&!fadeOnly(element)?'opacity,translate':'opacity';
   // Fill both sides of a staggered entrance; remove the effect only after the final state is visible.
   const animation=element.animate(frames,{
    duration:typeof duration==='function'?duration(element):duration,
    delay,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'
   });
   element.dataset.revealState='running';
   running.set(element,{animation,willChange});
   animation.onfinish=()=>complete(element);
   animation.oncancel=()=>complete(element);
  }catch{element.style.willChange=willChange;complete(element);}
 }
 const observer=supported?new IntersectionObserver(entries=>{
  entries.filter(entry=>entry.isIntersecting).forEach((entry,index)=>play(entry.target,index));
 },{threshold:0,rootMargin:'0px 0px 32px 0px'}):null;
 function scan(){
  const elements=[...container.querySelectorAll(selector)];
  const fresh=elements.filter(element=>!seen.has(element));
  // Read geometry before writing styles. Late loading must not re-hide visible content.
  const visible=new Set(!armed?fresh.filter(inView):[]);
  fresh.forEach(element=>{
   seen.add(element);
   const ancestor=element.parentElement?.closest(selector);
   if(!supported||!isEnabled()||visible.has(element)||skip(element)||
      (ancestor&&container.contains(ancestor))){complete(element);return;}
   element.dataset.revealState='pending';pending.add(element);observer.observe(element);
  });
  if(supported&&isEnabled())root.setAttribute('data-reveal-ready','');
  else root.removeAttribute('data-reveal-ready');
  pending.forEach(element=>{if(!element.isConnected)complete(element);});
  running.forEach((_,element)=>{if(!element.isConnected)complete(element);});
 }
 function focus(event){
  pending.forEach(element=>{if(element.contains(event.target))complete(element);});
  running.forEach((_,element)=>{if(element.contains(event.target))complete(element);});
 }
 function preference(){
  if(isEnabled())return;
  [...pending,...running.keys()].forEach(complete);
  root.removeAttribute('data-reveal-ready');
 }
 function visibility(){
  if(document.hidden){running.forEach((_,element)=>complete(element));return;}
  [...pending].filter(inView).forEach((element,index)=>play(element,index));
 }
 const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
 const settings=new MutationObserver(preference);
 settings.observe(root,{attributes:true,attributeFilter:['data-motion','data-canvas-motion']});
 const mutations=dynamic?new MutationObserver(scan):null;
 mutations?.observe(container,{childList:true,subtree:true});
 container.addEventListener('focusin',focus);
 motionPreference.addEventListener('change',preference);
 document.addEventListener('visibilitychange',visibility);
 // The caller uses a layout effect for React routes; static HTML is prepared by its head bootstrap.
 scan();
 return()=>{
  disposed=true;observer?.disconnect();settings.disconnect();mutations?.disconnect();
  [...pending,...running.keys()].forEach(complete);
  container.removeEventListener('focusin',focus);
  motionPreference.removeEventListener('change',preference);
  document.removeEventListener('visibilitychange',visibility);
 };
}
