/** Veloce: instruments, split bodywork and route geometry. Native scroll remains
 * the timeline; no hidden entrance state, autoplay, field movement or idle loop. */
import {clamp, segment, smooth} from './scroll-director.js';

const release = new URL(import.meta.url).searchParams.get('v');
const asset = name => `./assets/${name}${release ? `?v=${release}` : ''}`;
const append = (after, source) => { if (after) after.insertAdjacentHTML('afterend', source); };
const number = n => Number(n).toFixed(4);
const query = (root, selector) => [...root.querySelectorAll(selector)];
const route = () => document.body.dataset.page || (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '');
// A full instrument composition needs its copy, target strip and the bounded
// 110px navigation to fit together. Shorter windows use the same native scroll
// score in normal document flow, rather than clipping lower links in a pin.
const compactScene = () => innerWidth < 760 || innerHeight <= 800;

function shutters() {
  return `<section class="vx-shutter-story" data-vx-shutters aria-label="Two sides of the Veloce design"><div class="vx-shutter-stage" data-pin-stage><div class="vx-section-code"><span>01 / THE BODY OF AN IDEA</span><span>OPEN THE PERSPECTIVE ↓</span></div><div class="vx-shutter-title"><small>FORM + RESPONSE</small><h2>ONE INSTINCT.<br><em>TWO EXPRESSIONS.</em></h2><p>Proportion sets the tone. Precision carries it through.</p></div><div class="vx-body-panels"><a class="vx-body-panel vx-body-left" href="./design.html"><img src="${asset('launch-studio.webp')}" alt="Veloce concept proportions in a light studio" loading="lazy"><div><small>01 / PROPORTION</small><h3>THE COMPLETE<br>GESTURE.</h3><span>Discover the design ↗</span></div></a><a class="vx-body-panel vx-body-right" href="./engineering.html"><img src="${asset('precision-macro.webp')}" alt="Veloce concept wheel and light detailing" loading="lazy"><div><small>02 / PRECISION</small><h3>EVERY<br>DECISION.</h3><span>Inside the engineering ↗</span></div></a></div><div class="vx-body-centre"><a href="./interior.html">A world within <span>↗</span></a><span>THREE PARTS OF ONE CONCEPT</span></div><div class="vx-shutter-scale" aria-hidden="true"><i></i><span>FORM / RESPONSE / ATMOSPHERE</span><i></i></div></div></section>`;
}

function telemetry() {
  return `<section class="vx-telemetry-story" data-vx-telemetry aria-label="Veloce concept performance targets"><div class="vx-telemetry-stage" data-pin-stage><div class="vx-section-code"><span>02 / THE SIGNAL BENEATH THE SURFACE</span><span>ILLUSTRATIVE DESIGN TARGETS</span></div><div class="vx-instrument-copy"><small>VX–01 / GRAND TOURING</small><h2>THE RESPONSE.<br><em>RESOLVED.</em></h2><p>Follow the signal from architecture to intention. An electric concept built around balance.</p><a href="./engineering.html">Read the engineering study <span>↗</span></a></div><div class="vx-instrument" aria-hidden="true"><svg viewBox="0 0 600 420"><defs><linearGradient id="vx-instrument-gradient" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#6383ff"/><stop offset="1" stop-color="#c9f3ff"/></linearGradient></defs><path class="vx-dial-track" d="M94 332A238 238 0 1 1 506 332" pathLength="1"/><path class="vx-dial-live" d="M94 332A238 238 0 1 1 506 332" pathLength="1"/><g class="vx-dial-ticks">${Array.from({length:41}, (_,i) => `<path d="M300 3v${i%5===0?20:10}" transform="rotate(${-120+i*6} 300 240)"/>`).join('')}</g><g class="vx-needle"><path d="m300 240-6-166 12 0z"/><circle cx="300" cy="240" r="13"/></g><path class="vx-trace-base" d="M54 375h52l20-23 21 23h50l19-79 28 95 24-58 15 42h85l20-33 27 33h130"/><path class="vx-signal-trace" d="M54 375h52l20-23 21 23h50l19-79 28 95 24-58 15 42h85l20-33 27 33h130" pathLength="1"/></svg><div class="vx-signal-readout"><b data-vx-signal>00</b><span>SCROLL SIGNAL / 100</span></div><span class="vx-dial-min">0</span><span class="vx-dial-max">100</span></div><div class="vx-target-grid"><div data-vx-target><small>CONCEPT RANGE</small><strong>640<span>km</span></strong><i></i></div><div data-vx-target><small>IMAGINED 0–100 KM/H</small><strong>3.4<span>sec</span></strong><i></i></div><div data-vx-target><small>DRIVE ARCHITECTURE</small><strong>DUAL<span>motor</span></strong><i></i></div></div><p class="vx-target-note">Fictional concept targets. No production vehicle or certified performance is offered.</p></div></section>`;
}

function circuit() {
  return `<section class="vx-circuit-story" data-vx-circuit aria-label="Explore your Veloce journey"><div class="vx-circuit-stage" data-pin-stage><div class="vx-section-code"><span>05 / YOUR OWN TRAJECTORY</span><span>NO TWO JOURNEYS ALIKE</span></div><svg class="vx-circuit-map" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="vx-road-base" d="M-20 500C170 500 140 280 340 280S470 80 650 80 800 400 960 400 1080 220 1230 220"/><path class="vx-road-live" pathLength="1" d="M-20 500C170 500 140 280 340 280S470 80 650 80 800 400 960 400 1080 220 1230 220"/><path class="vx-road-dashes" d="M-20 500C170 500 140 280 340 280S470 80 650 80 800 400 960 400 1080 220 1230 220"/><circle class="vx-road-dot vx-road-dot-1" cx="340" cy="280" r="11"/><circle class="vx-road-dot vx-road-dot-2" cx="650" cy="80" r="11"/><circle class="vx-road-dot vx-road-dot-3" cx="960" cy="400" r="11"/></svg><div class="vx-circuit-head"><small>A DIFFERENT KIND OF DRIVE</small><h2>FIND YOUR<br><em>OWN LINE.</em></h2></div><nav class="vx-circuit-stops" aria-label="Your next Veloce chapter"><a href="./models.html"><b>01</b><span>CHOOSE YOUR<br>CHARACTER.</span><i>Explore the concepts ↗</i></a><a href="./configure.html"><b>02</b><span>MAKE YOUR<br>EXPRESSION.</span><i>Enter the 3D studio ↗</i></a><a href="./drive.html"><b>03</b><span>CHANGE YOUR<br>PERSPECTIVE.</span><i>Plan a demo visit ↗</i></a></nav></div></section>`;
}

/** Called after shared composition, before the shared engine discovers effects. */
export function composeHome(root) {
  root.dataset.vxMotion = 'true';
  root.dataset.pointerMode = 'instrument';
  query(root,'.motion-word-track,.motion-stack-section,.motion-horizontal,.motion-kinetic').forEach(el => el.remove());
  if (root.querySelector('[data-vx-telemetry]')) return;
  // The actual 3D car is retained. The collection comes immediately afterwards;
  // bodywork opens later, instruments follow, and the road closes the story.
  const collection = root.querySelector('.collection-section');
  append(collection, shutters() + telemetry());
  const editorial = root.querySelector('.editorial-grid')?.closest('section');
  append(editorial || root.lastElementChild, circuit());
}

function bindProperty(engine, element, name, {pin=false,start=.9,end=.16,range=[0,1]}={}) {
  engine.add(element, (p,reduced) => element.style.setProperty(name,number(reduced ? 1 : smooth(segment(p,...range)))), {pin,start,end});
}

function bindHomeScene(engine,element,paint) {
  // CSS normal-flow modes need a viewport-entry timeline, not the one-pixel
  // difference between a normal-flow section and its equally tall stage.
  const flow=matchMedia('(max-width:759px), (max-height:800px), (prefers-reduced-motion:reduce)');
  const effect=engine.add(element,paint,{pin:!flow.matches,start:.9,end:.12});
  const sync=()=>{if(effect)effect.pin=!flow.matches;engine.refresh();};
  flow.addEventListener('change',sync,{signal:engine.signal});
}

function addTechnicalFrame(element) {
  if (!element) return;
  element.classList.add('vx-technical-frame');
  if (!element.querySelector(':scope > .vx-frame-corners')) {
    const frame=document.createElement('span'); frame.className='vx-frame-corners'; frame.setAttribute('aria-hidden','true');
    frame.innerHTML='<i></i><i></i><i></i><i></i><b></b>'; element.append(frame);
  }
}

function bindInspection(root,engine) {
  const fine=matchMedia('(hover:hover) and (pointer:fine)'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const targets=query(root,'.design-feature,.detail-band,.story-image,.login-media,.product-hero,.vx-body-panel,.interior-arrival,.model-tile');
  let frame=0,active=null,point=null;
  const hide=()=>{if(active)active.classList.remove('vx-inspecting');active=null;point=null;cancelAnimationFrame(frame);frame=0;};
  const paint=()=>{frame=0;if(!active||!point||!fine.matches||reduced.matches||document.hidden)return;const r=active.getBoundingClientRect(),x=clamp((point.x-r.left)/r.width),y=clamp((point.y-r.top)/r.height);active.style.setProperty('--vx-inspect-x',`${number(x*100)}%`);active.style.setProperty('--vx-inspect-y',`${number(y*100)}%`);const label=active.querySelector(':scope > .vx-inspection-reticle > span');if(label)label.textContent=`X ${String(Math.round(x*100)).padStart(2,'0')} / Y ${String(Math.round(y*100)).padStart(2,'0')}`;};
  targets.forEach(el=>{
    el.classList.add('vx-inspection-surface');
    if(!el.querySelector(':scope > .vx-inspection-reticle')){const reticle=document.createElement('span');reticle.className='vx-inspection-reticle';reticle.setAttribute('aria-hidden','true');reticle.innerHTML='<i></i><b>+</b><span>DESIGN STUDY</span>';el.append(reticle);}
    el.addEventListener('pointermove',event=>{if(!fine.matches||reduced.matches||event.pointerType==='touch')return;if(active!==el){hide();active=el;el.classList.add('vx-inspecting');}point={x:event.clientX,y:event.clientY};if(!frame)frame=requestAnimationFrame(paint);},{passive:true,signal:engine.signal});
    el.addEventListener('pointerleave',hide,{signal:engine.signal});
  });
  document.addEventListener('visibilitychange',hide,{signal:engine.signal});
  addEventListener('scroll',hide,{passive:true,signal:engine.signal});
  reduced.addEventListener('change',hide,{signal:engine.signal});
  fine.addEventListener('change',hide,{signal:engine.signal});
  engine.onDispose(hide);
}

function mountHome(root,engine) {
  const opening=root.querySelector('.motion-opening');
  if(opening){opening.classList.add('vx-ignition');engine.add(opening,(p,reduced)=>opening.style.setProperty('--vx-ignition',number(reduced?0:p)),{pin:true});}
  const shutters=root.querySelector('[data-vx-shutters]');
  if(shutters){
    bindHomeScene(engine,shutters,(p,reduced)=>{const q=reduced||compactScene()?0:smooth(segment(p,.08,.84));shutters.style.setProperty('--vx-shutter',number(q));});
    // Native focus is always visible: focus on a departing panel returns to its
    // first timeline position, and the middle link takes the open position.
    shutters.addEventListener('focusin',event=>{if(compactScene()||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const stage=shutters.querySelector('[data-pin-stage]'),panel=event.target.closest('.vx-body-panel');const q=panel?0:.92;scrollTo({top:scrollY+shutters.getBoundingClientRect().top-(parseFloat(getComputedStyle(stage).top)||0)+q*(shutters.offsetHeight-stage.offsetHeight),behavior:'auto'});},{signal:engine.signal});
  }
  const instrument=root.querySelector('[data-vx-telemetry]');
  if(instrument){const readout=instrument.querySelector('[data-vx-signal]'),targets=query(instrument,'[data-vx-target]');let last=-1;
    bindHomeScene(engine,instrument,(p,reduced)=>{const q=reduced?1:smooth(segment(p,.04,.91));instrument.style.setProperty('--vx-signal',number(q));const n=Math.round(q*100);if(n!==last){readout.textContent=String(n).padStart(2,'0');last=n;}targets.forEach((el,i)=>el.style.setProperty('--vx-target',number(reduced?1:segment(q,i*.23,.35+i*.23))));});
  }
  const cabin=root.querySelector('.cabin-scene');
  if(cabin){cabin.classList.add('vx-cabin-aperture');bindProperty(engine,cabin,'--vx-aperture',{start:.96,end:.12});}
  const circuit=root.querySelector('[data-vx-circuit]');
  if(circuit){const stops=query(circuit,'.vx-circuit-stops>a');bindHomeScene(engine,circuit,(p,reduced)=>{const q=reduced?1:smooth(segment(p,.03,.92));circuit.style.setProperty('--vx-route',number(q));stops.forEach((el,i)=>el.style.setProperty('--vx-stop',number(reduced?1:segment(q,i*.27,.18+i*.27))));});}
}

function mountSpecs(root,engine) {
  query(root,'.specs').forEach(specs=>{
    specs.classList.add('vx-spec-channel');
    const children=[...specs.children];
    engine.add(specs,(p,reduced)=>children.forEach((el,i)=>el.style.setProperty('--vx-data',number(reduced?1:segment(p,i*.09,.45+i*.09)))),{start:.92,end:.12});
  });
}

function mountFeatures(root,engine,mode) {
  query(root,'.feature-list').forEach(list=>{
    list.classList.add('vx-signal-list');
    const rows=query(list,'.feature-row');
    rows.forEach((row,i)=>{
      row.classList.add('vx-signal-row'); row.style.setProperty('--vx-row',i);
      row.dataset.pending='false';
      engine.add(row,(p,reduced)=>row.style.setProperty('--vx-row-light',number(reduced?1:smooth(segment(p,.05,.68)))),{start:.9,end:.13});
    });
    if(mode==='ownership')list.dataset.vxService='true';
  });
}

function mountModels(root,engine) {
  query(root,'.model-grid').forEach(grid=>{
    grid.classList.add('vx-model-channel');
    query(grid,'.model-tile').forEach((tile,i)=>{
      tile.style.setProperty('--vx-side',i%2?1:-1);
      bindProperty(engine,tile,'--vx-model-arrival',{start:.94,end:.1});
    });
  });
}

function mountEngineering(root,engine) {
  const stage=root.querySelector('.technology-stage');
  if(!stage)return;
  stage.classList.add('vx-energy-platform');
  const cells=query(stage,'.battery-pack i');
  engine.add(stage,(p,reduced)=>{
    const q=reduced?1:smooth(segment(p,.02,.95));
    stage.style.setProperty('--vx-charge',number(q));
    cells.forEach((cell,i)=>cell.style.setProperty('--vx-cell',number(reduced?1:segment(q,(i%8)*.065,.34+(i%8)*.065))));
  },{start:.95,end:.03});
  const pack=stage.querySelector('.battery-diagram'); addTechnicalFrame(pack);
}

function mountDesign(root,engine) {
  const figure=root.querySelector('.design-feature');
  if(figure){addTechnicalFrame(figure);figure.classList.add('vx-contour-inspection');bindProperty(engine,figure,'--vx-contour',{start:.95,end:.04});}
  const sequence=root.querySelector('.design-sequence');
  if(sequence){sequence.classList.add('vx-proportion-study');bindProperty(engine,sequence,'--vx-proportion',{start:.94,end:.06});}
}

function mountMaterials(root,engine) {
  const library=root.querySelector('.material-library');
  if(!library)return;
  library.classList.add('vx-material-channel');
  query(library,'article').forEach((card,i)=>{card.style.setProperty('--vx-material-index',i);bindProperty(engine,card,'--vx-material',{start:.93,end:.1});});
  const arrival=root.querySelector('.interior-arrival');
  if(arrival){arrival.classList.add('vx-cabin-aperture');bindProperty(engine,arrival,'--vx-aperture',{start:1,end:-.4});}
}

function mountEditorial(root,engine) {
  query(root,'.editorial-grid').forEach(grid=>{
    grid.classList.add('vx-editorial-channel');
    query(grid,'.story-card').forEach((card,i)=>{card.style.setProperty('--vx-column',i%2);bindProperty(engine,card,'--vx-editorial',{start:.95,end:.04});});
  });
  const article=root.querySelector('.article');
  if(!article)return;
  article.classList.add('vx-reading-channel');
  const line=document.createElement('span');line.className='vx-reading-line';line.setAttribute('aria-hidden','true');article.prepend(line);
  bindProperty(engine,article,'--vx-reading',{start:.36,end:.12});
  query(article,'h2,blockquote').forEach((el,i)=>{el.classList.add('vx-reading-milestone');el.style.setProperty('--vx-milestone-index',i);bindProperty(engine,el,'--vx-milestone',{start:.87,end:.22});});
  const image=root.querySelector('.wide-image');
  if(image){image.classList.add('vx-editorial-landscape');bindProperty(engine,image,'--vx-landscape',{start:1,end:0});}
}

function mountCompare(root,engine) {
  const table=root.querySelector('.compare-wrap');
  if(!table)return;
  table.classList.add('vx-comparison-channel');
  query(table,'tbody tr').forEach((row,i)=>{row.style.setProperty('--vx-compare-index',i);bindProperty(engine,row,'--vx-compare',{start:.9,end:.24});});
}

function mountElectric(root,engine) {
  const calculator=root.querySelector('.calculator');
  if(!calculator)return;
  calculator.classList.add('vx-range-channel');
  const result=calculator.querySelector('output')?.parentElement;
  if(result){result.classList.add('vx-range-result');bindProperty(engine,result,'--vx-range-view',{start:.95,end:.16});}
  const update=()=>{const input=root.querySelector('#daily-distance');calculator.style.setProperty('--vx-distance',number(input?(Number(input.value)-Number(input.min))/(Number(input.max)-Number(input.min)):0));};
  root.querySelector('#range-form')?.addEventListener('input',update,{signal:engine.signal});update();
}

function mountStudios(root,engine) {
  const map=root.querySelector('.studio-map');
  if(!map)return;
  map.classList.add('vx-studio-radar');
  const scan=document.createElement('span');scan.className='vx-map-scan';scan.setAttribute('aria-hidden','true');map.append(scan);
  bindProperty(engine,map,'--vx-radar',{start:.94,end:.05});
  query(map,'.map-pin').forEach(button=>button.addEventListener('click',()=>{map.style.setProperty('--vx-studio-x',button.style.left);map.style.setProperty('--vx-studio-y',button.style.top);},{signal:engine.signal}));
}

function mountWorkflows(root,engine,page) {
  // The useful controls stay exactly where the existing workflow placed them.
  // Only their framing rails and stationary status lights respond to reading.
  const section=root.querySelector('.config-controls,.appointment,.account-layout,.login-copy');
  if(!section)return;
  section.classList.add('vx-workflow-channel');
  bindProperty(engine,section,'--vx-workflow',{start:.9,end:.2});
  if(page==='configure'){
    query(section,'.step').forEach((step,i)=>{step.style.setProperty('--vx-step-index',i);bindProperty(engine,step,'--vx-step',{start:.88,end:.28});});
    const visual=root.querySelector('.config-floating');if(visual)visual.classList.add('vx-config-instrument-label');
  }
  if(page==='drive'){
    const aside=root.querySelector('.booking-panel aside');if(aside){aside.classList.add('vx-appointment-signal');bindProperty(engine,aside,'--vx-appointment',{start:.94,end:.1});}
    const progress=root.querySelector('.progress-steps');if(progress)progress.classList.add('vx-booking-instrument');
  }
  if(page==='login'){
    const media=root.querySelector('.login-media');if(media){addTechnicalFrame(media);bindProperty(engine,media,'--vx-login-scan',{start:1,end:-.1});}
  }
  if(page==='garage'){
    const holder=root.querySelector('#garage-content');
    if(holder){const seen=new WeakSet();const bind=()=>query(holder,'.saved-card,.empty-state,.studio-card').forEach(card=>{if(seen.has(card))return;seen.add(card);card.classList.add('vx-garage-channel');bindProperty(engine,card,'--vx-garage',{start:.94,end:.16});});bind();const observer=new MutationObserver(bind);observer.observe(holder,{childList:true,subtree:true});engine.onDispose(()=>observer.disconnect());}
  }
}

/** Every actual Veloce view receives a subject-specific recipe. */
export function mountBrandMotion(root,engine,{home=false}={}) {
  const page=home?'index':route();
  root.dataset.vxMotion='true';root.dataset.pointerMode='instrument';root.dataset.vxRecipe=page;
  const recipes={
    index:'ignition → collection → bodywork → telemetry → cabin → editorial → racing line',
    models:'calibration → opposing model channels → character',
    'vx-01':'product coordinates → specification sweep → design caliper → live studio → cabin aperture',
    'vx-01-r':'performance coordinates → specification sweep → design caliper → live studio → cabin aperture',
    design:'calibration → contour scanner → proportion alignment → feature signals → cabin caliper',
    engineering:'calibration → battery charge field → balance → technical signal rows → specification channels',
    interior:'cabin aperture → material light rake → feature signals',
    electric:'calibration → range instrument → daily-distance rail → charging signals',
    compare:'calibration → opposing model channels → specification comparison scan',
    studios:'calibration → location radar → selected studio rings → conversation',
    journal:'calibration → offset editorial channels',
    'journal-coastal':'calibration → coastal image traverse → reading line → paragraph milestones',
    'journal-materials':'calibration → material image traverse → reading line → paragraph milestones',
    ownership:'calibration → service signals → ownership intervals',
    configure:'live studio → fixed instrument label → four stationary step rails → save',
    drive:'calibration → stationary appointment rail → booking status → preview',
    login:'access copy → technical image scan → local demonstration access',
    garage:'calibration → account rail → saved-design channels → appointment channels'
  };
  root.dataset.brandMotionRecipe=`veloce / ${recipes[page]||page}`;
  let effectCount=0;
  const sharedEngine=engine;
  engine={...sharedEngine,add(...args){effectCount++;root.dataset.brandMotionEffects=String(effectCount);return sharedEngine.add(...args);}};
  const heading=root.querySelector('.page-top');
  if(heading){heading.classList.add('vx-page-calibration');bindProperty(engine,heading,'--vx-heading',{start:1,end:-.4});}
  mountModels(root,engine);mountSpecs(root,engine);mountFeatures(root,engine,page);mountEditorial(root,engine);
  query(root,'.detail-band').forEach(el=>{el.classList.add('vx-detail-caliper');bindProperty(engine,el,'--vx-caliper',{start:.94,end:.04});});
  if(home)mountHome(root,engine);
  else{
    if(page==='engineering')mountEngineering(root,engine);
    if(page==='design')mountDesign(root,engine);
    if(page==='interior')mountMaterials(root,engine);
    if(page==='compare')mountCompare(root,engine);
    if(page==='electric')mountElectric(root,engine);
    if(page==='studios')mountStudios(root,engine);
    if(['configure','drive','garage','login'].includes(page))mountWorkflows(root,engine,page);
    if(/^vx-01/.test(page)){
      const hero=root.querySelector('.product-hero');if(hero){hero.classList.add('vx-product-coordinate');bindProperty(engine,hero,'--vx-product',{start:1,end:-.4});}
      const cabin=root.querySelector('.cabin-scene');if(cabin){cabin.classList.add('vx-cabin-aperture');bindProperty(engine,cabin,'--vx-aperture',{start:.94,end:.08});}
    }
    if(page==='ownership')query(root,'.faq details').forEach(el=>{el.classList.add('vx-service-interval');bindProperty(engine,el,'--vx-service',{start:.9,end:.22});});
  }
  bindInspection(root,engine);engine.refresh();
}
