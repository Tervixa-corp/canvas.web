import React,{useEffect,useRef,useState} from 'react';
import {motion} from 'framer-motion';
import {connect} from '../client';
import {useCanvasMotion} from '../canvas-motion';
import {CanvasSearch} from './CanvasHomeDialogs';
import {RevealTitle} from './RevealTitle';
import {storyVisual,storyBeats} from '../site-story.js';
import './creative-entry.css';

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const MAX_PROMPT=3000;
const press={type:'spring',stiffness:490,damping:33};
const image=id=>'/price-demos/previews/'+id+'.jpg';
const projects=[
  {id:3,name:'Stillwater House',type:'HOSPITALITY',price:'₹20,000'},
  {id:4,name:'Atelier Form',type:'ARCHITECTURE',price:'₹30,000'},
  {id:6,name:'Auralis Retreats',type:'WELLNESS',price:'₹60,000'},
  {id:7,name:'Veloce Motors',type:'AUTOMOTIVE',price:'₹80,000'},
  {id:8,name:'ORA Atelier',type:'COMMERCE',price:'₹1,00,000'},
  {id:9,name:'AETHER',type:'REAL ESTATE',price:'₹1,50,000'}
];

// A single scroll sample per frame; content stays in normal flow on smaller screens.
export function useSceneProgress(ref,{pinned=false,progressRef=null}={}){
  const {enabled}=useCanvasMotion();
  useEffect(()=>{
    const el=ref.current;
    if(!el||!enabled)return;
    const sticky=matchMedia('(min-width: 941px) and (min-height: 730px)');
    let frame=0,visible=true;
    function paint(){
      frame=0;
      if(!visible||document.hidden)return;
      const box=el.getBoundingClientRect(),stage=el.firstElementChild;
      const p=pinned&&sticky.matches?clamp(-box.top/Math.max(1,box.height-stage.offsetHeight)):clamp((innerHeight*.96-box.top)/(box.height+innerHeight*.45));
      if(progressRef)progressRef.current=p;
      el.style.setProperty('--scene-p',p.toFixed(4));
    }
    function schedule(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(paint);}
    const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)schedule();},{rootMargin:'160px 0px'});
    const resize=new ResizeObserver(schedule);
    observer.observe(el);resize.observe(el);
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
    document.addEventListener('visibilitychange',schedule);schedule();
    return()=>{observer.disconnect();resize.disconnect();cancelAnimationFrame(frame);removeEventListener('scroll',schedule);removeEventListener('resize',schedule);document.removeEventListener('visibilitychange',schedule);el.style.removeProperty('--scene-p');};
  },[ref,enabled,pinned,progressRef]);
}

function DotField({surface}){
  const drawing=useRef(null);
  const {enabled}=useCanvasMotion();
  useEffect(()=>{
    const canvas=drawing.current,host=surface.current,scene=host?.closest('[data-story-film]');
    if(!host||!canvas||!enabled||navigator.connection?.saveData)return;
    const ctx=canvas.getContext('2d');if(!ctx)return;
    const controller=new AbortController(),opts={signal:controller.signal,passive:true};
    let raf=0,visible=false,width=0,height=0,x=-1000,y=-1000,decay=0;
    function draw(time){
      raf=0;if(!visible||document.hidden)return;
      const strength=Math.max(0,Math.min(1,(decay-time)/400));
      ctx.clearRect(0,0,width,height);
      const gap=width<430?16:28,phase=Number(scene?.style.getPropertyValue('--tx-scroll')||0),fold=Math.sin(phase*Math.PI*.8);
      for(let yy=gap*.5;yy<height;yy+=gap)for(let xx=gap*.5;xx<width;xx+=gap){
        const dx=xx-x,dy=yy-y,d=Math.hypot(dx,dy),power=Math.max(0,1-d/155)*strength;
        const edge=Math.max(.12,1-Math.abs(xx/width-.56)*1.1-Math.abs(yy/height-.49)*.68);
        const ax=xx-width*.55,ay=yy-height*.48,flow=Math.max(0,1-Math.hypot(ax,ay)/Math.max(width,height))*.21*fold;
        ctx.beginPath();ctx.arc(xx+dx*power*.19-ax*flow+ay*flow*.34,yy+dy*power*.19-ay*flow-ax*flow*.34,.85+power*2.15+flow*.7,0,Math.PI*2);
        ctx.fillStyle=power>.18?'#ffa679':'#cdcdcd';ctx.globalAlpha=edge*(.27+power*.72);ctx.fill();
      }
      ctx.globalAlpha=1;
      if(strength>0)schedule();
    }
    function schedule(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(draw);}
    function resize(){const dpr=Math.min(devicePixelRatio||1,1.5);width=canvas.clientWidth;height=canvas.clientHeight;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);schedule();}
    function point(e){const bounds=canvas.getBoundingClientRect();x=e.clientX-bounds.left;y=e.clientY-bounds.top;decay=performance.now()+400;schedule();}
    function leave(){decay=performance.now()+360;schedule();}
    const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)schedule();else{cancelAnimationFrame(raf);raf=0;}});
    const ro=new ResizeObserver(resize);io.observe(canvas);ro.observe(canvas);resize();
    const field=scene||host;field.addEventListener('pointermove',point,opts);field.addEventListener('pointerdown',point,opts);field.addEventListener('pointerleave',leave,opts);
    document.addEventListener('visibilitychange',schedule,opts);window.addEventListener('scroll',schedule,opts);
    return()=>{controller.abort();ro.disconnect();io.disconnect();cancelAnimationFrame(raf);ctx.clearRect(0,0,width,height);};
  },[surface,enabled]);
  return <canvas ref={drawing} className="cx-dot-field" aria-hidden="true"/>;
}

function PreviewStage(){
  const surface=useRef(null);
  return <figure ref={surface} className="cx-entry-art" aria-label="Website design previews from the Canvas demo collection">
    <div className="cx-art-grid" aria-hidden="true"/>
    <DotField surface={surface}/>
    <div className="cx-tilted-grid" aria-hidden="true">{[3,6,9,4,7,5].map(id=><img key={id} src={image(id)} alt="" width="640" height="430" decoding="async" fetchPriority="low"/>)}</div>
    <div className="cx-entry-window">
      <div className="cx-window-bar" aria-hidden="true"><span><i/><i/><i/></span><span>ORA ATELIER / WEB CONCEPT</span></div>
      <img src={image('8-watch')} alt="ORA Atelier watch website preview" width="1271" height="574" fetchPriority="high" decoding="async"/>
    </div>
    <div className="cx-glass-mark" aria-hidden="true"><i/><img src="/canvas-mark.png" alt="" width="40" height="40"/></div>

  </figure>;
}

const canvasVisual={__html:storyVisual('canvas','/story-media',{eager:true})};
const canvasBeats={__html:storyBeats('canvas','/story-media',{start:1})};

export function CanvasEntry(){
  const input=useRef(null);
  const {enabled}=useCanvasMotion();
  const [prompt,setPrompt]=useState(''),[opening,setOpening]=useState(false);
  async function start(e){
    e.preventDefault();const value=prompt.trim();if(!value||opening)return;
    setOpening(true);
    try{sessionStorage.setItem('canvas-start-prompt',value.slice(0,MAX_PROMPT))}catch{}
    try{const client=await connect();const {data}=await client.auth.getSession();location.hash=data?.session?'#/ai':'#/signup?next=%2Fai';}
    catch{location.hash='#/signup?next=%2Fai';}
    finally{setOpening(false);}
  }
  return <section className="tx-story tx-canvas-story" id="film-canvas" data-story-film="canvas" data-story-base="/story-media" aria-labelledby="cx-entry-title">
    <div className="tx-story-stage" data-pin-stage="" aria-hidden="true"><div className="cx-story-projection" dangerouslySetInnerHTML={canvasVisual}/><PreviewStage/></div>
    <div className="tx-flow-track">
      <article className="cx-entry tx-flow-beat tx-canvas-opening" data-flow-beat="0">
        <div className="cx-entry-layout ch-wrap">
          <div className="cx-entry-copy">
            <p className="cx-eyebrow"><i/> INDEPENDENT WEB STUDIO / BY HRITVIK</p>
            <RevealTitle as="h1" id="cx-entry-title" label="Your idea. Built for the web."><span className="cx-title-line"><span>Your idea.</span></span><span className="cx-title-line"><span>Built for <em>the web.</em></span></span></RevealTitle>
            <p className="cx-entry-description">Custom websites for businesses, brands and independent creators.</p>
          </div>
          <div className="cx-opening-still"><img src={image('8-watch')} alt="ORA Atelier, a Canvas design concept for an independent watchmaker" width="1271" height="574" fetchPriority="high" decoding="async"/></div>
          <div className="cx-entry-brief">
            <motion.form className="cx-start" layout={enabled?'position':false} transition={press} onSubmit={start}>
              <label className="canvas-sr-only" htmlFor="canvas-first-idea">Describe the website you want to create</label>
              <textarea ref={input} id="canvas-first-idea" value={prompt} onChange={e=>setPrompt(e.target.value)} maxLength={MAX_PROMPT} rows={2} placeholder="What would you love to build?" required onKeyDown={e=>{if(!e.nativeEvent.isComposing&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();e.currentTarget.form?.requestSubmit();}}}/>
              <div className="cx-start-toolbar"><span><i aria-hidden="true">✦</i> Canvas AI</span><motion.button className="ch-shiny" type="submit" disabled={!prompt.trim()||opening} aria-label="Continue with your website idea" whileTap={enabled?{scale:.96}:undefined} transition={press}>{opening?'Opening…':'Continue'} <span aria-hidden="true">↗</span></motion.button></div>
            </motion.form>
            <div className="cx-entry-actions"><a className="ch-text-link" href="#/plans">Build with Hritvik <span aria-hidden="true">↗</span></a><CanvasSearch/></div>
          </div>
        </div>
        <div className="cx-opening-cue ch-wrap" aria-hidden="true"><span>DESIGN · DEVELOPMENT · LAUNCH</span><span>SCROLL TO EXPLORE ↓</span></div>
      </article>
      <div className="cx-story-beats" dangerouslySetInnerHTML={canvasBeats}/>
    </div>
  </section>;
}

export function ProjectSpread(){
  const section=useRef(null);useSceneProgress(section);
  return <section ref={section} className="cx-spread ch-wrap" aria-labelledby="cx-spread-title">
    <div className="ch-heading-row"><div><p className="cx-eyebrow"><i/> THE DEMO COLLECTION</p><h2 id="cx-spread-title">Find your <em>direction.</em></h2></div><a className="ch-text-link" href="/demo/">Explore all nine demos <span aria-hidden="true">↗</span></a></div>
    <div className="cx-spread-deck">{projects.map((project,index)=><a className="cx-spread-card" href={'/demo/'+project.id+'/'} key={project.id} style={{'--i':index%3,'--turn':index%2?'3deg':'-3deg'}} aria-label={'Explore '+project.name+', '+project.price+' demonstration website'}>
      <img src={image(project.id)} alt="" loading="lazy" decoding="async" width="640" height="430"/>
      <div className="cx-spread-meta"><div><small>{project.type}</small><b>{project.name}</b></div><span>{project.price}<i aria-hidden="true">↗</i></span></div>
    </a>)}</div>
    <p className="cx-spread-note">Demonstration websites. The scope for your own site is agreed before work begins.</p>
  </section>;
}

export function CanvasBridge(){
  const section=useRef(null);useSceneProgress(section);
  const {enabled}=useCanvasMotion();
  useEffect(()=>{
    const text=section.current?.querySelector('.cx-bridge-words');
    if(!text||!enabled)return;
    const letters=[...text.querySelectorAll('.cx-split-letter')],fine=matchMedia('(pointer:fine) and (hover:hover)');
    let frame=0,x=0,y=0,centers=[];
    function enter(){centers=letters.map(letter=>{const r=letter.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];});}
    function paint(){frame=0;centers.forEach(([cx,cy],i)=>{const dx=cx-x,dy=cy-y,range=Math.hypot(dx,dy),force=Math.max(0,1-range/120)**2*17;letters[i].style.setProperty('--split-x',(dx/(range||1)*force).toFixed(1)+'px');letters[i].style.setProperty('--split-y',(dy/(range||1)*force).toFixed(1)+'px');});}
    function move(event){if(!fine.matches||event.pointerType==='touch')return;if(!centers.length)enter();x=event.clientX;y=event.clientY;if(!frame)frame=requestAnimationFrame(paint);}
    function reset(){cancelAnimationFrame(frame);frame=0;centers=[];letters.forEach(letter=>{letter.style.removeProperty('--split-x');letter.style.removeProperty('--split-y');});}
    text.addEventListener('pointermove',move,{passive:true});text.addEventListener('pointerleave',reset);window.addEventListener('scroll',reset,{passive:true});
    return()=>{text.removeEventListener('pointermove',move);text.removeEventListener('pointerleave',reset);window.removeEventListener('scroll',reset);reset();};
  },[enabled]);
  return <section className="cx-bridge" ref={section} aria-label="Imagine, make, matter"><div className="ch-wrap cx-bridge-inner"><p className="cx-eyebrow"><i/> ONE CONNECTED JOURNEY</p><div className="cx-bridge-words" aria-hidden="true">{['Imagine.','Make.','Matter.'].map((word,index)=><span key={word} style={{'--row':index-1}}>{[...word].map((letter,i)=><span className="cx-split-letter" key={i}>{letter}</span>)}</span>)}</div><div className="cx-bridge-caption"><span>YOUR IDEA</span><i aria-hidden="true"/><span>OUR CRAFT</span><i aria-hidden="true"/><span>YOUR WEBSITE</span></div></div></section>;
}
