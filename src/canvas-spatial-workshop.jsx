import React,{useEffect,useRef,useState} from 'react';
import {useCanvasMotion} from './canvas-motion';
import './canvas-spatial-workshop.css';
const clamp=n=>Math.max(0,Math.min(1,n));
const chapters=[
  ['01 / THE STRUCTURE','A place for every idea.','Pages, content and the important journeys. We begin with what your website needs to do.'],
  ['02 / THE CHARACTER','Give the idea a shape.','Type, colour, space and motion. A considered visual language that belongs to your brand.'],
  ['03 / THE CONNECTIONS','Beauty, layer by layer.','A thoughtful experience outside. The right connections and features when included in your quote.'],
  ['04 / EVERY SCREEN','Your world. Everywhere.','A connected experience across desktop and mobile, with care for the details in between.']
];
export function CanvasSpatialWorkshop(){
  const {enabled}=useCanvasMotion(),track=useRef(null),stage=useRef(null),drawing=useRef(null);
  const [active,setActive]=useState(0),[ready,setReady]=useState(false);
  useEffect(()=>{
    const root=track.current,viewport=stage.current,canvas=drawing.current;if(!root||!viewport||!canvas)return;
    let scene=null,dead=false,frame=0,visible=false,started=false,needsMeasure=true,top=0,travel=1,pose=0,target=0;
    let bounds=null,width=1,height=1,px=0,py=0,tx=0,ty=0,last=0;
    const fine=matchMedia('(hover:hover) and (pointer:fine)'),wide=matchMedia('(min-width:901px) and (min-height:701px)');
    const saveData=Boolean(navigator.connection?.saveData);
    function measure(){const r=root.getBoundingClientRect(),b=canvas.parentElement.getBoundingClientRect();top=r.top+scrollY;travel=wide.matches?Math.max(1,root.offsetHeight-viewport.offsetHeight):root.offsetHeight+innerHeight*.65;width=b.width;height=b.height;bounds=null;needsMeasure=false;scene?.resize(width,height);}
    function tick(time){frame=0;if(dead||!visible||document.hidden)return;if(time-last<(innerWidth<700?32.6:16)){request();return;}last=time;if(needsMeasure)measure();target=enabled?clamp((scrollY-top+(wide.matches?0:innerHeight*.7))/travel):.32;pose+=(target-pose)*.2;px+=(tx-px)*.18;py+=(ty-py)*.18;if(Math.abs(pose-target)<.0003)pose=target;const index=enabled?Math.min(3,Math.floor(pose*3.999)):0;setActive(old=>old===index?old:index);viewport.style.setProperty('--assembly-progress',String(pose));if(scene&&!scene.render(pose,{x:px,y:py})){scene.dispose();scene=null;setReady(false);}if(Math.abs(pose-target)+Math.abs(px-tx)+Math.abs(py-ty)>.001)request();}
    function request(){if(!frame&&!dead&&visible&&!document.hidden)frame=requestAnimationFrame(tick);}
    function resize(){needsMeasure=true;request();}
    function scroll(){bounds=null;request();}
    function move(e){if(!enabled||!fine.matches)return;if(!bounds)bounds=viewport.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-bounds.left)/bounds.width*2-1));ty=Math.max(-1,Math.min(1,(e.clientY-bounds.top)/bounds.height*2-1));request();}
    function leave(){tx=ty=0;bounds=null;request();}
    function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0;}else{needsMeasure=true;request();}}
    async function load(){if(started||dead||saveData)return;started=true;try{const {createAssemblyScene}=await import('./assembly-scene');if(dead)return;scene=createAssemblyScene(canvas);measure();if(!scene.render(enabled?pose:.32))throw new Error('Scene unavailable');setReady(true);request();}catch{scene?.dispose();scene=null;if(!dead)setReady(false);}}
    const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){load();request();}else{cancelAnimationFrame(frame);frame=0;}},{rootMargin:'100px'});intersection.observe(root);
    const sizing=new ResizeObserver(resize);sizing.observe(viewport);
    window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',resize,{passive:true});wide.addEventListener('change',resize);
    viewport.addEventListener('pointermove',move,{passive:true});viewport.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',visibility);
    measure();
    return()=>{dead=true;cancelAnimationFrame(frame);intersection.disconnect();sizing.disconnect();scene?.dispose();window.removeEventListener('scroll',scroll);window.removeEventListener('resize',resize);wide.removeEventListener('change',resize);viewport.removeEventListener('pointermove',move);viewport.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',visibility);};
  },[enabled]);
  return <section className={'ch-assembly-track'+(enabled?'':' is-static')} ref={track} aria-label="A website, in every dimension">
    <div className="ch-assembly-stage" ref={stage}><div className="ch-assembly-top"><span>THE CANVAS WORKSHOP / A DIMENSIONAL STUDY</span><span>YOUR SCROLL. THE NEXT PERSPECTIVE.</span></div>
      <div className="ch-assembly-copy"><p>{chapters[active][0]}</p><h2>{chapters[active][1]}</h2><p>{chapters[active][2]}</p><a href="#/how">How we bring it together <span aria-hidden="true">↗</span></a></div>
      <div className={'ch-assembly-art'+(ready?' is-ready':'')} aria-hidden="true"><div className="ch-assembly-fallback"><i/><i/><i/><b>canvas.</b><span>YOUR IDEA, TAKING SHAPE.</span></div><canvas ref={drawing}/></div>
      <div className="ch-assembly-bottom"><span>STRUCTURE. CHARACTER. CONNECTION. POSSIBILITY.</span><div>{chapters.map((c,i)=><span key={c[0]} className={i===active?'is-active':''}>{String(i+1).padStart(2,'0')}<i/></span>)}</div></div><div className="ch-assembly-meter" aria-hidden="true"><i/></div>
    </div>
  </section>;
}
