import React,{useLayoutEffect,useRef} from 'react';
import {useCanvasMotion} from './canvas-motion';
import {humanPlans,money} from './plans';
import './cinematic-home.css';
import {CanvasProjectTheatre} from './canvas-project-theatre';
import {HalftoneWordmarkFooter} from './components/ui/HalftoneWordmarkFooter';
import {CanvasEntry} from './creative-home/CanvasEntry';
import {CanvasFaq} from './creative-home/CanvasHomeDialogs';
import {mountPublicStory,mountStoryTypography} from './site-story.js';
import {RevealTitle} from './creative-home/RevealTitle';

const clamp=value=>Math.max(0,Math.min(1,value));
function LinkButton({href,children,secondary=false}){
  return <a className={'ch-button'+(secondary?' is-secondary':' ch-shiny')} href={href} data-home-magnetic><span>{children}</span><span className="ch-button-arrow" aria-hidden="true">↗</span></a>;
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
      ['--pointer-x','--pointer-y','--pointer-rotate-x','--pointer-rotate-y','--magnet-x','--magnet-y','--type-focus'].forEach(name=>active.element.style.removeProperty(name));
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
          const assembled=clamp(progress*1.5),compact=innerWidth<=700;
          scene.cards.forEach((card,index)=>{
            put(card,'--card-x',`${((1-assembled)*(index-1)*(compact?0:24)).toFixed(2)}px`);
            put(card,'--card-y',`${((1-assembled)*(compact?15:38+index*18)).toFixed(2)}px`);
            put(card,'--card-turn',`${((1-assembled)*(compact?0:[-3,2,3][index])).toFixed(2)}deg`);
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
        if(element.hasAttribute('data-home-split')){
          put(element,'--type-focus',String((x+1)*.5));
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
      const element=event.target instanceof Element?event.target.closest('[data-home-magnetic],[data-home-tilt],[data-home-follow],[data-home-split]'):null;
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

function StudioStatement(){
  const statement='Your ambition deserves a website with its own point of view.';
  return <section className="ch-statement ch-wrap tx-continuity" data-tx-scene="" data-ch-scene="statement" aria-labelledby="ch-statement-title">
    <div className="ch-statement-aside"><SectionIndex number="1">THE STUDIO</SectionIndex><div className="ch-orbital-emblem" aria-hidden="true"><i/><i/><i/><span>c.</span></div><span className="ch-small-label">SMALL STUDIO.<br/>CONSIDERED WORK.</span></div>
    <div className="ch-statement-main"><h2 id="ch-statement-title" className="tx-story-words" data-story-words="" aria-label={statement}>{statement.split(' ').map((word,index)=><React.Fragment key={index}><span className="ch-word" aria-hidden="true">{word}</span>{' '}</React.Fragment>)}</h2><div className="ch-statement-foot"><span className="ch-statement-cross" aria-hidden="true">✳</span><p>I’m Hritvik. I bring design, development and the details together, so your website feels like a natural extension of what you do.</p><a className="ch-text-link" href="#/how">Meet the process <Arrow/></a></div></div>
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
  return <section className="ch-craft tx-continuity" data-tx-scene="" data-ch-scene="craft" aria-labelledby="ch-craft-title"><div className="ch-wrap">
    <div className="ch-heading-row"><div><SectionIndex number="2">DESIGN MEETS POSSIBILITY</SectionIndex><h2 id="ch-craft-title">Considered outside.<br/><em>Connected inside.</em></h2></div><p>The expression of your brand.<br/>The essentials behind it.<br/>Made to work beautifully together.</p></div>
    <div className="ch-craft-stage"><svg className="ch-craft-rail" viewBox="0 0 1200 140" fill="none" aria-hidden="true" preserveAspectRatio="none"><path d="M0 26H188Q214 26 214 52V91Q214 117 240 117H562Q588 117 588 91V52Q588 26 614 26H946Q972 26 972 52V91Q972 117 998 117H1200" pathLength="1"/></svg>
      <div className="ch-craft-grid">{services.map(service=><article className="ch-craft-card" key={service.no} data-home-tilt><div className="ch-craft-card-head"><span>{service.no} /</span><span className="ch-card-cross" aria-hidden="true">+</span></div>{service.art}<div className="ch-craft-card-copy"><h3>{service.title}</h3><p>{service.body}</p><span className="ch-small-label">{service.tag}</span></div></article>)}</div>
    </div>
    <div className="ch-craft-foot"><span>THREE PARTS. ONE THOUGHTFUL WEBSITE.</span><a className="ch-text-link" href="#/plans">Find your starting point <Arrow/></a></div>
  </div></section>;
}

function Pricing(){
  return <section className="ch-pricing tx-continuity" data-tx-scene="" id="canvas-plans" aria-labelledby="ch-plans-title"><div className="ch-wrap">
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
  return <section className="ch-process ch-wrap tx-continuity" data-tx-scene="" data-ch-scene="process" aria-labelledby="ch-process-title"><div className="ch-heading-row"><div><SectionIndex number="5">FROM HELLO TO LIVE</SectionIndex><RevealTitle id="ch-process-title" label="Good work starts with a good conversation.">Good work starts<br/>with a <em>good conversation.</em></RevealTitle></div><a className="ch-text-link" href="#/how">How it all comes together <Arrow/></a></div><ol className="ch-process-steps">{steps.map(step=><li key={step.number}><span className="ch-process-number">{step.number}<i aria-hidden="true">↗</i></span><h3>{step.title}</h3><p>{step.copy}</p><span className="ch-small-label">{step.label}</span></li>)}</ol></section>;
}

function Trial(){
  return <section className="ch-trial tx-continuity" data-tx-scene="" data-ch-scene="trial" aria-labelledby="ch-trial-title"><div className="ch-wrap ch-trial-grid"><div className="ch-trial-copy"><span className="ch-small-label">CURIOUS? THERE’S ROOM TO EXPLORE.</span><h2 id="ch-trial-title">A small start.<br/><em>A world of possibility.</em></h2><p>Choose a human website plan with Try and pay, or explore a basic AI website with a 30-day trial and 100 welcome credits.</p><LinkButton href="#/signup">Try Canvas for free</LinkButton><p className="ch-pilot-note"><span aria-hidden="true"/> Open for a small free pilot.<br/>Paid AI subscriptions are paused.</p></div>
      <div className="ch-credit-ticket"><div className="ch-ticket-top"><img src="/canvas-mark.png" alt=""/><span>YOUR FIRST CANVAS</span><span aria-hidden="true">↗</span></div><div className="ch-ticket-value"><strong>100</strong><span>welcome<br/>credits.</span><i aria-hidden="true">✳</i></div><div className="ch-ticket-perforation" aria-hidden="true"/><dl><div><dt>Start with an idea</dt><dd>Make it yours</dd></div><div><dt>Shape it as you go</dt><dd>Explore & refine</dd></div><div><dt>Your project space</dt><dd>All together</dd></div><div><dt>Your credit balance</dt><dd>In your workspace</dd></div></dl><p>First project only. Welcome credits are granted once. AI credit use depends on the work performed; your workspace shows your balance.</p><div className="ch-ticket-bottom"><span>YOUR IDEA STARTS HERE.</span><div aria-hidden="true"/></div></div>
    </div></section>;
}

function Outro(){
  return <section className="ch-outro ch-wrap tx-continuity" data-tx-scene="" data-home-split="" aria-labelledby="ch-outro-title"><div className="ch-outro-top"><span className="ch-small-label">THE NEXT CHAPTER IS YOURS.</span><span className="ch-outro-asterisk" aria-hidden="true">✳</span></div><RevealTitle splitFocus id="ch-outro-title" label="Let’s make something matter.">Let’s make<br/><em>something matter.</em></RevealTitle><div className="ch-outro-bottom"><p>A new idea. A fresh direction.<br/>A website that feels like you.</p><LinkButton href="#/signup">Start your project</LinkButton><a className="ch-text-link" href="mailto:hritvikkrishnansajeev@gmail.com">Say hello to Hritvik <Arrow/></a></div></section>;
}

export function CinematicHome({footer}){
  const root=useRef(null);
  useHomeChoreography(root);
  useLayoutEffect(()=>{
    const disposeFilm=mountPublicStory(root.current);
    const disposeType=mountStoryTypography(root.current,{split:false});
    return()=>{disposeFilm();disposeType();};
  },[]);
  return <div ref={root} className="cinematic-home canvas-home-editorial"><CanvasEntry/><CanvasProjectTheatre/><StudioStatement/><Services/><Pricing/><Process/><Trial/><CanvasFaq/><Outro/>{footer}<HalftoneWordmarkFooter columns={[]} label="" meta="" backToTop={false} height="clamp(145px,23vw,345px)" palette={{background:'#000000',ink:'#f4f4f4',warm:'#f19253'}} className="ch-end-wordmark"/></div>;
}
