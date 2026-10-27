import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/** Public-home creative direction only. No private Canvas route is intercepted. */
export function mountCreativeScroll(page){
  gsap.registerPlugin(ScrollTrigger);
  const reduced=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
  const mm=gsap.matchMedia();let lenis=null,tick=null,stopScroll=null;
  if(!reduced.matches&&fine.matches&&!navigator.connection?.saveData){
    lenis=new Lenis({lerp:.13,smoothWheel:true,syncTouch:false,anchors:false,prevent:node=>Boolean(node.closest('dialog,textarea,select,[data-lenis-prevent]'))});
    stopScroll=lenis.on('scroll',ScrollTrigger.update);
    tick=time=>{if(!document.hidden)lenis?.raf(time*1000);};gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
  }
  mm.add({wide:'(min-width:901px)',motion:'(prefers-reduced-motion:no-preference)'},context=>{
    if(!context.conditions.motion)return;
    const cards=[...page.querySelectorAll('.ch-plan')];
    cards.forEach((card,i)=>gsap.fromTo(card,{'--creative-depth':'-35px','--creative-turn':`${[5,-4,5][i]}deg`},{'--creative-depth':'0px','--creative-turn':'0deg',ease:'none',scrollTrigger:{trigger:card,start:'top 92%',end:'top 44%',scrub:.25,invalidateOnRefresh:true}}));
    const letter=page.querySelector('.ch-outro-asterisk');if(letter)gsap.fromTo(letter,{rotation:-45,rotationY:35},{rotation:75,rotationY:-20,ease:'none',scrollTrigger:{trigger:letter.closest('section'),start:'top bottom',end:'bottom bottom',scrub:.3}});
    const signature=page.querySelector('.ch-outro-signature');if(signature)gsap.fromTo(signature,{yPercent:15},{yPercent:0,ease:'none',scrollTrigger:{trigger:signature,start:'top bottom',end:'bottom 90%',scrub:.2}});
  },page);
  const cursor=document.createElement('span');cursor.className='ch-creative-cursor';cursor.setAttribute('aria-hidden','true');cursor.innerHTML='<i></i><b></b>';page.append(cursor);
  const ring=cursor.querySelector('b'),dot=cursor.querySelector('i');
  const ringX=gsap.quickTo(ring,'x',{duration:.22,ease:'power3.out'}),ringY=gsap.quickTo(ring,'y',{duration:.22,ease:'power3.out'}),dotX=gsap.quickTo(dot,'x',{duration:.06}),dotY=gsap.quickTo(dot,'y',{duration:.06});
  let spotlight=null,bounds=null;
  const controller=new AbortController(),options={passive:true,signal:controller.signal};
  function move(event){
    if(!fine.matches||reduced.matches)return;
    cursor.dataset.visible='true';ringX(event.clientX);ringY(event.clientY);dotX(event.clientX);dotY(event.clientY);
    const target=event.target.closest('a,button');cursor.dataset.active=target?'true':'false';
    const surface=event.target.closest('.ch-plan,.ch-craft-card');
    if(surface!==spotlight){spotlight?.style.removeProperty('--spotlight-on');spotlight=surface;bounds=surface?.getBoundingClientRect();}
    if(surface&&bounds){surface.style.setProperty('--spotlight-on','1');surface.style.setProperty('--spotlight-x',`${event.clientX-bounds.left}px`);surface.style.setProperty('--spotlight-y',`${event.clientY-bounds.top}px`);}
  }
  const leave=()=>{delete cursor.dataset.visible;spotlight?.style.removeProperty('--spotlight-on');spotlight=null;bounds=null;};
  page.addEventListener('pointermove',move,options);page.addEventListener('pointerleave',leave,options);window.addEventListener('scroll',()=>{bounds=null;spotlight?.style.removeProperty('--spotlight-on');spotlight=null;},options);
  const visibility=()=>{if(document.hidden){lenis?.stop();leave();}else{lenis?.start();ScrollTrigger.refresh();}};document.addEventListener('visibilitychange',visibility,options);
  page.dataset.creativeScroll='ready';ScrollTrigger.refresh();
  return()=>{controller.abort();stopScroll?.();if(tick)gsap.ticker.remove(tick);lenis?.destroy();lenis=null;mm.revert();[ringX,ringY,dotX,dotY].forEach(tween=>tween.tween.kill());cursor.remove();spotlight?.style.removeProperty('--spotlight-on');delete page.dataset.creativeScroll;};
}
