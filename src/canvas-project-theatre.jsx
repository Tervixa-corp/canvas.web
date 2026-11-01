import React,{useEffect,useRef,useState} from 'react';
import {useCanvasMotion} from './canvas-motion';
import './canvas-project-theatre.css';

export const theatreProjects=[
  {name:'LUMIIX',kind:'CLIENT WEBSITE',type:'A personal gift catalogue',copy:'Bouquets, keepsakes and thoughtful little discoveries. A warm, personal place to find a gift.',image:'/lumiix-preview.png',href:'https://lumiix.tervixa.in/',color:'#798f78',label:'Explore LUMIIX'},
  {name:'Aero Atlas',kind:'INTERACTIVE CONCEPT',type:'A world worth going for',copy:'A travel experience built around discovery, moving maps and the details of a journey.',image:'/price-demos/previews/5.jpg',href:'/demo/5/',color:'#60879c',label:'Explore the travel demo'},
  {name:'Auralis',kind:'INTERACTIVE CONCEPT',type:'A slower kind of escape',copy:'A retreat told through landscape, architecture and light. Space to explore at your own pace.',image:'/price-demos/previews/6.jpg',href:'/demo/6/',color:'#9c8a65',label:'Explore the retreat demo'},
  {name:'ORA',kind:'INTERACTIVE CONCEPT',type:'A study in precision',copy:'A watch experience that opens up the craft, from its finished form to its moving mechanism.',image:'/price-demos/previews/8.jpg',href:'/demo/8/',color:'#8c7964',label:'Explore the watch demo'},
  {name:'AETHER',kind:'INTERACTIVE CONCEPT',type:'Architecture, in perspective',copy:'An architectural world with room to look closer. Materials, spaces and a different point of view.',image:'/price-demos/previews/9.jpg',href:'/demo/9/',color:'#777e72',label:'Explore the architecture demo'}
];
const clamp=n=>Math.max(0,Math.min(1,n));

/** The HTML controls remain the gallery. The dimensional stage is a visual
 * interpretation of that same selection, never a second navigation system. */
export function CanvasProjectTheatre(){
  const {enabled}=useCanvasMotion(),track=useRef(null),stage=useRef(null),canvas=useRef(null),choose=useRef(()=>{});
  const [active,setActive]=useState(0),[ready,setReady]=useState(false);
  useEffect(()=>{
    const section=track.current,viewport=stage.current,drawing=canvas.current;if(!section||!viewport||!drawing)return;
    const abort=new AbortController(),signal=abort.signal,fine=matchMedia('(hover:hover) and (pointer:fine)'),wide=matchMedia('(min-width:901px) and (min-height:741px)');
    const connection=navigator.connection;
    let scene=null,dead=false,near=false,visible=false,loading=false,frame=0,last=0,dirty=true,measureNeeded=true,top=0,travel=1,width=1,height=1,bounds=null;
    let pose=0,focus=0,manual=null,px=0,py=0,tx=0,ty=0,hover=-1;
    const still=()=>!enabled||Boolean(connection?.saveData);
    function measure(){const a=section.getBoundingClientRect(),b=drawing.parentElement.getBoundingClientRect();top=a.top+scrollY;travel=Math.max(1,section.offsetHeight-viewport.offsetHeight);width=b.width;height=b.height;bounds=null;scene?.resize(width,height);measureNeeded=false;}
    function request(){if(!frame&&!dead&&!document.hidden&&(visible||near&&dirty))frame=requestAnimationFrame(paint);}
    function select(index){manual=Math.max(0,Math.min(theatreProjects.length-1,index));setActive(manual);dirty=true;request();}
    choose.current=select;
    function paint(time){
      frame=0;if(dead||document.hidden)return;
      if(time-last<(innerWidth<700?1000/30:1000/60)-.7){request();return;}
      if(measureNeeded)measure();
      const progress=still()?0:wide.matches?clamp((scrollY-top+80)/travel):.42;
      const target=manual??clamp((progress-.24)/.67)*(theatreProjects.length-1);
      const dt=Math.min(.05,Math.max(.001,(time-last)/1000||.016)),ease=1-Math.exp(-dt*10);last=time;
      pose+=(progress-pose)*ease;focus+=(target-focus)*ease;px+=(tx-px)*ease;py+=(ty-py)*ease;
      if(Math.abs(target-focus)<.001)focus=target;if(Math.abs(progress-pose)<.0001)pose=progress;
      const selected=manual??Math.max(0,Math.min(theatreProjects.length-1,Math.round(focus)));
      setActive(old=>old===selected?old:selected);viewport.style.setProperty('--theatre-progress',String(pose));
      if(scene){if(scene.render({progress:manual===null?pose:Math.max(.35,pose),focus,x:px,y:py,hover,still:still()})){if(!ready)drawing.parentElement.dataset.theatreReady='true';}else{scene.dispose();scene=null;setReady(false);drawing.parentElement.dataset.theatreReady='false';}}
      dirty=false;
      if(visible&&!still()&&(Math.abs(target-focus)+Math.abs(progress-pose)+Math.abs(px-tx)+Math.abs(py-ty)>.002))request();
    }
    async function load(){
      if(loading||scene||dead||still()||document.hidden)return;loading=true;
      try{const module=await import('./project-theatre-scene');if(dead||still())return;const candidate=module.createProjectTheatre(drawing,theatreProjects,()=>{dirty=true;request();});if(dead||still()){candidate.dispose();return;}scene=candidate;measure();scene.render({progress:pose,focus,x:0,y:0,hover:-1});setReady(true);dirty=true;request();}
      catch{scene?.dispose();scene=null;if(!dead)setReady(false);}finally{loading=false;}
    }
    function scroll(){bounds=null;manual=null;dirty=true;if(visible)request();}
    function resize(){measureNeeded=true;dirty=true;request();}
    function move(event){if(still()||!fine.matches||event.pointerType==='touch')return;if(!bounds)bounds=drawing.getBoundingClientRect();tx=clamp((event.clientX-bounds.left)/bounds.width)*2-1;ty=clamp((event.clientY-bounds.top)/bounds.height)*2-1;hover=scene?.hit(tx,ty)??-1;drawing.style.cursor=hover>=0?'pointer':'';dirty=true;request();}
    function leave(){tx=ty=0;hover=-1;bounds=null;drawing.style.cursor='';dirty=true;request();}
    function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0;leave();}else{measureNeeded=true;dirty=true;if(near)load();request();}}
    function preferences(){if(still()){scene?.dispose();scene=null;setReady(false);}else if(near)load();dirty=true;measureNeeded=true;request();}
    drawing.addEventListener('pointermove',move,{passive:true,signal});drawing.addEventListener('pointerleave',leave,{signal});drawing.addEventListener('click',()=>{if(hover>=0)select(hover);},{signal});
    drawing.addEventListener('webglcontextlost',event=>{event.preventDefault();scene?.dispose();scene=null;setReady(false);},{signal});
    addEventListener('scroll',scroll,{passive:true,signal});addEventListener('resize',resize,{passive:true,signal});document.addEventListener('visibilitychange',visibility,{signal});wide.addEventListener('change',resize,{signal});fine.addEventListener('change',leave,{signal});connection?.addEventListener('change',preferences,{signal});
    const warming=new IntersectionObserver(entries=>{near=entries[0].isIntersecting;if(near){load();dirty=true;request();}},{rootMargin:'1000px 0px'});warming.observe(viewport);
    const viewing=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){load();dirty=true;request();}else{cancelAnimationFrame(frame);frame=0;}},{rootMargin:'80px 0px'});viewing.observe(viewport);
    const size=new ResizeObserver(resize);size.observe(viewport);document.fonts?.ready.then(()=>{if(!dead)resize();});measure();
    return()=>{dead=true;choose.current=()=>{};abort.abort();cancelAnimationFrame(frame);warming.disconnect();viewing.disconnect();size.disconnect();scene?.dispose();};
  },[enabled]);
  const project=theatreProjects[active];
  return <section className={'ch-theatre-track'+(!enabled?' is-still':'')} ref={track} id="canvas-project-worlds" aria-labelledby="ch-theatre-title">
    <div className="ch-theatre-stage" ref={stage}>
      <div className="ch-theatre-heading"><p><span>03 / SELECTED WORLDS</span><span>CLIENT WORK & INTERACTIVE CONCEPTS</span></p><div><h2 id="ch-theatre-title">Different worlds.<br/><em>A point of view.</em></h2><a className="ch-text-link" href="#/work">Our work <span aria-hidden="true">↗</span></a></div></div>
      <div className={'ch-theatre-art'+(ready?' is-ready':'')} aria-hidden="true"><div className="ch-theatre-poster">{theatreProjects.map((p,i)=><div key={p.name} className={active===i?'is-active':''} style={{'--folio-index':i,'--folio-colour':p.color}}><div><span>● ● ●</span><span>{p.name}</span></div><img src={p.image} alt="" loading="lazy"/><b>{p.name}<i>↗</i></b></div>)}</div><canvas ref={canvas}/><span className="ch-theatre-guide">SCROLL TO TURN THE GALLERY / SELECT A WORLD BELOW</span></div>
      <div className="ch-theatre-caption"><div><span className="ch-theatre-kind">{project.kind} / {String(active+1).padStart(2,'0')}</span><h3>{project.name}<span aria-hidden="true">.</span></h3><p>{project.type}</p></div><div><p>{project.copy}</p><a href={project.href} target="_blank" rel="noreferrer" className="ch-text-link">{project.label}<span aria-hidden="true">↗</span></a></div></div>
      <div className="ch-theatre-navigation" aria-label="Choose a project world"><button className="ch-theatre-step" type="button" onClick={()=>choose.current(Math.max(0,active-1))} disabled={active===0} aria-label="Previous project">←</button><div>{theatreProjects.map((p,i)=><button key={p.name} type="button" aria-pressed={i===active} onClick={()=>choose.current(i)}><span>{String(i+1).padStart(2,'0')}</span>{p.name}<i aria-hidden="true"/></button>)}</div><button className="ch-theatre-step" type="button" onClick={()=>choose.current(Math.min(theatreProjects.length-1,active+1))} disabled={active===theatreProjects.length-1} aria-label="Next project">→</button></div>
    </div>
  </section>;
}
