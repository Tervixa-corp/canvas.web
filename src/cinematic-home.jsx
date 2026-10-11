import React,{useEffect,useRef,useState} from 'react';
import {useCanvasMotion} from './canvas-motion';
import {humanPlans,money} from './plans';

const chapters=[
  {label:'Imagine',eyebrow:'WEBSITE DESIGN & DEVELOPMENT BY HRITVIK',title:<>Your idea.<br/><em>Made real.</em></>,
    body:'A website that feels like you. Thoughtful design, useful features and one person to bring it all together.',tags:['Human made','Built around you']},
  {label:'Design',eyebrow:'01 / GIVE IT A PERSONALITY',title:<>Made to make<br/><em>you feel.</em></>,
    body:'Quiet and considered, or bold and full of movement. We shape the style together, with a great experience on every screen.',tags:['Your own style','Every screen']},
  {label:'Connect',eyebrow:'02 / MAKE THE BEAUTY USEFUL',title:<>Beautiful outside.<br/><em>Connected inside.</em></>,
    body:'Accounts, bookings, payment flows and admin tools when your project needs them. Advanced features are agreed in your individual quote.',tags:['Backend, when needed','Scope agreed with you']},
  {label:'Launch',eyebrow:'03 / OPEN YOUR NEXT CHAPTER',title:<>From your idea<br/><em>to your world.</em></>,
    body:'See your demos, share feedback and launch when you’re ready. Every human website plan includes care after launch.',tags:['Private project demos','Care included']}
];
const clamp=value=>Math.max(0,Math.min(1,value));
function LinkButton({href,children,secondary=false}){
  return <a className={'button'+(secondary?' secondary':'')} href={href}>{children}<span aria-hidden="true">↗</span></a>;
}
function Arrow(){return <span aria-hidden="true">↗</span>;}

function ScenePoster(){
  return <div className="cinema-poster" aria-hidden="true">
    <div className="poster-orbit"/><div className="poster-orbit second"/>
    <span className="poster-sphere"/>
    <div className="poster-sheet rear"/><div className="poster-sheet middle"/>
    <div className="poster-browser">
      <div className="poster-toolbar"><span>● ● ●</span><span>your-next-chapter.com</span></div>
      <div className="poster-page"><small>YOUR WORLD, ON THE WEB.</small><b>canvas.</b><strong>Made for<br/><em>you.</em></strong><span>A little thought. A lot of possibility.</span><i>Explore your world ↗</i><div className="poster-logo"><img src="/canvas-mark.png" alt=""/></div></div>
    </div>
    <div className="poster-phone"><span>canvas.</span><b>A world of<br/>possibility.</b><img src="/canvas-mark.png" alt=""/><small>Made to feel at home.</small></div>
  </div>;
}

function ScrollIntroduction(){
  const {enabled}=useCanvasMotion();
  const track=useRef(null),stage=useRef(null),canvas=useRef(null),panels=useRef([]),sceneRef=useRef(null);
  const [active,setActive]=useState(0),[ready,setReady]=useState(false);
  const [short,setShort]=useState(()=>matchMedia('(max-height: 560px)').matches);
  const [saveData]=useState(()=>Boolean(navigator.connection?.saveData));
  const animated=enabled&&!short;
  useEffect(()=>{
    const query=matchMedia('(max-height: 560px)'),change=()=>setShort(query.matches);
    query.addEventListener('change',change);return()=>query.removeEventListener('change',change);
  },[]);
  useEffect(()=>{
    const section=track.current,viewport=stage.current,drawing=canvas.current;
    if(!section||!viewport)return;
    let disposed=false,frame=0,visible=true,scene=null,previousTime=0;
    let top=0,distance=1,width=1,height=1,target=0,progress=0,chapter=-1;
    const pointer={x:0,y:0};
    function paintText(p){
      viewport.style.setProperty('--story-progress',String(p));
      viewport.style.setProperty('--story-turn',`${(p*100).toFixed(2)}deg`);
      viewport.style.setProperty('--story-lift',`${(p*-110).toFixed(2)}px`);
      const current=Math.min(3,Math.floor(p*3+.5));
      if(current!==chapter){chapter=current;setActive(current);}
      panels.current.forEach((panel,index)=>{
        if(!panel)return;
        // One readable chapter remains visible even if scrolling stops at a boundary.
        const delta=p*3-index;
        panel.style.opacity=index===current?'1':'0';
        panel.style.transform=index===current?'translate3d(0,0,0)':`translate3d(0,${delta>0?-35:35}px,-35px)`;
      });
    }
    function dimensions(){
      const bounds=section.getBoundingClientRect();
      top=scrollY+bounds.top;distance=Math.max(1,section.offsetHeight-viewport.offsetHeight);
      const art=drawing?.parentElement?.getBoundingClientRect();
      width=art?.width||1;height=art?.height||1;
      scene?.resize(width,height);scroll();
    }
    function tick(time){
      frame=0;if(disposed||document.hidden||!visible)return;
      if(time-previousTime<1000/40){frame=requestAnimationFrame(tick);return;}
      const step=Math.min(1,(time-previousTime)/100);previousTime=time;
      progress=animated?progress+(target-progress)*Math.max(.15,step):0;
      if(Math.abs(target-progress)<.0002)progress=target;
      paintText(progress);
      if(scene&&!scene.render(progress,time,pointer)){
        scene.dispose();scene=null;sceneRef.current=null;setReady(false);
      }
      // No animation work continues once this scene leaves the screen.
      if(scene||(animated&&Math.abs(target-progress)>.0002))frame=requestAnimationFrame(tick);
    }
    function schedule(){if(!frame&&!disposed&&visible&&!document.hidden)frame=requestAnimationFrame(tick);}
    function scroll(){target=animated?clamp((scrollY-top)/distance):0;schedule();}
    function move(event){
      if(!animated||event.pointerType==='touch')return;
      pointer.x=Math.max(-1,Math.min(1,event.clientX/innerWidth*2-1));
      pointer.y=Math.max(-1,Math.min(1,event.clientY/innerHeight*2-1));schedule();
    }
    function leave(){pointer.x=0;pointer.y=0;}
    function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0;}else{previousTime=0;scroll();}}
    const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      if(visible){previousTime=0;scroll();}else{cancelAnimationFrame(frame);frame=0;}
    }):null;
    observer?.observe(section);
    const resizeObserver='ResizeObserver' in window?new ResizeObserver(dimensions):null;
    resizeObserver?.observe(viewport);
    window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',dimensions,{passive:true});
    viewport.addEventListener('pointermove',move,{passive:true});viewport.addEventListener('pointerleave',leave);
    document.addEventListener('visibilitychange',visibility);
    dimensions();paintText(0);setReady(false);
    if(animated&&!saveData&&drawing){
      import('./studio-scene').then(({createStudioScene})=>{
        if(disposed)return;
        try{
          scene=createStudioScene(drawing);sceneRef.current=scene;scene.resize(width,height);
          if(!scene.render(target,0,pointer))throw new Error('Scene unavailable');
          setReady(true);schedule();
        }catch{scene?.dispose();scene=null;sceneRef.current=null;setReady(false);}
      }).catch(()=>{if(!disposed)setReady(false);});
    }
    return()=>{
      disposed=true;cancelAnimationFrame(frame);observer?.disconnect();resizeObserver?.disconnect();
      scene?.dispose();sceneRef.current=null;
      window.removeEventListener('scroll',scroll);window.removeEventListener('resize',dimensions);
      viewport.removeEventListener('pointermove',move);viewport.removeEventListener('pointerleave',leave);
      document.removeEventListener('visibilitychange',visibility);
    };
  },[animated,saveData]);
  function jump(index){
    if(!animated)return;
    const section=track.current,viewport=stage.current;
    window.scrollTo({top:scrollY+section.getBoundingClientRect().top+(section.offsetHeight-viewport.offsetHeight)*index/3,behavior:'smooth'});
  }
  function skip(){document.getElementById('canvas-plans')?.scrollIntoView({behavior:animated?'smooth':'auto',block:'start'});}
  return <>
    <section ref={track} className={'cinema-track'+(animated?'':' is-static')} aria-label="Your Canvas, from idea to launch">
      <div ref={stage} className="cinema-stage" data-chapter={active}>
        <div className="cinema-stage-light" aria-hidden="true"/><div className="cinema-stage-grid" aria-hidden="true"/><div className="cinema-glass-backdrop" aria-hidden="true"><i/><i/></div>
        <div className={'cinema-visual'+(ready?' is-ready':'')} aria-hidden="true">
          <ScenePoster/><canvas ref={canvas}/>
          <div className="cinema-object-caption"><span className="cinema-live-dot"/> DESIGN / CRAFT / POSSIBILITY</div>
        </div>
        <div className="cinema-copy wrap">
          <h1 className="canvas-sr-only">Tervixa Canvas. Websites made for you, by Hritvik.</h1>
          <div className="cinema-copy-stack">
            {chapters.map((part,index)=><div ref={element=>{panels.current[index]=element;}} key={part.label} className="cinema-copy-panel" aria-hidden={(animated?active:0)!==index} inert={(animated?active:0)!==index}>
              <p className="eyebrow"><span/> {part.eyebrow}</p>
              <h2>{part.title}</h2><p className="cinema-lead">{part.body}</p>
              <div className="cinema-tags">{part.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
            </div>)}
          </div>
          <div className="cinema-hero-actions"><LinkButton href="#/signup">Let’s make something</LinkButton><button className="cinema-skip" onClick={skip}>Explore plans <span aria-hidden="true">↓</span></button></div>
          <div className="cinema-human-note"><span>H</span><p>One person. Your direct point of contact.<b>Designed & built by Hritvik.</b></p></div>
        </div>
        <div className="cinema-stage-footer wrap">
          {animated?<><div className="cinema-scroll-hint"><span aria-hidden="true">↓</span><p>Scroll to see it take shape<small>You set the pace.</small></p></div><nav className="cinema-chapters" aria-label="Introduction chapters">{chapters.map((part,index)=><button key={part.label} onClick={()=>jump(index)} aria-current={active===index?'step':undefined} aria-label={`Chapter ${index+1}: ${part.label}`}><span>{String(index+1).padStart(2,'0')}</span><b>{part.label}</b></button>)}</nav></>:<p className="cinema-static-note">YOUR IDEA. YOUR OWN SPACE. A HUMAN TOUCH.</p>}
        </div>
        {animated&&<div className="cinema-sequence-progress" aria-hidden="true"><span/></div>}
      </div>
    </section>
    {!animated&&<section className="cinema-static-chapters wrap" aria-label="Design, connection and launch">{chapters.slice(1).map(part=><article key={part.label}><p className="eyebrow">{part.label}</p><h2>{part.title}</h2><p>{part.body}</p></article>)}</section>}
  </>;
}

function Services(){
  const services=[
    {no:'01',title:'Design for your brand',body:'Business websites, portfolios and catalogues built around your brief.',icon:'layers',tags:'STYLE / STORY / CHARACTER'},
    {no:'02',title:'The features you need',body:'Accounts, bookings, backends and payments when included in your quote.',icon:'connect',tags:'SYSTEMS / CONNECTION / CLARITY'},
    {no:'03',title:'Direct support',body:'Talk with Hritvik, review demos and launch with included care.',icon:'orbit',tags:'CONVERSATION / DEMOS / CARE'}
  ];
  return <section className="cinema-services cinema-section wrap">
    <div className="cinema-section-heading"><h2>Websites made for you</h2><p>I’m Hritvik. I design, build and help you launch your website.</p></div>
    <div className="cinema-services-grid">{services.map(service=><article className="cinema-service" key={service.no}><div className={'cinema-service-art '+service.icon} aria-hidden="true"><i/><i/><i/><span/></div><span className="cinema-service-number">{service.no} /</span><h3>{service.title}</h3><p>{service.body}</p></article>)}</div>
  </section>;
}
function Pricing(){
  return <section className="cinema-pricing cinema-section wrap" id="canvas-plans">
    <div className="cinema-section-heading"><h2>Website plans</h2><a className="text-link" href="#/plans">All plans & domain options <Arrow/></a></div>
    <div className="cinema-plans">{humanPlans.map((plan,index)=><article className={'cinema-plan'+(index===1?' spotlight':'')} key={plan.id}>
      <div className="cinema-plan-top"><span>{String(index+1).padStart(2,'0')}</span>{index===1&&<b>Custom style</b>}</div>
      <h3>{plan.name}</h3><p>{plan.description}</p><strong>{plan.quote_required?'Quoted by Hritvik':money(plan.price)}<small>{plan.quote_required?'Price agreed before work':'One-time website build'}</small></strong>
      <ul>{plan.features.slice(0,3).map(feature=><li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
      <div className="cinema-care"><span aria-hidden="true">◎</span><div><b>{plan.care_days} days of care</b><small>Included from your first launch</small></div></div>
      <LinkButton href={'#/new?plan='+plan.id+'&mode='+(plan.quote_required?'quote':'buy')} secondary={index!==1}>{plan.quote_required?'Discuss my project':'Choose '+plan.name}</LinkButton>
      {!plan.quote_required&&<a className="cinema-try" href={'#/new?plan='+plan.id+'&mode=try'}>First project? Try and pay <Arrow/></a>}
    </article>)}</div>
    <p className="cinema-pricing-note">Choose a plan when you click <b>New project</b>. Try and pay is available for your first human website project. Extra features, domain registration and ongoing provider costs are quoted separately.</p>
  </section>;
}
function Work(){
  return <section className="cinema-work cinema-section" aria-labelledby="cinema-work-title"><div className="wrap cinema-work-layout">
    <div className="cinema-work-copy"><p className="eyebrow">OUR WORK</p><h2 id="cinema-work-title">LUMIIX</h2><p>A gift catalogue for bouquets, chocolate arrangements and photo keepsakes.</p><div className="cinema-tags"><span>Gift catalogue</span><span>Photo galleries</span><span>Mobile experience</span></div><a className="text-link" href="https://lumiix.tervixa.in/" target="_blank" rel="noreferrer">Explore LUMIIX <Arrow/></a></div>
    <a className="cinema-work-window" href="https://lumiix.tervixa.in/" target="_blank" rel="noreferrer"><div className="cinema-window-toolbar"><span>● ● ●</span><span>lumiix.tervixa.in</span><Arrow/></div><img src="/lumiix-preview.png" alt="LUMIIX, a website made by Tervixa with a personal gift catalogue" loading="lazy"/><span className="cinema-work-label">HUMAN MADE / BY TERVIXA</span></a>
  </div></section>;
}
function Trial(){
  return <section className="cinema-trial cinema-section wrap"><div className="cinema-trial-copy"><h2>Try your first project</h2><p>Choose a human website plan with Try and pay, or explore a basic AI website with a 30-day trial and 100 welcome credits.</p><LinkButton href="#/signup">Try Canvas for free</LinkButton><small className="cinema-pilot-note"><span/> Open for a small free pilot. Paid AI subscriptions are paused.</small></div>
    <div className="cinema-credit-card"><div className="cinema-credit-top"><span>YOUR FIRST CANVAS</span><span aria-hidden="true">✦</span></div><strong>100<span>welcome credits</span></strong><div className="cinema-credit-meter" aria-hidden="true"><i/><i/><i/><i/></div><dl><div><dt>One website</dt><dd>20 credits</dd></div><div><dt>Five edits</dt><dd>50 credits</dd></div><div><dt>First subdomain publish</dt><dd>20 credits</dd></div><div><dt>A little room left</dt><dd>10 credits</dd></div></dl><p>First project only. Welcome credits are granted once. AI uses our shared free capacity; unsuccessful generations cost no credits.</p></div>
  </section>;
}

export function CinematicHome(){
  return <div className="cinematic-home"><ScrollIntroduction/><Services/><Pricing/><Work/><Trial/><section className="cinema-outro wrap"><div className="cinema-outro-orbit" aria-hidden="true"/><div className="cinema-outro-copy"><h2>Start your project</h2><LinkButton href="#/signup">Start a conversation</LinkButton></div></section></div>;
}
