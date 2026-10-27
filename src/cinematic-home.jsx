import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {useCanvasMotion} from './canvas-motion';
import {humanPlans,money} from './plans';
import './cinematic-home.css';
import {CanvasSpatialWorkshop} from './canvas-spatial-workshop';

const chapters=[
  {label:'Imagine',eyebrow:'AN INDEPENDENT WEB STUDIO / BY HRITVIK',title:<>Your idea.<br/><em>Made real.</em></>,
    body:'A website with your character. Thoughtful design, useful features and one person to bring it all together.',tags:['Human made','Built around you']},
  {label:'Design',eyebrow:'01 / GIVE IT A PERSONALITY',title:<>Made to make<br/><em>you feel.</em></>,
    body:'Quiet and considered, or bold and full of movement. We shape the style together, with a great experience on every screen.',tags:['Your own style','Every screen']},
  {label:'Connect',eyebrow:'02 / MAKE THE BEAUTY USEFUL',title:<>Beautiful outside.<br/><em>Connected inside.</em></>,
    body:'Accounts, bookings, payment flows and admin tools when your project needs them. Advanced features are agreed in your individual quote.',tags:['Backend, when needed','Scope agreed with you']},
  {label:'Launch',eyebrow:'03 / OPEN YOUR NEXT CHAPTER',title:<>From your idea<br/><em>to your world.</em></>,
    body:'See your demos, share feedback and launch when you’re ready. Every human website plan includes care after launch.',tags:['Private project demos','Care included']}
];
const clamp=value=>Math.max(0,Math.min(1,value));
function LinkButton({href,children,secondary=false}){
  return <a className={'ch-button'+(secondary?' is-secondary':'')} href={href} data-home-magnetic><span>{children}</span><span className="ch-button-arrow" aria-hidden="true">↗</span></a>;
}
function Arrow(){return <span aria-hidden="true">↗</span>;}
function SectionIndex({number,children}){return <p className="ch-section-index"><span>{number.padStart(2,'0')}</span><span>{children}</span></p>;}

// One event-driven frame serves the homepage compositions. Text and controls are
// visible before enhancement; stopping the scroll also stops the rendering work.
function useHomeChoreography(root){
  const {enabled}=useCanvasMotion();
  useLayoutEffect(()=>{
    const page=root.current;
    if(!page)return;
    page.dataset.homeMotion=enabled?'on':'off';
    if(!enabled)return()=>{delete page.dataset.homeMotion;};
    const fine=matchMedia('(hover: hover) and (pointer: fine)');
    const sections=[...page.querySelectorAll('[data-ch-scene]')].map(element=>({
      element,type:element.dataset.chScene,top:0,height:0,
      words:[...element.querySelectorAll('.ch-word')],cards:[...element.querySelectorAll('.ch-craft-card')]
    }));
    let frame=0,disposed=false,needsMeasure=true,active=null;
    const styles=new Map();
    function put(element,name,value){
      let cached=styles.get(element);if(!cached){cached=new Map();styles.set(element,cached);}
      if(cached.get(name)===value)return;
      cached.set(name,value);element.style.setProperty(name,value);
    }
    function resetPointer(){
      if(!active)return;
      ['--pointer-x','--pointer-y','--pointer-rotate-x','--pointer-rotate-y','--magnet-x','--magnet-y'].forEach(name=>active.element.style.removeProperty(name));
      delete active.element.dataset.pointerActive;styles.delete(active.element);active=null;
    }
    function paint(){
      frame=0;if(disposed||document.hidden)return;
      const y=window.scrollY,viewport=window.innerHeight;
      if(needsMeasure){
        // Layout reads finish before any scene or pointer styles are written.
        sections.forEach(scene=>{const bounds=scene.element.getBoundingClientRect();scene.top=y+bounds.top;scene.height=bounds.height;});
        needsMeasure=false;
      }
      sections.forEach(scene=>{
        const top=scene.top-y;
        if(top>viewport*1.2||top+scene.height<-viewport*.2)return;
        const progress=clamp((viewport*.82-top)/(scene.height*.72+viewport*.36));
        if(scene.type==='statement'){
          scene.words.forEach((word,index)=>put(word,'--word-paint',`${(clamp((progress*1.35-index/scene.words.length)*scene.words.length/1.8)*100).toFixed(1)}%`));
          put(scene.element,'--emblem-turn',`${(progress*95-35).toFixed(2)}deg`);
        }
        if(scene.type==='craft'){
          const assembled=clamp(progress*1.5);
          scene.cards.forEach((card,index)=>{
            put(card,'--card-x',`${((1-assembled)*(index-1)*30).toFixed(2)}px`);
            put(card,'--card-y',`${((1-assembled)*(44+index*28)).toFixed(2)}px`);
            put(card,'--card-turn',`${((1-assembled)*[-4,2.5,5][index]).toFixed(2)}deg`);
          });
          put(scene.element,'--craft-line',String(assembled.toFixed(3)));
        }
        if(scene.type==='work')put(scene.element,'--work-open',String(clamp(progress*1.65).toFixed(3)));
        if(scene.type==='process')put(scene.element,'--process-progress',String(clamp(progress*1.6).toFixed(3)));
        if(scene.type==='trial')put(scene.element,'--ticket-turn',`${((1-clamp(progress*1.5))*6).toFixed(2)}deg`);
      });
      if(active&&fine.matches){
        const {element,x,y,bounds}=active;
        if(element.hasAttribute('data-home-magnetic')){
          put(element,'--magnet-x',`${(x*3).toFixed(2)}px`);put(element,'--magnet-y',`${(y*3).toFixed(2)}px`);
        }
        if(element.hasAttribute('data-home-tilt')){
          put(element,'--pointer-rotate-x',`${(-y*2.3).toFixed(2)}deg`);put(element,'--pointer-rotate-y',`${(x*2.3).toFixed(2)}deg`);
        }
        if(element.hasAttribute('data-home-follow')){
          put(element,'--pointer-x',`${Math.max(58,Math.min(bounds.width-58,(x+1)*bounds.width/2)).toFixed(2)}px`);
          put(element,'--pointer-y',`${Math.max(58,Math.min(bounds.height-58,(y+1)*bounds.height/2)).toFixed(2)}px`);
        }
      }
    }
    function schedule(){if(!frame&&!disposed&&!document.hidden)frame=requestAnimationFrame(paint);}
    function scroll(){resetPointer();schedule();}
    function resize(){resetPointer();needsMeasure=true;schedule();}
    function pointer(event){
      if(!fine.matches||event.pointerType==='touch')return;
      const element=event.target instanceof Element?event.target.closest('[data-home-magnetic],[data-home-tilt],[data-home-follow]'):null;
      if(!element||!page.contains(element)){resetPointer();return;}
      if(active?.element!==element){resetPointer();active={element,bounds:element.getBoundingClientRect(),x:0,y:0};element.dataset.pointerActive='true';}
      active.x=Math.max(-1,Math.min(1,(event.clientX-active.bounds.left)/active.bounds.width*2-1));
      active.y=Math.max(-1,Math.min(1,(event.clientY-active.bounds.top)/active.bounds.height*2-1));schedule();
    }
    function leave(event){if(active&&!active.element.contains(event.relatedTarget))resetPointer();}
    function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0;resetPointer();}else{needsMeasure=true;schedule();}}
    const observer='ResizeObserver' in window?new ResizeObserver(()=>{needsMeasure=true;schedule();}):null;
    observer?.observe(page);
    window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',resize,{passive:true});
    page.addEventListener('pointermove',pointer,{passive:true});page.addEventListener('pointerout',leave,{passive:true});
    document.addEventListener('visibilitychange',visibility);fine.addEventListener('change',resize);
    paint();
    return()=>{
      disposed=true;cancelAnimationFrame(frame);observer?.disconnect();resetPointer();
      window.removeEventListener('scroll',scroll);window.removeEventListener('resize',resize);
      page.removeEventListener('pointermove',pointer);page.removeEventListener('pointerout',leave);
      document.removeEventListener('visibilitychange',visibility);fine.removeEventListener('change',resize);
      styles.forEach((properties,element)=>properties.forEach((_,name)=>element.style.removeProperty(name)));
      delete page.dataset.homeMotion;
    };
  },[root,enabled]);
}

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
  const track=useRef(null),stage=useRef(null),canvas=useRef(null),panels=useRef([]);
  const [active,setActive]=useState(0),[ready,setReady]=useState(false);
  const [short,setShort]=useState(()=>matchMedia('(max-height: 680px)').matches);
  const [saveData]=useState(()=>Boolean(navigator.connection?.saveData));
  const animated=enabled&&!short;
  useEffect(()=>{
    const query=matchMedia('(max-height: 680px)'),change=()=>setShort(query.matches);
    query.addEventListener('change',change);return()=>query.removeEventListener('change',change);
  },[]);
  useEffect(()=>{
    const section=track.current,viewport=stage.current,drawing=canvas.current;
    if(!section||!viewport)return;
    let disposed=false,frame=0,visible=true,scene=null,previousTime=0,loading=false;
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
      if(time-previousTime<1000/(innerWidth<700?30:60)-.7){frame=requestAnimationFrame(tick);return;}
      const step=Math.min(1,(time-previousTime)/100);previousTime=time;
      progress=animated?progress+(target-progress)*Math.max(.15,step):0;
      if(Math.abs(target-progress)<.0002)progress=target;
      paintText(progress);
      if(scene&&!scene.render(progress,progress*22000,pointer)){
        scene.dispose();scene=null;setReady(false);
      }
      // The original scene is advanced by the reader; idle time costs no frames.
      if(animated&&Math.abs(target-progress)>.0002)frame=requestAnimationFrame(tick);
    }
    function schedule(){if(!frame&&!disposed&&visible&&!document.hidden)frame=requestAnimationFrame(tick);}
    function scroll(){target=animated?clamp((scrollY-top)/distance):0;schedule();}
    function move(event){
      if(!animated||event.pointerType==='touch')return;
      pointer.x=Math.max(-1,Math.min(1,event.clientX/innerWidth*2-1));
      pointer.y=Math.max(-1,Math.min(1,event.clientY/innerHeight*2-1));schedule();
    }
    function leave(){pointer.x=0;pointer.y=0;schedule();}
    function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0;}else{previousTime=0;scroll();}}
    const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      if(visible){previousTime=0;loadScene();scroll();}else{cancelAnimationFrame(frame);frame=0;}
    }):null;
    observer?.observe(section);
    const resizeObserver='ResizeObserver' in window?new ResizeObserver(dimensions):null;
    resizeObserver?.observe(viewport);
    window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',dimensions,{passive:true});
    viewport.addEventListener('pointermove',move,{passive:true});viewport.addEventListener('pointerleave',leave);
    document.addEventListener('visibilitychange',visibility);
    function loadScene(){
      if(!animated||saveData||!drawing||loading||scene||disposed)return;
      loading=true;
      import('./studio-scene').then(({createStudioScene})=>{
        if(disposed)return;
        try{
          scene=createStudioScene(drawing);scene.resize(width,height);
          if(!scene.render(target,target*22000,pointer))throw new Error('Scene unavailable');
          setReady(true);schedule();
        }catch{scene?.dispose();scene=null;setReady(false);}
      }).catch(()=>{if(!disposed)setReady(false);});
    }
    dimensions();paintText(0);setReady(false);
    if(!observer)loadScene();
    return()=>{
      disposed=true;cancelAnimationFrame(frame);observer?.disconnect();resizeObserver?.disconnect();
      scene?.dispose();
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
        <div className="cinema-stage-light" aria-hidden="true"/><div className="cinema-stage-grid" aria-hidden="true"/>
        <div className="ch-hero-drafting" aria-hidden="true"><span/><span/><i>THE SHAPE OF YOUR NEXT CHAPTER</i><b>+</b><b>+</b></div>
        <div className={'cinema-visual'+(ready?' is-ready':'')} aria-hidden="true">
          <ScenePoster/><canvas ref={canvas}/>
          <div className="cinema-object-caption"><span className="cinema-live-dot"/> AN IDEA, TAKING SHAPE.</div>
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
          <div className="cinema-human-note"><span>H</span><p>Your designer. Your developer.<b>Your direct point of contact: Hritvik.</b></p></div>
        </div>
        <div className="cinema-stage-footer wrap">
          {animated?<><div className="cinema-scroll-hint"><span aria-hidden="true">↓</span><p>Scroll to unfold the possibilities<small>You set the pace.</small></p></div><nav className="cinema-chapters" aria-label="Introduction chapters">{chapters.map((part,index)=><button key={part.label} onClick={()=>jump(index)} aria-current={active===index?'step':undefined} aria-label={`Chapter ${index+1}: ${part.label}`}><span>{String(index+1).padStart(2,'0')}</span><b>{part.label}</b></button>)}</nav><span className="ch-hero-edition" aria-hidden="true">A PERSONAL WEB STUDIO</span></>:<p className="cinema-static-note">YOUR IDEA. YOUR OWN SPACE. A HUMAN TOUCH.</p>}
        </div>
        {animated&&<div className="cinema-sequence-progress" aria-hidden="true"><span/></div>}
      </div>
    </section>
    {!animated&&<section className="cinema-static-chapters wrap" aria-label="Design, connection and launch">{chapters.slice(1).map(part=><article key={part.label}><p className="eyebrow">{part.label}</p><h2>{part.title}</h2><p>{part.body}</p></article>)}</section>}
  </>;
}

function StudioStatement(){
  const statement='Your ambition deserves a website with its own point of view.';
  return <section className="ch-statement ch-wrap" data-ch-scene="statement" aria-labelledby="ch-statement-title">
    <div className="ch-statement-aside"><SectionIndex number="1">THE STUDIO</SectionIndex><div className="ch-orbital-emblem" aria-hidden="true"><i/><i/><i/><span>c.</span></div><span className="ch-small-label">SMALL STUDIO.<br/>CONSIDERED WORK.</span></div>
    <div className="ch-statement-main"><h2 id="ch-statement-title" aria-label={statement}>{statement.split(' ').map((word,index)=><React.Fragment key={index}><span className="ch-word" aria-hidden="true">{word}</span>{' '}</React.Fragment>)}</h2><div className="ch-statement-foot"><span className="ch-statement-cross" aria-hidden="true">✳</span><p>I’m Hritvik. I bring design, development and the details together, so your website feels like a natural extension of what you do.</p><a className="ch-text-link" href="#/how">Meet the process <Arrow/></a></div></div>
  </section>;
}

function DesignStudy(){
  return <div className="ch-study ch-design-study" aria-hidden="true"><div className="ch-study-top"><img src="/canvas-mark.png" alt=""/><span>AN IDENTITY OF YOUR OWN</span><i>↗</i></div><div className="ch-type-specimen">Aa<span>Good things,<br/><em>by design.</em></span></div><div className="ch-swatch-row"><i/><i/><i/><i/><span>YOUR NEXT CHAPTER / 01</span></div></div>;
}
function ConnectionStudy(){
  return <div className="ch-study ch-connection-study" aria-hidden="true"><div className="ch-connection-label">THOUGHTFUL ON THE INSIDE, TOO.</div><svg viewBox="0 0 320 182" fill="none"><path className="ch-connection-path" d="M57 91H124Q146 91 146 69V47Q146 26 168 26H260M146 91V136Q146 157 168 157H260"/><circle cx="57" cy="91" r="31"/><rect x="234" y="4" width="52" height="44" rx="11"/><rect x="234" y="135" width="52" height="44" rx="11"/><path d="m47 91 7 7 13-14M249 19h22v14h-22zM250 157h20m-10-10v20"/></svg><div className="ch-connection-pills"><span>Accounts</span><span>Bookings</span><span>Payments</span></div><small>WHEN INCLUDED IN YOUR ADVANCED QUOTE</small></div>;
}
function CareStudy(){
  return <div className="ch-study ch-care-study" aria-hidden="true"><div className="ch-care-message"><span className="ch-message-avatar">H</span><div><b>Hritvik</b><span>Your new direction is ready.</span></div><i>↗</i></div><div className="ch-review-sheet"><span>YOUR WEBSITE / DESIGN REVIEW</span><div><i/><i/><i/></div><b>A little more <em>you.</em></b><small><i/> Ready for your feedback</small></div><div className="ch-care-thread"><span>YOUR BRIEF</span><i/><span>OUR CONVERSATION</span><i/><span>YOUR LAUNCH</span></div></div>;
}
function Services(){
  const services=[
    {no:'01',title:'A character of its own.',body:'Business websites, portfolios and catalogues. Designed around your story, with the right feeling on every screen.',art:<DesignStudy/>,tag:'DESIGN / IDENTITY / EXPERIENCE'},
    {no:'02',title:'Beauty with a purpose.',body:'Accounts, bookings, backends and payment flows. The right connections, when your agreed project scope calls for them.',art:<ConnectionStudy/>,tag:'DEVELOPMENT / CONNECTED FEATURES'},
    {no:'03',title:'A person in your corner.',body:'A direct conversation with Hritvik, private project demos and included care to help your website find its feet.',art:<CareStudy/>,tag:'CONVERSATION / LAUNCH / CARE'}
  ];
  return <section className="ch-craft" data-ch-scene="craft" aria-labelledby="ch-craft-title"><div className="ch-wrap">
    <div className="ch-heading-row"><div><SectionIndex number="2">DESIGN MEETS POSSIBILITY</SectionIndex><h2 id="ch-craft-title">Considered outside.<br/><em>Connected inside.</em></h2></div><p>The expression of your brand.<br/>The essentials behind it.<br/>Made to work beautifully together.</p></div>
    <div className="ch-craft-stage"><svg className="ch-craft-rail" viewBox="0 0 1200 140" fill="none" aria-hidden="true" preserveAspectRatio="none"><path d="M0 26H188Q214 26 214 52V91Q214 117 240 117H562Q588 117 588 91V52Q588 26 614 26H946Q972 26 972 52V91Q972 117 998 117H1200" pathLength="1"/></svg>
      <div className="ch-craft-grid">{services.map(service=><article className="ch-craft-card" key={service.no} data-home-tilt><div className="ch-craft-card-head"><span>{service.no} /</span><span className="ch-card-cross" aria-hidden="true">+</span></div>{service.art}<div className="ch-craft-card-copy"><h3>{service.title}</h3><p>{service.body}</p><span className="ch-small-label">{service.tag}</span></div></article>)}</div>
    </div>
    <div className="ch-craft-foot"><span>THREE PARTS. ONE THOUGHTFUL WEBSITE.</span><a className="ch-text-link" href="#/plans">Find your starting point <Arrow/></a></div>
  </div></section>;
}

function Work(){
  return <section className="ch-work ch-wrap" data-ch-scene="work" aria-labelledby="ch-work-title">
    <div className="ch-heading-row ch-work-heading"><SectionIndex number="3">A LITTLE OF OUR WORLD</SectionIndex><a className="ch-text-link" href="#/work">View our work <Arrow/></a></div>
    <div className="ch-work-stage"><div className="ch-work-ruled" aria-hidden="true"><span>01 / SELECTED PROJECT</span><i/><span>DESIGN THAT FEELS PERSONAL.</span></div>
      <div className="ch-work-paper" aria-hidden="true"><span>THE BRIEF</span><b>Little gestures.<br/><em>Lasting memories.</em></b><p>A thoughtful home for meaningful gifts.</p><span className="ch-work-paper-flower">✳</span></div>
      <a className="ch-work-preview" href="https://lumiix.tervixa.in/" target="_blank" rel="noreferrer" data-home-follow aria-label="Explore the live LUMIIX gift catalogue (opens in a new tab)"><div className="ch-work-toolbar"><span className="ch-window-dots"><i/><i/><i/></span><span>lumiix.tervixa.in</span><Arrow/></div><img src="/lumiix-preview.png" alt="LUMIIX, a personal gift catalogue with bouquets, chocolate arrangements and photo keepsakes" width="1266" height="713" loading="lazy"/><span className="ch-work-pointer" aria-hidden="true">VIEW<br/>PROJECT <Arrow/></span></a>
      <span className="ch-work-corner" aria-hidden="true">↗</span>
    </div>
    <div className="ch-work-caption"><div><h2 id="ch-work-title">LUMIIX</h2><span className="ch-small-label">GIFTING, WITH A LITTLE FEELING.</span></div><div className="ch-work-description"><p>Bouquets, chocolate arrangements and photo keepsakes. A personal gift catalogue that puts thoughtful discovery first.</p><div className="ch-tags"><span>Gift catalogue</span><span>Photo galleries</span><span>Mobile experience</span></div><a className="ch-text-link" href="https://lumiix.tervixa.in/" target="_blank" rel="noreferrer">Explore LUMIIX <Arrow/></a></div></div>
  </section>;
}

function Pricing(){
  return <section className="ch-pricing" id="canvas-plans" aria-labelledby="ch-plans-title"><div className="ch-wrap">
    <div className="ch-heading-row"><div><SectionIndex number="4">A PLACE TO BEGIN</SectionIndex><h2 id="ch-plans-title">Big possibility.<br/><em>A clear starting point.</em></h2></div><div className="ch-heading-support"><p>A first home for your business, a signature presence, or something with more behind it. There’s room for your next chapter.</p><a className="ch-text-link" href="#/plans">All plans & domain options <Arrow/></a></div></div>
    <div className="ch-plans">{humanPlans.map((plan,index)=><article className={'ch-plan'+(index===1?' is-signature':'')} key={plan.id}>
      <div className="ch-plan-top"><span>{String(index+1).padStart(2,'0')} / {plan.quote_required?'YOUR SCOPE':`UP TO ${plan.pages} PAGES`}</span>{index===1?<b>YOUR OWN CHARACTER</b>:<span aria-hidden="true">↗</span>}</div>
      <h3>{plan.name}</h3><p className="ch-plan-description">{plan.description}</p>
      <div className="ch-plan-price"><strong>{plan.quote_required?'Let’s talk.':money(plan.price)}</strong><span>{plan.quote_required?'An individual quote from Hritvik':'One-time website build'}</span></div>
      <ul>{plan.features.slice(0,3).map(feature=><li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
      <div className="ch-plan-care"><span aria-hidden="true">◎</span><div><b>{plan.care_days} days of care</b><small>Included from your first launch</small></div></div>
      <LinkButton href={'#/new?plan='+plan.id+'&mode='+(plan.quote_required?'quote':'buy')} secondary={index!==1}>{plan.quote_required?'Discuss my project':'Choose '+plan.name}</LinkButton>
      {!plan.quote_required?<a className="ch-plan-try" href={'#/new?plan='+plan.id+'&mode=try'}>First project? Try and pay <Arrow/></a>:<p className="ch-plan-quote-note">Price & scope agreed before work begins.</p>}
    </article>)}</div>
    <div className="ch-pricing-note"><span aria-hidden="true">↳</span><p>Choose your plan in <b>New project</b>. Try and pay is available for your first human website project. Extra pages and features, domain registration and ongoing provider costs are quoted separately. Accounts, backends and payments require an Advanced quote.</p></div>
  </div></section>;
}

function Process(){
  const steps=[
    {number:'01',title:'A conversation.',copy:'Share your idea and what your website needs to do. We agree the plan, pages and scope together.',label:'YOUR IDEA / A CLEAR BRIEF'},
    {number:'02',title:'A little back & forth.',copy:'See your private project demos, share feedback and refine the details within your agreed revisions.',label:'DESIGN / DEVELOPMENT / DEMOS'},
    {number:'03',title:'Your next chapter.',copy:'Approve your website and get ready to launch. Your included care begins from your first launch.',label:'APPROVAL / LAUNCH / CARE'}
  ];
  return <section className="ch-process ch-wrap" data-ch-scene="process" aria-labelledby="ch-process-title"><div className="ch-heading-row"><div><SectionIndex number="5">FROM HELLO TO LIVE</SectionIndex><h2 id="ch-process-title">Good work starts<br/>with a <em>good conversation.</em></h2></div><a className="ch-text-link" href="#/how">How it all comes together <Arrow/></a></div><ol className="ch-process-steps">{steps.map(step=><li key={step.number}><span className="ch-process-number">{step.number}<i aria-hidden="true">↗</i></span><h3>{step.title}</h3><p>{step.copy}</p><span className="ch-small-label">{step.label}</span></li>)}</ol></section>;
}

function Trial(){
  return <section className="ch-trial" data-ch-scene="trial" aria-labelledby="ch-trial-title"><div className="ch-wrap ch-trial-grid"><div className="ch-trial-copy"><span className="ch-small-label">CURIOUS? THERE’S ROOM TO EXPLORE.</span><h2 id="ch-trial-title">A small start.<br/><em>A world of possibility.</em></h2><p>Choose a human website plan with Try and pay, or explore a basic AI website with a 30-day trial and 100 welcome credits.</p><LinkButton href="#/signup">Try Canvas for free</LinkButton><p className="ch-pilot-note"><span aria-hidden="true"/> Open for a small free pilot.<br/>Paid AI subscriptions are paused.</p></div>
      <div className="ch-credit-ticket"><div className="ch-ticket-top"><img src="/canvas-mark.png" alt=""/><span>YOUR FIRST CANVAS</span><span aria-hidden="true">↗</span></div><div className="ch-ticket-value"><strong>100</strong><span>welcome<br/>credits.</span><i aria-hidden="true">✳</i></div><div className="ch-ticket-perforation" aria-hidden="true"/><dl><div><dt>Start with an idea</dt><dd>Make it yours</dd></div><div><dt>Shape it as you go</dt><dd>Explore & refine</dd></div><div><dt>Your project space</dt><dd>All together</dd></div><div><dt>Your credit balance</dt><dd>In your workspace</dd></div></dl><p>First project only. Welcome credits are granted once. AI credit use depends on the work performed; your workspace shows your balance.</p><div className="ch-ticket-bottom"><span>YOUR IDEA STARTS HERE.</span><div aria-hidden="true"/></div></div>
    </div></section>;
}

function Outro(){
  return <section className="ch-outro ch-wrap" aria-labelledby="ch-outro-title"><div className="ch-outro-top"><span className="ch-small-label">THE NEXT CHAPTER IS YOURS.</span><span className="ch-outro-asterisk" aria-hidden="true">✳</span></div><h2 id="ch-outro-title">Let’s make<br/><em>something matter.</em></h2><div className="ch-outro-bottom"><p>A new idea. A fresh direction.<br/>A website that feels like you.</p><LinkButton href="#/signup">Start your project</LinkButton><a className="ch-text-link" href="mailto:hritvikkrishnansajeev@gmail.com">Say hello to Hritvik <Arrow/></a></div><div className="ch-outro-signature" aria-hidden="true"><img src="/canvas-mark.png" alt=""/><span>canvas.</span><span>DESIGNED & BUILT<br/>BY HRITVIK.</span></div></section>;
}

export function CinematicHome(){
  const root=useRef(null);
  useHomeChoreography(root);
  const {enabled}=useCanvasMotion();
  useEffect(()=>{if(!enabled)return;let dead=false,cleanup=null;import('./creative-scroll').then(module=>{if(!dead&&root.current)cleanup=module.mountCreativeScroll(root.current);}).catch(()=>{});return()=>{dead=true;cleanup?.();};},[enabled]);
  return <div ref={root} className="cinematic-home canvas-home-editorial"><ScrollIntroduction/><StudioStatement/><Services/><CanvasSpatialWorkshop/><Work/><Pricing/><Process/><Trial/><Outro/></div>;
}
