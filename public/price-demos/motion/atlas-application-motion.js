/** Aero Atlas's application pages: routes, travel folios and editorial prints.
 * Each dynamic widget binds to its stable owner rather than discarded rows. */
import {clamp,segment,smooth} from './scroll-director.js';
const compass=`<svg viewBox="-60 -60 120 120" aria-hidden="true"><circle r="51"/><circle r="44"/><path d="M0-58V58M-58 0H58"/><g class="atl-compass-needle"><path d="M0-39 9 0 0 39-9 0Z"/><path d="M0-39V39"/></g></svg>`;
const flightArc=`<svg class="atl-flight-instrument" viewBox="0 0 300 72" aria-hidden="true"><path class="atl-flight-ghost" d="M10 53Q150-21 290 53"/><path class="atl-flight-path" pathLength="1" d="M10 53Q150-21 290 53"/><circle cx="10" cy="53" r="3"/><circle cx="290" cy="53" r="3"/><path class="atl-flight-aircraft" d="M-8-4 11 0-8 4-4 0Z"/></svg>`;
const paper=(parent,className,source,inserted)=>{if(!parent)return null;const node=document.createElement('span');node.className=className;node.setAttribute('aria-hidden','true');node.innerHTML=source;parent.append(node);inserted.push(node);return node;};
export function mountAtlasApplication(root,engine){
  const route=location.hash.replace(/^#\/?/,'').split('/')[0],inserted=[];
  const wide=matchMedia('(min-width:761px) and (prefers-reduced-motion:no-preference)');
  const bind=(el,fn,options)=>el&&engine.add(el,fn,options);
  const results=root.querySelector('#flight-rows');
  if(results){
    let rows=[];
    const rebuild=()=>{rows=[...results.querySelectorAll('.flight-row')].map((row,i)=>{const line=row.querySelector('.flight-line');if(!line)return null;if(!line.querySelector('.atl-flight-instrument'))line.insertAdjacentHTML('beforeend',flightArc);line.classList.add('atl-route-instrument');return{row,line,index:i,svg:line.querySelector('svg'),plane:line.querySelector('.atl-flight-aircraft')};}).filter(Boolean);engine.refresh();};
    rebuild();const observer=new MutationObserver(rebuild);observer.observe(results,{childList:true});engine.onDispose(()=>observer.disconnect());
    bind(results,(p,reduced)=>rows.forEach(({line,plane,index})=>{const q=reduced?1:segment(p,index*.07,.68+index*.07),t=smooth(q);line.style.setProperty('--flight-course',t);plane.setAttribute('transform',`translate(${10+280*t} ${53-148*t*(1-t)}) rotate(${Math.atan2(-148+296*t,280)*180/Math.PI})`);}));
  }
  if(route==='fare'){
    const header=root.querySelector('.fare-flight');header?.classList.add('atl-boarding-header');paper(header,'atl-ticket-compass',compass,inserted);
    root.querySelectorAll('.fare-option').forEach((fare,i)=>{fare.classList.add('atl-fare-ticket');const tokens=paper(fare,'atl-fare-tokens',`<svg viewBox="0 0 120 100"><rect x="18" y="28" width="56" height="57" rx="10"/><path d="M34 28V16H58V28M13 48H79M34 40V75M60 40V75"/>${i?'<path d="M83 33V66H109M83 66V84M109 66V84"/>':''}${i===2?'<circle cx="98" cy="20" r="12"/><path d="M98 12V20L104 24"/>':''}</svg>`,inserted);bind(fare,(p,reduced)=>{const q=reduced?.5:smooth(p);tokens.style.rotate=`${(q-.5)*[8,-9,6][i]}deg`;tokens.style.translate=`0 ${(q-.5)*-16}px`;fare.style.setProperty('--ticket-ink',.15+q*.6);});});
  }
  const summary=root.querySelector('.journey-summary');
  if(summary){
    summary.classList.add('atl-journey-folio');const decorate=()=>{if(!summary.querySelector('.atl-folio-seal'))paper(summary,'atl-folio-seal',`<b>YOUR ATLAS</b><i>↗</i><small>ROOM TO WANDER</small>`,inserted);engine.refresh();};decorate();
    const observer=new MutationObserver(decorate);observer.observe(summary,{childList:true});engine.onDispose(()=>observer.disconnect());
    bind(summary,(p,reduced)=>{const q=reduced?.5:p;summary.style.setProperty('--folio-turn',`${(q-.5)*14}deg`);const photo=summary.querySelector('.summary-photo img');if(photo)photo.style.translate=`${wide.matches?(q-.5)*12:0}px 0`;});
  }
  root.querySelectorAll('.day-timeline').forEach(timeline=>{
    timeline.classList.add('atl-day-folio');const plot=paper(timeline,'atl-day-course','<svg viewBox="0 0 32 500" preserveAspectRatio="none"><path d="M16 0C-2 120 34 190 16 280S2 410 16 500" pathLength="1"/><circle cx="16" cy="0" r="3"/></svg>',inserted),marker=plot.querySelector('circle');
    bind(timeline,(p,reduced)=>{const q=reduced?1:p;timeline.style.setProperty('--day-course',q);marker.setAttribute('cy',String(q*500));marker.setAttribute('cx',String(16+Math.sin(q*Math.PI*3)*5));});
  });
  if(route==='account'){
    const welcome=root.querySelector('.account-visual');if(welcome){welcome.classList.add('atl-passport-window');paper(welcome,'atl-passport-compass',compass,inserted);bind(welcome,(p,reduced)=>{welcome.style.setProperty('--passport-open',reduced?1:smooth(p));});}
    root.querySelectorAll('.saved-trip>div:first-child').forEach((photo,i)=>{photo.classList.add('atl-archive-print');bind(photo,(p,reduced)=>{const q=reduced?.5:p;photo.style.rotate=`${wide.matches?(q-.5)*(i%2?-5:5):0}deg`;});});
    const empty=root.querySelector('.empty-account');if(empty){const mark=paper(empty,'atl-empty-compass',compass,inserted);bind(empty,(p,reduced)=>mark.style.rotate=`${reduced?0:p*60}deg`);}
  }
  if(route==='stays')root.querySelectorAll('.stay-photo').forEach((frame,i)=>{
    frame.classList.add('atl-stay-window');const photo=frame.querySelector('img');paper(frame,'atl-stay-coordinate',`<b>0${i+1}</b><span>A DIFFERENT KIND OF STAY</span>`,inserted);
    bind(frame,(p,reduced)=>{const q=reduced?.5:p;frame.style.setProperty('--stay-window',q);if(photo)photo.style.translate=`${wide.matches?(q-.5)*(i%2?-16:16):0}px ${wide.matches?(q-.5)*(i%2?25:-25):0}px`;});
  });
  if(route==='journal'||route==='story'){
    root.querySelectorAll('.journal-cover>div,.essay-hero').forEach(frame=>{frame.classList.add('atl-editorial-print');bind(frame,(p,reduced)=>frame.style.setProperty('--print-cut',reduced?0:Math.sin(p*Math.PI)*2));});
    root.querySelectorAll('.essay-pair>img').forEach((photo,i)=>bind(photo,(p,reduced)=>{const q=reduced?.5:p;photo.style.translate=`${wide.matches?(q-.5)*(i?25:-25):0}px ${wide.matches?(q-.5)*(i?-70:55):0}px`;photo.style.rotate=`${wide.matches?(q-.5)*(i?-5:5):0}deg`;}));
    root.querySelectorAll('.journal-notes>article,.essay-body>blockquote').forEach((note,i)=>{note.classList.add('atl-travel-leaf');const stamp=paper(note,'atl-field-compass',compass,inserted);bind(note,(p,reduced)=>{const q=reduced?.5:p;stamp.style.rotate=`${(q-.5)*(i%2?-65:65)}deg`;note.style.setProperty('--travel-leaf',smooth(p));});});
  }
  engine.onDispose(()=>inserted.forEach(el=>el.remove()));
}
