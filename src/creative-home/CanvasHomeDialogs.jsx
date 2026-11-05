import React,{useEffect,useRef,useState,useId} from 'react';
import {useCanvasMotion} from '../canvas-motion';

const directory=[
  ['Plans & pricing','#/plans','Plans','packages costs starting price website human care'],
  ['Explore the demo collection','/demo/','Demos','work examples preview designs'],
  ['Client work','#/work','Portfolio','LUMIIX projects portfolio websites'],
  ['How it works','#/how','Studio','process timeline launch care'],
  ['Open my workspace','#/login','Account','sign in dashboard project'],
  ['Try Canvas','#/signup','Account','register canvas AI trial'],
  ['Tervixa Solar','/demo/1/','Demo 01','solar installation'],
  ['Morrow Coffee','/demo/2/','Demo 02','coffee cafe'],
  ['Stillwater House','/demo/3/','Demo 03','hotel resort stay'],
  ['Atelier Form','/demo/4/','Demo 04','architecture design'],
  ['Aero Atlas','/demo/5/','Demo 05','travel flight'],
  ['Auralis Retreats','/demo/6/','Demo 06','wellness nature'],
  ['Veloce Motors','/demo/7/','Demo 07','automotive electric car'],
  ['ORA Atelier','/demo/8/','Demo 08','watch ecommerce'],
  ['AETHER Residences','/demo/9/','Demo 09','real estate properties buildings'],
];
const searchTerms=s=>s.trim().toLowerCase().split(/\s+/).filter(Boolean);

export function CanvasSearch(){
  const dialog=useRef(null),field=useRef(null),links=useRef([]),restore=useRef(null);
  const id=useId();
  const [query,setQuery]=useState(''),[active,setActive]=useState(0);
  const terms=searchTerms(query);
  const results=(terms.length?directory.filter(item=>terms.every(term=>[item[0],item[2],item[3]].join(' ').toLowerCase().includes(term))):directory.slice(0,6)).slice(0,8);
  function open(){
    if(!dialog.current||dialog.current.open)return;
    restore.current=document.activeElement;setQuery('');setActive(0);dialog.current.showModal();field.current?.focus();
  }
  useEffect(()=>{
    function shortcuts(e){if(e.key.toLowerCase()==='k'&&(e.metaKey||e.ctrlKey)&&!e.altKey){e.preventDefault();open();}}
    window.addEventListener('keydown',shortcuts);return()=>window.removeEventListener('keydown',shortcuts);
  },[]);
  function navigate(e){
    if(e.nativeEvent.isComposing)return;
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dialog.current?.close();return;}
    if(!results.length)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();const next=(active+(e.key==='ArrowDown'?1:-1)+results.length)%results.length;setActive(next);links.current[next]?.scrollIntoView({block:'nearest'});
    }else if(e.key==='Enter'&&document.activeElement===field.current){e.preventDefault();links.current[active]?.click();}
  }
  return <>
    <button className="cx-find-button" type="button" onClick={open} aria-haspopup="dialog"><SearchIcon/> Find in Canvas <kbd>Ctrl K</kbd></button>
    <dialog ref={dialog} className="cx-modal cx-search" aria-labelledby={id+'-heading'} onClick={e=>{if(e.target===e.currentTarget)dialog.current.close();}} onClose={()=>restore.current?.focus({preventScroll:true})}>
      <div className="cx-modal-inner" onKeyDown={navigate}>
        <div className="cx-search-bar"><SearchIcon/><label id={id+'-heading'} className="canvas-sr-only" htmlFor={id+'-query'}>Find a page in Canvas</label><input ref={field} id={id+'-query'} type="search" value={query} placeholder="Search plans, demos and pages…" autoComplete="off" onChange={e=>{setQuery(e.target.value);setActive(0);}}/><button type="button" className="cx-modal-close" aria-label="Close search" onClick={()=>dialog.current.close()}>×</button></div>
        <div className="cx-search-results" aria-label="Matching pages"><small aria-live="polite">{terms.length?(results.length?results.length+' MATCHING PAGES':'NO MATCHING PAGES'):'POPULAR DESTINATIONS'}</small>{results.map(([label,href,type],i)=><a href={href} key={href} ref={element=>{links.current[i]=element;}} className={i===active?'is-active':''} onFocus={()=>setActive(i)} onPointerMove={()=>setActive(i)} onClick={()=>dialog.current.close()}><span>{label}</span><span>{type} <i aria-hidden="true">↗</i></span></a>)}{!results.length&&<p>Try a word like “portfolio”, “watch” or “pricing”.</p>}</div>
        <div className="cx-search-hints"><span>↑ ↓ to move</span><span>Enter to open</span><span>Esc to close</span></div>
      </div>
    </dialog>
  </>;
}

function SearchIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" width="17" height="17" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5" strokeLinecap="round"/></svg>;}

const answers=[
  ['What kind of website can I build?','Canvas builds business websites, portfolios and catalogues. Projects that need accounts, bookings, payments or other backend features start with an Advanced quote.'],
  ['Can I review my site before it goes live?','Yes. Your private workspace is where Hritvik shares demos, you leave feedback and the final version is approved for launch.'],
  ['Does a website plan include a domain?','Domain registration is quoted separately. You can ask for a domain quote or discuss connecting one you already own.'],
  ['How long is the included care period?','Launch includes 30 days of care, Signature includes 90 days, and Advanced includes 180 days. The care period starts when the website first launches.'],
  ['Where can I see what Canvas can build?','Open the demo collection to try nine example websites. Each demo represents a design and feature scope; your own project starts with a brief.'],
];
export function CanvasFaq(){
  const dialog=useRef(null),trigger=useRef(null),close=useRef(null),timer=useRef(0);
  const id=useId();const {enabled}=useCanvasMotion();
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  function dismiss(){const node=dialog.current;if(!node?.open)return;if(!enabled){node.close();return;}node.dataset.closing='true';clearTimeout(timer.current);timer.current=setTimeout(()=>node.close(),220);}
  return <section className="ch-faq ch-wrap" aria-labelledby={id+'-title'}>
    <div><p className="cx-eyebrow"><i/> BEFORE YOU START</p><h2 id={id+'-title'}>A few good <em>questions.</em></h2><p>How the process, domains and after launch care work.</p></div>
    <button ref={trigger} type="button" className="ch-button is-secondary" aria-haspopup="dialog" onClick={()=>{dialog.current.showModal();close.current?.focus();}}><span>Read the FAQ</span><span className="ch-button-arrow" aria-hidden="true">↗</span></button>
    <dialog ref={dialog} className="cx-modal cx-faq-drawer" aria-labelledby={id+'-drawer'} onCancel={e=>{e.preventDefault();dismiss();}} onClick={e=>{if(e.target===e.currentTarget)dismiss();}} onClose={()=>{delete dialog.current.dataset.closing;trigger.current?.focus({preventScroll:true});}}>
      <div className="cx-modal-inner"><div className="cx-faq-head"><div><p className="cx-eyebrow"><i/> CANVAS / FAQ</p><h2 id={id+'-drawer'}>Before we build.</h2></div><button ref={close} type="button" className="cx-modal-close" aria-label="Close frequently asked questions" onClick={dismiss}>×</button></div>
        <div className="cx-faq-answers">{answers.map(([question,answer],index)=><details key={question} name={id} style={{'--card-tab':index}}><summary><b aria-hidden="true">0{index+1}</b>{question}<i aria-hidden="true">+</i></summary><p>{answer}</p></details>)}</div>
        <a href="#/how" className="ch-text-link" onClick={()=>dialog.current.close()}>See the full process <span aria-hidden="true">↗</span></a>
      </div>
    </dialog>
  </section>;
}
