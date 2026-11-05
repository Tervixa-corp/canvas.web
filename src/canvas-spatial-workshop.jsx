import React,{useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {useCanvasMotion} from './canvas-motion';
import './canvas-spatial-workshop.css';

const chapters=[
  {name:'Brief',title:'Start with what people need.',copy:'For a boutique stay, that means finding a room, understanding the place and asking about a visit.',proof:'A clear brief',detail:'Find a room • Explore the property • Enquire'},
  {name:'Design',title:'Make the experience feel right.',copy:'The design gives the property a voice. Photography, a readable type scale and a simple route to the rooms do the work.',proof:'An editorial direction',detail:'Warm materials • Quiet typography • Room photography'},
  {name:'Build',title:'Turn a good idea into a working site.',copy:'Build the pages and enquiry flow so guests can explore comfortably from a desktop or a phone.',proof:'A website people can use',detail:'Responsive pages • Stay enquiries'},
  {name:'Launch',title:'Give the finished work a home.',copy:'Review the site together, agree the final details and connect its address when you’re ready to go live.',proof:'A site ready to share',detail:'Final review • Domain setup • Included care'},
];
const clamp=p=>Math.max(0,Math.min(1,p));

export function CanvasSpatialWorkshop(){
  const {enabled}=useCanvasMotion(),track=useRef(null),activeRef=useRef(0),jump=useRef(()=>{});
  const [active,setActive]=useState(0);
  const change=index=>{if(activeRef.current!==index){activeRef.current=index;setActive(index);}};
  useEffect(()=>{
    const el=track.current;if(!el)return;
    const wide=matchMedia('(min-width: 941px) and (min-height: 730px)');
    let frame=0,holdUntil=0,visible=true;
    const stage=el.firstElementChild;
    function paint(time){
      frame=0;if(!visible||document.hidden)return;
      const r=el.getBoundingClientRect();
      const sticky=wide.matches&&enabled;
      const p=sticky?clamp(-r.top/Math.max(1,r.height-stage.offsetHeight)):clamp((innerHeight-r.top)/(r.height+innerHeight*.36));
      el.style.setProperty('--workshop-p',p.toFixed(4));
      if(sticky&&time>=holdUntil&&r.top<=0&&r.bottom>=stage.offsetHeight-2)change(Math.min(chapters.length-1,Math.floor(p*chapters.length)));
    }
    function schedule(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(paint);}
    jump.current=index=>{
      change(index);
      if(wide.matches&&enabled){
        holdUntil=performance.now()+600;
        window.scrollTo({top:scrollY+el.getBoundingClientRect().top+Math.max(0,el.offsetHeight-stage.offsetHeight)*(index+.16)/chapters.length,behavior:'smooth'});
      }
    };
    const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)schedule();},{rootMargin:'120px 0px'});
    io.observe(el);
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});document.addEventListener('visibilitychange',schedule);
    schedule();return()=>{jump.current=()=>{};io.disconnect();cancelAnimationFrame(frame);removeEventListener('scroll',schedule);removeEventListener('resize',schedule);document.removeEventListener('visibilitychange',schedule);el.style.removeProperty('--workshop-p');};
  },[enabled]);
  const item=chapters[active];
  return <section ref={track} className="cx-workshop" aria-labelledby="cx-workshop-title">
    <div className="cx-workshop-stage"><div className="ch-wrap cx-workshop-inner">
      <div className="cx-workshop-label"><p className="cx-eyebrow"><i/> 03 / HOW WE BUILD</p><span>EXAMPLE BRIEF: STILLWATER HOUSE</span></div>
      <div className="cx-workshop-layout">
        <div className="cx-workshop-copy"><h2 id="cx-workshop-title">From the first brief to <em>the live site.</em></h2>
          <AnimatePresence initial={false} mode="wait"><motion.div key={item.name} className="cx-workshop-step-copy" initial={enabled?{opacity:0,y:8}:false} animate={{opacity:1,y:0}} exit={enabled?{opacity:0,y:-6}:undefined} transition={{duration:enabled?.2:0}}><h3>{item.title}</h3><p>{item.copy}</p></motion.div></AnimatePresence>
          <a href="#/how" className="ch-text-link">See how it works <span aria-hidden="true">↗</span></a>
        </div>
        <div className="cx-workshop-art" data-step={active} aria-hidden="true">
          <div className="cx-workshop-paper"><div className="cx-workshop-paper-top"><span>STILLWATER HOUSE</span><span>0{active+1} / 04</span></div><div className="cx-workshop-media">
            <img src="/price-demos/previews/3.jpg" alt="" loading="lazy" decoding="async" width="640" height="430"/>
            <div className="cx-workshop-blueprint"><i/><i/><i/><i/></div>
          </div><div className="cx-workshop-paper-foot"><b>{item.proof}</b><span>{item.detail}</span></div></div>
        </div>
      </div>
      <div className="cx-workshop-tabs" role="group" aria-label="Explore the website build stages">{chapters.map(({name},i)=><button type="button" key={name} aria-pressed={i===active} onClick={()=>jump.current(i)}><span>{String(i+1).padStart(2,'0')}</span>{name}<i aria-hidden="true"/></button>)}</div>
    </div></div>
  </section>;
}
