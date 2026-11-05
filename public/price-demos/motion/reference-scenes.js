/**
 * Four different entry scores. The same native scroll director owns their
 * lifecycle; every scene keeps a useful first frame before its motion loads.
 *
 * HeroScrub, perspective-tunnel, liquid-sculpture and panoramic-spread are
 * compositional references. These are original brand-specific implementations.
 */
import {clamp, segment, smooth} from './scroll-director.js';

const version = new URL(import.meta.url).search;
const image = name => './assets/' + name + version;
const fragment = value => { const t=document.createElement('template');t.innerHTML=value;return t.content; };
const replace = (node,value) => node?.replaceWith(fragment(value));
const useStillFrame=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData;

function veloce() {
  return `<section class="reference-scrub motion-opening" data-reference-scrub data-pin aria-labelledby="reference-veloce-title">
    <div class="reference-scrub-stage" data-pin-stage>
      <div class="reference-overline"><span>VELOCE / ELECTRIC GRAND TOURING</span><span>AN ORIGINAL DESIGN STUDY</span></div>
      <h1 class="reference-scrub-title" id="reference-veloce-title"><span>VELOCE</span><span>VX—01</span></h1>
      <div class="reference-car-frame">
        <div class="reference-car-host" data-reference-car data-car="scrub" data-paint="#1b324c">
          <div class="reference-car-posters">
            <img src="${image('launch-studio.webp')}" alt="Veloce VX–01 electric grand touring concept" fetchpriority="high" class="reference-car-poster">
            <img src="${image('precision-macro.webp')}" alt="" loading="lazy" fetchpriority="low" class="reference-car-poster">
            <img src="${image('cabin.webp')}" alt="" loading="lazy" fetchpriority="low" class="reference-car-poster">
          </div>
          <span class="model-status" role="status">Preparing the live vehicle study…</span>
        </div>
        <span class="reference-frame-cross reference-frame-cross-a" aria-hidden="true">+</span><span class="reference-frame-cross reference-frame-cross-b" aria-hidden="true">+</span>
      </div>
      <div class="reference-scrub-captions" aria-live="off">
        <article><small>01 / PROPORTION</small><h2>A new<br>perspective.</h2><p>Follow the silhouette as the camera moves around the complete concept.</p></article>
        <article><small>02 / THE LIGHT SIGNATURE</small><h2>Drawn<br>to respond.</h2><p>A considered profile. A planted stance. An electric character.</p></article>
        <article><small>03 / YOUR EXPRESSION</small><h2>Now make<br>your move.</h2><p>Take the concept into the live design studio and shape its finish.</p></article>
      </div>
      <div class="reference-scrub-bottom"><span><i aria-hidden="true">↓</i> SCROLL TO DIRECT THE CAMERA</span><a href="./configure.html">Enter the design studio <span>↗</span></a><b>VX—01 / CONCEPT</b></div>
      <div class="reference-scrub-progress" aria-hidden="true"><i></i></div>
    </div>
  </section>`;
}

function auralis() {
  const photos=[
    ['photo-1600607687920-4e2a09cf159d.webp','A sheltered courtyard open to the sky'],
    ['photo-1611892440504-42a792e24d32.webp','A thoughtfully appointed retreat room'],
    ['photo-1571896349842-33c89424de2d.webp','A calm retreat beside the water'],
    ['photo-1600210492493-0946911123ea.webp','A warm room with space to slow down'],
    ['auralis-forest-arrival-v3.webp','The forest arrival at the Auralis concept retreat']
  ];
  return `<section class="reference-tunnel auralis-arrival" data-reference-tunnel data-pin aria-labelledby="reference-auralis-title">
    <div class="reference-tunnel-stage" data-pin-stage>
      <div class="reference-tunnel-backdrop"><img src="${image(photos[4][0])}" alt="" fetchpriority="high"></div>
      <div class="reference-overline"><span>AURALIS / ANOTHER PACE OF LIFE</span><span>ARRIVAL / 01</span></div>
      <div class="reference-tunnel-world" aria-hidden="true">${photos.map(([src,alt],i)=>`<figure class="reference-tunnel-frame" data-tunnel-frame="${i}"><img src="${image(src)}" alt="" decoding="async" ${i===4?'fetchpriority="high"':'loading="eager" fetchpriority="low"'}><figcaption>0${i+1} / ${['OPEN SKY','QUIET ROOM','STILL WATER','WARM LIGHT','A WAY BACK'][i]}</figcaption></figure>`).join('')}</div>
      <div class="reference-tunnel-copy"><span>LEAVE THE EVERYDAY AT THE EDGE.</span><h1 id="reference-auralis-title">A quieter<br><em>dimension.</em></h1><p>Somewhere between the forest and the water.<br>A little closer to yourself.</p></div>
      <div class="reference-tunnel-footer"><span>FOLLOW THE LIGHT <i aria-hidden="true">↓</i></span><a href="#/stays">Find your hideaway <span>↗</span></a><span>YOUR PACE. YOUR OWN SPACE.</span></div>
    </div>
  </section>`;
}

function ora() {
  return `<section class="reference-liquid" data-reference-liquid data-pin aria-labelledby="reference-ora-title">
    <div class="reference-liquid-stage" data-pin-stage>
      <div class="reference-overline"><span>ORA ATELIER / A STUDY IN FORM</span><span>COLLECTION 01</span></div>
      <div class="reference-liquid-number" aria-hidden="true">01—60</div>
      <div class="reference-liquid-sculpture" data-liquid-sculpture aria-hidden="true"><img src="${image('campaign-macro-v3.webp')}" alt=""><span class="model-status"></span></div>
      <div class="reference-liquid-copy"><span>INDEPENDENT TIMEPIECES.</span><h1 id="reference-ora-title">Time<br>takes <em>shape.</em></h1><p>Light in motion. Form in balance.<br>A measure of your own character.</p></div>
      <div class="reference-liquid-caption"><span>01 / EXPRESSION</span><strong>From the fluid<br>to the considered.</strong></div>
      <div class="reference-liquid-footer"><span>SCROLL TO RESOLVE THE FORM <i aria-hidden="true">↓</i></span><a href="#/timepieces">Discover the timepieces <span>↗</span></a><span>FORM / SURFACE / PURPOSE</span></div>
    </div>
  </section>`;
}

function aether() {
  const views=[
    ['aether-facade.webp','THE ARCHITECTURE','./architecture.html'],
    ['aether-dawn.webp','THE WATERFRONT','./residences.html'],
    ['aether-interior.webp','YOUR EVERYDAY','./horizon.html']
  ];
  return `<section class="reference-panorama" data-reference-panorama data-pin aria-labelledby="reference-aether-title">
    <div class="reference-panorama-stage" data-pin-stage>
      <div class="reference-overline"><span>AETHER / WATERFRONT RESIDENCES</span><span>PLACE. FORM. LIFE.</span></div>
      <div class="reference-panorama-head"><small>THREE PERSPECTIVES. ONE PLACE TO BELONG.</small><h1 id="reference-aether-title">A different<br><em>current.</em></h1></div>
      <div class="reference-panorama-planes">${views.map(([src,title,href],i)=>`<a class="reference-panorama-plane" href="${href}" data-panorama-plane="${i}"><figure><img src="${image(src)}" alt="${['Curved stone edges of the AETHER architecture','AETHER residences beside the water at dawn','An open AETHER interior facing the horizon'][i]}" ${i===1?'fetchpriority="high"':'loading="eager" fetchpriority="low"'}></figure><span>0${i+1} / ${title}<b>↗</b></span></a>`).join('')}</div>
      <div class="reference-panorama-coordinates" aria-hidden="true"><span>NATURE / CONNECTION</span><i></i><span>SPACE / YOUR OWN</span></div>
      <div class="reference-panorama-footer"><p>Architecture. Water.<br>Room for what matters.</p><a href="./explore.html">Explore in three dimensions <span>↗</span></a><span>SCROLL TO OPEN THE OUTLOOK ↓</span></div>
    </div>
  </section>`;
}

export function composeReferenceScenes(root,id) {
  if(id===6)replace(root.querySelector('.auralis-arrival'),auralis());
  if(id===7)replace(root.querySelector('.motion-opening'),veloce());
  if(id===8)replace(root.querySelector('.ora-arrival'),ora());
  if(id===9)replace(root.querySelector('.ae-arrival'),aether());
  root.dataset.referenceEdition='spatial-studies-2026-11';
}

function mountCar(section,engine){
  const host=section.querySelector('[data-reference-car]'),frame=section.querySelector('.reference-car-frame');
  const titles=[...section.querySelectorAll('.reference-scrub-title span')],notes=[...section.querySelectorAll('.reference-scrub-captions article')];
  let api,progress=0,dead=false;
  engine.onDispose(()=>{dead=true;api?.dispose?.();});
  engine.add(section,(p,reduced)=>{
    progress=reduced?.12:p;
    const entry=smooth(segment(progress,0,.23)),exit=smooth(segment(progress,.86,1)),open=entry*(1-exit*.91);
    const cardScale=reduced?1:.66+open*.34;
    frame.style.transform=`translate3d(0,${(1-open)*8}vh,0) scale(${cardScale})`;
    frame.style.borderRadius=`${(1-open)*28}px`;
    frame.style.setProperty('--reference-frame-open',open);
    titles.forEach((title,i)=>{title.style.transform=`translate3d(${(i?-1:1)*open*108}%,0,0)`;title.style.opacity=String(Math.max(1-smooth(segment(progress,.16,.28)),smooth(segment(progress,.93,1))));});
    notes.forEach((note,i)=>{
      const start=[.23,.45,.68][i],end=[.45,.68,.92][i];
      const appear=smooth(segment(progress,start,start+.045)),leave=smooth(segment(progress,end-.04,end));
      const visible=reduced?false:progress>=start&&progress<end;
      note.style.opacity=visible?String(appear*(1-leave)):'0';
      note.style.transform=`translate3d(0,${(1-appear)*25-leave*20}px,0)`;
      note.setAttribute('aria-hidden',String(!visible));note.inert=!visible;
    });
    section.style.setProperty('--reference-progress',progress);
    host.dataset.poster=String(reduced?0:progress>=.68?2:progress>=.45?1:0);
    api?.progress?.(smooth(segment(progress,.04,.98)));
  },{pin:true});
  const begin=async()=>{try{const mod=await import('../7/car-scene.js');if(dead)return;api=await mod.mountCar(host,{scrollDriven:true,fitToViewport:true,signal:engine.signal});if(dead)api?.dispose?.();else api?.progress?.(progress);}catch{host.classList.add('reference-fallback');host.querySelector('.model-status').textContent='Explore the complete concept below.';}};
  if(!useStillFrame())begin();
  else host.querySelector('.model-status')?.remove();
}

function mountTunnel(section,engine){
  const frames=[...section.querySelectorAll('[data-tunnel-frame]')],copy=section.querySelector('.reference-tunnel-copy');
  const poses=[[-1.8,-.45,-27], [1.8,.42,24],[-.95,.34,15],[.95,-.34,-18],[0,0,0]];
  engine.add(section,(p,reduced)=>{
    const q=reduced?0:p,forward=smooth(segment(q,.04,.88));
    section.style.setProperty('--reference-progress',q);
    frames.forEach((frame,i)=>{
      const [x,y,turn]=poses[i],depth=(4-i)*-360;
      if(innerWidth<700){
        // Flatten the projection on small viewports: near-plane intersections
        // otherwise produce unstable image tiles on mobile CSS compositors.
        const side=i===4?0:Math.sign(x),travel=forward*innerWidth*.72*side;
        frame.style.transform=`translate3d(${x*innerWidth*.42+travel}px,${y*innerHeight*.64-forward*innerHeight*.14}px,0) rotateY(${turn*(1-forward)*.45}deg) rotateZ(${turn*.12*(1-forward)}deg) scale(${i===4?1+forward*.4:.65})`;
        frame.style.zIndex=String(i===4?1:i+2);
        frame.style.opacity=String(i===4?1:1-smooth(segment(q,.36,.78)));
        return;
      }
      const z=depth+forward*(i===4?820:1900);
      const opening=smooth(segment(q,.04,.66));
      const width=innerWidth<700?innerWidth*.75:innerWidth*.45;
      const spread=i===4?0:1+opening*.7;
      frame.style.transform=`translate3d(${x*width*spread}px,${y*innerHeight*spread}px,${z}px) rotateY(${turn*(1-forward*.6)}deg) rotateZ(${turn*.13*(1-forward)}deg)`;
      frame.style.opacity=String(i===4?1:1-smooth(segment(q,.64+i*.025,.89+i*.025)));
    });
    copy.style.transform=`translate3d(0,${forward*-38}px,${forward*110}px)`;
    copy.style.opacity=String(1-smooth(segment(q,.7,.91)));
  },{pin:true});
}

function mountLiquid(section,engine){
  let api,dead=false,progress=0;
  const host=section.querySelector('[data-liquid-sculpture]'),copy=section.querySelector('.reference-liquid-copy');
  engine.add(section,(p,reduced)=>{
    progress=reduced?.35:p;const q=smooth(segment(progress,.02,.92));
    section.style.setProperty('--reference-progress',q);
    copy.style.transform=`translate3d(${q*-8}vw,${q*-7}vh,0)`;
    const caption=section.querySelector('.reference-liquid-caption');
    caption.style.transform=`translate3d(${(1-q)*5}vw,${(1-q)*20}px,0)`;
    caption.style.opacity=String(.8+q*.2);
    api?.progress?.(q);
  },{pin:true});
  const start=async()=>{try{const mod=await import('./liquid-timepiece.js');if(dead)return;api=mod.mountLiquidTimepiece(host,{signal:engine.signal});api?.progress?.(progress);}catch{host.classList.add('reference-fallback');}};
  const warm=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){warm.disconnect();start();}},{rootMargin:'350px'});
  if(!useStillFrame())warm.observe(section);
  engine.onDispose(()=>{dead=true;warm.disconnect();api?.dispose?.();});
}

function mountPanorama(section,engine){
  const planes=[...section.querySelectorAll('[data-panorama-plane]')],head=section.querySelector('.reference-panorama-head');
  engine.add(section,(p,reduced)=>{
    const q=reduced?.34:p,spread=smooth(segment(q,0,.52)),fly=smooth(segment(q,.56,.96));
    section.style.setProperty('--reference-progress',q);
    planes.forEach((plane,i)=>{
      const side=i-1;
      const x=side*(innerWidth<700?21:28)*spread+(innerWidth<700?0:13)*(1-spread);
      const y=(i===1?0:4)*(1-spread)-fly*(i===1?0:10);
      const rotate=side*(1-spread)*-24;
      const scale=(i===1?1:.85)+spread*(i===1?0:.15)+fly*(i===1?.32:-.12);
      plane.style.transform=`translate3d(${x}vw,${y}vh,${(1-spread)*(i-1)*-120}px) rotateY(${rotate}deg) rotateZ(${side*(1-spread)*4}deg) scale(${scale})`;
      plane.style.opacity=String(i===1?1:1-fly*.7);
    });
    head.style.transform=`translate3d(${-fly*1.5}vw,${-spread*2}vh,0) scale(${1-spread*.25})`;
  },{pin:true});
}

function mountInnerPage(root,engine,id){
  // Each house keeps its own visual language. These add depth to actual content
  // rather than inserting another repeated promotional hero before every form.
  const selectors=id===7?'.editorial-intro,.feature-split,.page-hero,.design-feature':id===8?'.page-head,.product-focus,.material-lab,.atelier-hero':'.v3-collection-hero,.feature-image,.residence-hero,.gallery-item';
  [...root.querySelectorAll(selectors)].slice(0,10).forEach((node,i)=>{
    node.classList.add('reference-inner-depth');
    const subject=node.querySelector('figure,img')||node.querySelector('h1,h2');
    if(!subject)return;
    engine.add(node,(p,reduced)=>{
      const q=reduced?.5:smooth(segment(p,0,.86));
      const angle=reduced?0:(q-.5)*(id===7?6:id===8?2.6:4)*(i%2?1:-1);
      subject.style.setProperty('--reference-depth-turn',`${angle}deg`);
      subject.style.setProperty('--reference-depth-lift',`${reduced?0:(q-.5)*(id===8?10:24)}px`);
      subject.classList.add('reference-depth-subject');
    },{start:1,end:.1});
  });
}

export function mountReferenceScenes(root,engine,{home,id}){
  if(!home){if(id>=7)mountInnerPage(root,engine,id);return;}
  const section=root.querySelector('[data-reference-scrub],[data-reference-tunnel],[data-reference-liquid],[data-reference-panorama]');
  if(!section)return;
  if(id===6)mountTunnel(section,engine);
  if(id===7)mountCar(section,engine);
  if(id===8)mountLiquid(section,engine);
  if(id===9)mountPanorama(section,engine);
  const fine=matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
  let frame=0,last;
  const paint=()=>{frame=0;if(!last)return;const r=section.getBoundingClientRect();section.style.setProperty('--reference-pointer-x',((last.x-r.left)/r.width-.5).toFixed(3));section.style.setProperty('--reference-pointer-y',((last.y-r.top)/Math.min(r.height,innerHeight)-.5).toFixed(3));};
  section.addEventListener('pointermove',e=>{if(!fine.matches)return;last={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(paint);},{passive:true,signal:engine.signal});
  section.addEventListener('pointerleave',()=>{last=null;section.style.setProperty('--reference-pointer-x',0);section.style.setProperty('--reference-pointer-y',0);},{signal:engine.signal});
  engine.onDispose(()=>cancelAnimationFrame(frame));
}
