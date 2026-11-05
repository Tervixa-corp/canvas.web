import React,{useEffect,useRef,useState} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {connect} from '../client';
import './creative-entry.css';

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const MAX_PROMPT=3000;
const press={type:'spring',stiffness:520,damping:30};

export function useSceneProgress(ref,progress){
  useEffect(()=>{
    const el=ref.current;if(!el)return;
    let frame=0;
    const paint=()=>{
      frame=0;
      const box=el.getBoundingClientRect();
      const p=clamp(-box.top/Math.max(1,box.height-innerHeight));
      progress.current=p;
      el.style.setProperty('--scene-p',p.toFixed(4));
      el.style.setProperty('--scene-open',clamp((p-.12)/.7).toFixed(4));
      if(el.classList.contains('cx-entry'))el.toggleAttribute('data-copy-past',p>=.265);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint)};
    const observer=new ResizeObserver(schedule);observer.observe(el);
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});paint();
    return()=>{cancelAnimationFrame(frame);observer.disconnect();removeEventListener('scroll',schedule);removeEventListener('resize',schedule)};
  },[ref,progress]);
}

export function CanvasEntry(){
  const section=useRef(null),canvas=useRef(null),progress=useRef(0),input=useRef(null);
  const reduced=useReducedMotion();
  const [prompt,setPrompt]=useState(''),[opening,setOpening]=useState(false),[expanded,setExpanded]=useState(false);
  useSceneProgress(section,progress);
  useEffect(()=>{
    const el=section.current;
    if(!el||reduced||navigator.connection?.saveData)return;
    let dead=false,dispose;
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting)||dispose)return;
      observer.disconnect();
      import('./canvas-entry-scene.js').then(({mountCanvasEntry})=>{
        if(!dead)dispose=mountCanvasEntry(canvas.current,el,()=>progress.current);
      }).catch(()=>{el.dataset.scene='poster'});
    },{rootMargin:'300px'});
    observer.observe(el);
    return()=>{dead=true;observer.disconnect();dispose?.()};
  },[reduced]);
  async function start(e){
    e.preventDefault();const value=prompt.trim();if(!value||opening)return;
    setOpening(true);
    try{sessionStorage.setItem('canvas-start-prompt',value.slice(0,MAX_PROMPT))}catch{}
    try{
      const client=await connect();
      const {data}=await client.auth.getSession();
      location.hash=data?.session?'#/ai':'#/signup?next=%2Fai';
    }catch{location.hash='#/signup?next=%2Fai'}
    finally{setOpening(false)}
  }
  return <section className="cx-entry" ref={section} aria-labelledby="cx-entry-title">
    <div className="cx-entry-stage">
      <div className="cx-entry-atmosphere" aria-hidden="true"><i/><i/><i/></div>
      <div className="cx-entry-copy">
        <p className="cx-eyebrow"><span/> A WEB STUDIO FOR YOUR NEXT CHAPTER</p>
        <h1 id="cx-entry-title"><span className="cx-title-line"><span>An idea today.</span></span><span className="cx-title-line"><span>A world <em>tomorrow.</em></span></span></h1>
        <p className="cx-entry-description">A business. A personal story. Something the world hasn’t seen.<br/> Let’s give it a place of its own.</p>
        <motion.form className="cx-start" layout={!reduced} transition={press} onSubmit={start} onFocus={()=>setExpanded(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setExpanded(false)}}>
          <label className="cx-visually-hidden" htmlFor="canvas-first-idea">Describe the website you want to create</label>
          <textarea ref={input} id="canvas-first-idea" value={prompt} onChange={e=>setPrompt(e.target.value)} maxLength={MAX_PROMPT} rows={2} placeholder="What would you love to build?" required
            onKeyDown={e=>{if(!e.nativeEvent.isComposing&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();e.currentTarget.form?.requestSubmit();}}}/>
          <div className="cx-start-toolbar"><span><i aria-hidden="true">✦</i> Start with Canvas AI</span><span className="cx-start-count" aria-hidden="true">{(expanded||prompt)&&`${prompt.length}/${MAX_PROMPT}`}</span><motion.button type="submit" disabled={!prompt.trim()||opening} aria-label="Continue with your website idea" whileTap={reduced?undefined:{scale:.94}} transition={press}>{opening?'Opening…':'Let’s make it'}<span aria-hidden="true">↗</span></motion.button></div>
        </motion.form>
        <div className="cx-suggestions" aria-label="Ideas to start with">{['A website for my business','A portfolio that feels like me','A place to take bookings'].map(text=><motion.button type="button" key={text} whileTap={reduced?undefined:{scale:.94}} transition={press} onClick={()=>{setPrompt(text);input.current?.focus()}}>{text}<span aria-hidden="true">↗</span></motion.button>)}</div>
        <p className="cx-entry-alternative">Prefer a human touch? <a href="#/plans">Build with Hritvik <span aria-hidden="true">↗</span></a></p>
      </div>
      <div className="cx-entry-visual" aria-hidden="true">
        <div className="cx-browser-poster"><div>● ● ● <span>YOUR NEXT BIG THING</span></div><img src="/price-demos/previews/8-watch.jpg" alt="" fetchPriority="low"/></div>
        <canvas ref={canvas}/>
      </div>
      <div className="cx-entry-second"><span className="cx-eyebrow">FROM A FIRST THOUGHT</span><h2>To your own corner<br/>of the <em>internet.</em></h2><p>Designed with character. Built to do something.</p></div>
      <div className="cx-entry-bottom"><span>DESIGN + DEVELOPMENT + A LITTLE POSSIBILITY</span><span className="cx-scroll-cue"><i/> SCROLL TO OPEN IT UP</span><b>01 — CANVAS</b></div>
    </div>
  </section>;
}

const projects=[
  {id:3,name:'Stillwater House',type:'HOSPITALITY',price:'₹20,000',x:-1.15,y:-1,r:-7},
  {id:4,name:'Atelier Form',type:'ARCHITECTURE',price:'₹30,000',x:1.15,y:-1,r:6},
  {id:6,name:'Auralis Retreats',type:'WELLNESS',price:'₹60,000',x:-2,y:0,r:-9},
  {id:7,name:'Veloce Motors',type:'AUTOMOTIVE',price:'₹80,000',x:2,y:0,r:9},
  {id:8,name:'ORA Atelier',type:'COMMERCE',price:'₹1,00,000',x:-1.15,y:1,r:5},
  {id:9,name:'AETHER',type:'REAL ESTATE',price:'₹1,50,000',x:1.15,y:1,r:-5}
];
export function ProjectSpread(){
  const section=useRef(null),progress=useRef(0);
  useSceneProgress(section,progress);
  return <section ref={section} className="cx-spread" aria-labelledby="cx-spread-title">
    <div className="cx-spread-stage">
      <div className="cx-spread-index"><span>THE CANVAS WEBSITE COLLECTION</span><span>01 — 09 / DESIGN STUDIES</span></div>
      <div className="cx-spread-heading"><p className="cx-eyebrow">NINE DIFFERENT BRIEFS</p><h2 id="cx-spread-title">There’s a world<br/>for <em>every idea.</em></h2><p>Explore the demos and find your direction.</p></div>
      <div className="cx-spread-deck">{projects.map((project,index)=><a className="cx-spread-card" href={'/demo/'+project.id} key={project.id} style={{'--i':index-2.5,'--layer':index,'--slot-x':project.x,'--slot-y':project.y,'--turn':`${project.r}deg`}} aria-label={`Explore ${project.name}, ${project.price} demonstration website`}>
        <div className="cx-spread-card-top"><span>{String(index+1).padStart(2,'0')} / {project.type}</span><span aria-hidden="true">↗</span></div>
        <img src={'/price-demos/previews/'+project.id+'.jpg'} alt={project.name+' website preview'} loading="lazy" width="640" height="430"/>
        <div className="cx-spread-card-bottom"><b>{project.name}</b><span>{project.price}</span></div>
      </a>)}</div>
      <div className="cx-spread-foot"><span>DEMONSTRATION WEBSITES · SCOPE AGREED FOR EACH BUILD</span><a href="/demo/">Explore all nine worlds <span aria-hidden="true">↗</span></a></div>
    </div>
  </section>;
}

export function CanvasBridge(){
  const section=useRef(null),progress=useRef(0);useSceneProgress(section,progress);
  return <section className="cx-bridge" ref={section} aria-label="From your idea to your launch"><div className="cx-bridge-stage"><p className="cx-eyebrow">ONE CONNECTED JOURNEY</p><div className="cx-bridge-words" aria-hidden="true">{['IMAGINE.','MAKE.','MATTER.'].map((word,index)=><span key={word} style={{'--row':index}}>{word}</span>)}</div><div className="cx-bridge-caption"><span>YOUR IDEA</span><i aria-hidden="true"/><span>OUR CRAFT</span><i aria-hidden="true"/><span>YOUR WEBSITE</span></div></div></section>;
}
