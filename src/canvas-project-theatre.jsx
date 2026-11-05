import React,{useRef,useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {useCanvasMotion} from './canvas-motion';
import {useSceneProgress} from './creative-home/CanvasEntry';
import './canvas-project-theatre.css';

export const theatreProjects=[
  {name:'LUMIIX',kind:'CLIENT WEBSITE',type:'A personal gift catalogue',copy:'Bouquets, keepsakes and thoughtful little discoveries. A warm, personal place to find a gift.',image:'/lumiix-preview.png',href:'https://lumiix.tervixa.in/',color:'#798f78',label:'Explore LUMIIX'},
  {name:'Aero Atlas',kind:'INTERACTIVE CONCEPT',type:'A world worth going for',copy:'A travel experience built around discovery, moving maps and the details of a journey.',image:'/price-demos/previews/5.jpg',href:'/demo/5/',color:'#60879c',label:'Explore the travel demo'},
  {name:'Auralis',kind:'INTERACTIVE CONCEPT',type:'A slower kind of escape',copy:'A retreat told through landscape, architecture and light. Space to explore at your own pace.',image:'/price-demos/previews/6.jpg',href:'/demo/6/',color:'#9c8a65',label:'Explore the retreat demo'},
  {name:'ORA',kind:'INTERACTIVE CONCEPT',type:'A study in precision',copy:'A watch experience that opens up the craft, from its finished form to its moving mechanism.',image:'/price-demos/previews/8.jpg',href:'/demo/8/',color:'#8c7964',label:'Explore the watch demo'},
  {name:'AETHER',kind:'INTERACTIVE CONCEPT',type:'Architecture, in perspective',copy:'An architectural world with room to look closer. Materials, spaces and a different point of view.',image:'/price-demos/previews/9.jpg',href:'/demo/9/',color:'#777e72',label:'Explore the architecture demo'}
];

export function CanvasProjectTheatre(){
  const {enabled}=useCanvasMotion();
  const track=useRef(null),pointer=useRef(null);
  const [active,setActive]=useState(0),direction=useRef(1);
  useSceneProgress(track);
  const project=theatreProjects[active];
  function choose(next){const i=Math.max(0,Math.min(theatreProjects.length-1,next));direction.current=i>=active?1:-1;setActive(i);}
  const slide={initial:d=>({opacity:0,x:34*d,rotateY:-9*d}),animate:{opacity:1,x:0,rotateY:0},exit:d=>({opacity:0,x:-26*d,rotateY:7*d})};
  return <section className="cx-theatre ch-wrap" ref={track} aria-labelledby="ch-theatre-title">
    <div className="ch-heading-row"><div><p className="cx-eyebrow"><i/> 04 / SELECTED WORK</p><h2 id="ch-theatre-title">Different worlds.<br/><em>A point of view.</em></h2></div><a className="ch-text-link" href="#/work">More client work <span aria-hidden="true">↗</span></a></div>
    <div className="cx-theatre-layout">
      <div className="cx-theatre-view" aria-hidden="true" onPointerDown={e=>{if(e.pointerType==='touch')pointer.current={x:e.clientX,y:e.clientY};}} onPointerCancel={()=>{pointer.current=null;}} onPointerUp={e=>{const p=pointer.current;pointer.current=null;if(p&&Math.abs(e.clientX-p.x)>42&&Math.abs(e.clientX-p.x)>Math.abs(e.clientY-p.y)*1.3)choose(active+(e.clientX<p.x?1:-1));}}>
        <div className="cx-theatre-chrome"><span><i/><i/><i/></span><span>CANVAS / WEBSITE STUDY {String(active+1).padStart(2,'0')}</span></div>
        <AnimatePresence initial={false} mode="sync" custom={direction.current}><motion.img key={project.name} src={project.image} alt="" width="640" height="430" loading="lazy" decoding="async" variants={slide} custom={direction.current} initial={enabled?'initial':false} animate="animate" exit={enabled?'exit':undefined} transition={{duration:enabled?.42:0,ease:[.2,.74,.22,1]}}/></AnimatePresence>
      </div>
      <div className="cx-theatre-caption" aria-live="polite">
        <span className="cx-theatre-index">{String(active+1).padStart(2,'0')} / {String(theatreProjects.length).padStart(2,'0')}</span>
        <small>{project.kind}</small><h3>{project.name}</h3><p>{project.copy}</p><a href={project.href} className="ch-text-link">{project.label}<span aria-hidden="true">↗</span></a>
        <div className="cx-theatre-arrows"><button type="button" onClick={()=>choose(active-1)} disabled={active===0} aria-label="Previous project">←</button><button type="button" onClick={()=>choose(active+1)} disabled={active===theatreProjects.length-1} aria-label="Next project">→</button></div>
      </div>
    </div>
    <div className="cx-theatre-tabs" aria-label="Choose a project" role="group">{theatreProjects.map((p,i)=><button type="button" key={p.name} aria-pressed={i===active} onClick={()=>choose(i)}><i aria-hidden="true"/>{p.name}</button>)}</div>
  </section>;
}
