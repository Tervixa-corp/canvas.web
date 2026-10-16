/** ORA's timeline is a watchmaker's bench: radial, measured, tactile.
 * No independent scroll loop, hidden text state, or additional GPU scene. */
const clamp = n => Math.max(0, Math.min(1, n));
const ease = n => { const x = clamp(n); return x * x * (3 - 2 * x); };
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const release = new URL(import.meta.url).search;
const image = name => esc(`./assets/${name}${release}`);
const dial = (className = '') => `<svg class="ora-instrument ${className}" viewBox="0 0 600 600" aria-hidden="true"><g class="ora-index-ticks">${Array.from({length:60}, (_,i) => {
  const a = i * Math.PI / 30, r = i % 5 ? 267 : 252;
  return `<line x1="${300 + Math.sin(a)*r}" y1="${300 - Math.cos(a)*r}" x2="${300 + Math.sin(a)*280}" y2="${300 - Math.cos(a)*280}" class="${i%5?'':'ora-major-tick'}"/>`;
}).join('')}</g><g class="ora-calibration-rings"><circle cx="300" cy="300" r="234"/><circle cx="300" cy="300" r="216"/><circle cx="300" cy="300" r="194" stroke-dasharray="2 15"/></g><path class="ora-calibration-arc" d="M300 66A234 234 0 1 1 66 300" pathLength="1"/><g class="ora-dial-hand"><path d="M300 106V322M286 300H314"/><circle cx="300" cy="300" r="7"/></g><g class="ora-dial-cross"><path d="M283 300H317M300 283V317"/></g></svg>`;
const fragment = source => { const t = document.createElement('template'); t.innerHTML = source; return t.content; };

export function composeHome(root, config = {}) {
  if (!root || root.querySelector('[data-ora-home]')) return;
  root.dataset.pointerMode = 'horology';
  const opening = root.querySelector('.motion-opening');
  const watchTitle = opening?.querySelector('h1.motion-hero-title');
  if (watchTitle) {
    const chapterTitle = document.createElement('h2');
    [...watchTitle.attributes].forEach(attribute => chapterTitle.setAttribute(attribute.name, attribute.value));
    chapterTitle.append(...watchTitle.childNodes);
    watchTitle.replaceWith(chapterTitle);
  }
  // Replace the common sequence completely. Original collection, material,
  // object, journal, consultation and the live exploded watch remain intact.
  root.querySelectorAll('.motion-word-track,.motion-stack-section,.motion-horizontal,.motion-kinetic').forEach(el => el.remove());
  root.prepend(fragment(`<section class="ora-arrival" data-ora-home><div class="ora-arrival-copy"><span class="ora-kicker">ORA ATELIER / COLLECTION 01</span><h1 class="ora-arrival-title">A measure<br>of character<span>.</span></h1><p class="ora-arrival-note">Independent timepieces. Considered objects.<br>A closer relationship with the everyday.</p><a class="ora-link" href="#/collection">Find your perspective <span>↗</span></a></div><figure class="ora-arrival-image"><img src="${image(config.poster || 'campaign-hero-v3.webp')}" alt="An ORA timepiece in sculpted studio light" fetchpriority="high"><div class="ora-arrival-reticle" aria-hidden="true">${dial()}</div><figcaption>ORA / M–38 <span>PROPORTION BEFORE EXCESS.</span></figcaption></figure><span class="ora-arrival-measure" aria-hidden="true">01 — 60 / EVERY DETAIL CONSIDERED</span></section><section class="ora-chapter-index" aria-label="Three perspectives on ORA design"><div class="ora-index-stage" data-pin-stage><div class="ora-index-copy"><span class="ora-kicker">THE ATELIER INDEX</span><h2>Begin with<br>a closer look.</h2><p>Surface. Proportion. Purpose.<br>Three measures of a considered object.</p><div class="ora-index-notes"><a href="#/materials" data-ora-chapter="0"><span>01 / SURFACE</span><strong>Light, held in matter.</strong></a><a href="#/atelier" data-ora-chapter="1"><span>02 / PROPORTION</span><strong>Every line in relation.</strong></a><a href="#/timepieces" data-ora-chapter="2"><span>03 / PURPOSE</span><strong>A place in your day.</strong></a></div></div><div class="ora-index-art">${dial()}<figure><img src="${image('campaign-macro-v3.webp')}" alt="A circular close study of ORA's brushed and polished surfaces" loading="lazy"></figure><span class="ora-dial-coordinate ora-coordinate-top">12 / OBSERVE</span><span class="ora-dial-coordinate ora-coordinate-bottom">06 / CONSIDER</span><span class="ora-index-readout" aria-hidden="true">01 <small>/ 03</small></span></div></div></section>`));
  const material = root.querySelector('.material-editorial');
  const index = root.querySelector('.ora-chapter-index');
  if (material) index.after(material);
  if (opening) (material || index).after(opening);
  const collection = root.querySelector('.collection-section');
  if (collection && opening) opening.after(collection);
  const objects = root.querySelector('.objects-editorial');
  const calibration = fragment(`<section class="ora-calibration" aria-label="A study in balance"><div class="ora-calibration-stage" data-pin-stage><div class="ora-calibration-art">${dial()}<span class="ora-calibration-centre">38<small>MILLIMETRES / MERIDIAN</small></span><span class="ora-spec-tag ora-spec-one">01 / APPLIED INDICES</span><span class="ora-spec-tag ora-spec-two">02 / ARTICULATED FORM</span><span class="ora-spec-tag ora-spec-three">03 / A CONSIDERED PROFILE</span></div><div class="ora-calibration-copy"><span class="ora-kicker">CALIBRATED BY FEELING</span><h2>The whole.<br>In every detail.</h2><p>A circle, reconsidered. Each surface, line and layer finds its balance in relation to the next.</p><a class="ora-link" href="#/atelier">Inside the atelier <span>↗</span></a><span class="ora-calibration-caption">PROPORTION STUDY / NOT A TECHNICAL DRAWING</span></div></div></section>`);
  if (objects) objects.before(calibration); else root.append(calibration);
  root.dataset.oraHomeOrder = 'atelier-arrival,radial-index,material-study,exploded-watch,collection,calibration,objects,journal';
}

export function mountBrandMotion(root, engine, {home = false} = {}) {
  if (!root || !engine) return;
  root.dataset.pointerMode = 'horology';
  root.dataset.oraMotion = 'mounted';
  const effects = new Map();
  const originalStyles = new Map();
  const effect = (el, paint, options = {}) => {
    if (!el) return;
    if (!effects.has(el)) effects.set(el, {paints:[], options});
    effects.get(el).paints.push(paint);
  };
  const set = (el, name, value) => {
    if (!el) return;
    if (!originalStyles.has(el)) originalStyles.set(el, new Map());
    const old = originalStyles.get(el);
    if (!old.has(name)) old.set(name, el.style.getPropertyValue(name));
    el.style.setProperty(name, String(value));
  };
  const each = (selector, fn) => [...root.querySelectorAll(selector)].forEach(fn);
  const decor = (el, type = 'rule') => {
    if (!el) return null;
    el.classList.add('ora-measured-surface');
    let node = [...el.children].find(child => child.classList.contains(`ora-${type}-decoration`));
    if (!node) {
      node = document.createElement('span');
      node.className = `ora-${type}-decoration`;
      node.setAttribute('aria-hidden','true');
      node.innerHTML = type === 'dial' ? dial() : type === 'stamp' ? '<i></i><b>ORA</b><small>CONSIDERED / KEPT</small>' : '<i></i><b>+</b>';
      el.append(node);
    }
    return node;
  };
  const measured = (el, {dial: circular = false, amount = 1} = {}) => {
    if (!el) return;
    const mark = decor(el, circular ? 'dial' : 'rule');
    effect(el, (p, reduced) => {
      const q = reduced ? .62 : ease(p);
      set(mark,'--ora-rule',.18 + .82*q);
      set(mark,'--ora-turn',`${(q-.5)*90*amount}deg`);
    });
  };
  const aperture = (el, selector = 'img', amount = 1) => {
    const img = el?.querySelector(selector); if (!img) return;
    el.classList.add('ora-aperture');
    effect(el, (p, reduced) => {
      const q = reduced ? .5 : ease(p);
      set(img,'--ora-aperture-x',`${((q-.5)*7*amount).toFixed(3)}%`);
      set(img,'--ora-aperture-scale',(1.04 + Math.sin(q*Math.PI)*.035*amount).toFixed(4));
      set(el,'--ora-slit',`${(reduced ? 0 : Math.sin(q*Math.PI)*5*amount).toFixed(3)}%`);
      set(el,'--ora-line-position',`${(15 + q*70).toFixed(3)}%`);
    }, {start:.95,end:.1});
  };
  const cards = (selector, objects = false) => each(selector, (card, i) => {
    const visual = card.querySelector('.card-media,.cart-photo,.order-pieces,.journal-image') || card;
    visual.classList.add(objects ? 'ora-plinth-study' : 'ora-reference-study');
    const ruler = decor(visual, objects ? 'rule' : 'dial');
    effect(card, (p, reduced) => {
      const q = reduced ? .5 : ease(p);
      set(visual,'--ora-object-offset',`${(reduced ? 0 : (q-.5)*(objects ? -12 : 6)).toFixed(3)}px`);
      set(visual,'--ora-object-angle',`${(reduced ? 0 : (q-.5)*(i%2 ? -3 : 3)).toFixed(3)}deg`);
      set(ruler,'--ora-rule',.25 + q*.75);
      set(ruler,'--ora-turn',`${(q-.5)*(objects ? 12 : 45)}deg`);
    });
  });
  const heading = () => each('.page-head,.article-header,.account-entry>div:first-child', el => {
    measured(el, {dial:true,amount:.55});
    const title = el.querySelector('h1');
    if (title) effect(el, (p, reduced) => set(title,'--ora-title-spacing',`${reduced ? -.04 : -.04 + ease(p)*.012}em`));
  });
  const instrument = (section, calibration = false) => {
    if (!section) return;
    let active = -1;
    effect(section,(p,reduced) => {
      const q = reduced ? .48 : ease(p), angle = q * (calibration ? 135 : 240);
      set(section,'--ora-turn',`${angle.toFixed(3)}deg`);
      set(section,'--ora-counter-turn',`${(-angle*.45).toFixed(3)}deg`);
      set(section,'--ora-draw',(.12+.88*q).toFixed(4));
      set(section,'--ora-ring-spread',`${(reduced ? 0 : Math.sin(q*Math.PI)*12).toFixed(3)}px`);
      const next = Math.min(2, Math.floor(q*3));
      if (active !== next) {
        active = next;
        section.querySelectorAll('[data-ora-chapter]').forEach((el,i) => el.classList.toggle('ora-index-current',i===next));
        const readout = section.querySelector('.ora-index-readout');
        if (readout) readout.innerHTML = `0${next+1} <small>/ 03</small>`;
      }
    },{pin:true});
  };
  let recipe;
  if (home) {
    recipe='atelier-radial-material-construction-calibration';
    const arrival=root.querySelector('.ora-arrival');
    if (arrival) effect(arrival,(p,reduced) => {
      const q=reduced ? .35 : ease(p);
      set(arrival,'--ora-arrival-pan',`${(q-.35)*-5}%`);
      set(arrival,'--ora-turn',`${-22+q*46}deg`);
      set(arrival,'--ora-draw',.3+.7*q);
    });
    instrument(root.querySelector('.ora-chapter-index'));
    aperture(root.querySelector('.material-editorial figure'),'img',.85);
    measured(root.querySelector('.material-heading'));
    cards('.collection-section .product-card');
    instrument(root.querySelector('.ora-calibration'),true);
    cards('.objects-editorial .product-card',true);
    each('.journal-section .journal-image',el=>aperture(el,'img',.45));
    measured(root.querySelector('.consultation'));
  } else if (root.querySelector('.confirmation')) {
    recipe='order-keepsake-stamp';
    const receipt=root.querySelector('.confirmation-receipt');
    const stamp=decor(receipt,'stamp');
    effect(receipt,(p,reduced)=>{set(stamp,'--ora-turn',`${reduced ? -12 : -20+ease(p)*16}deg`);set(stamp,'--ora-rule',.4+ease(p)*.6);});
    measured(root.querySelector('.confirmation-icon'),{dial:true});
    measured(root.querySelector('.receipt-top'));
  } else if (root.querySelector('.product-page')) {
    const objects=!!root.querySelector('.breadcrumb a[href="#/objects"]');
    recipe=objects?'object-plinth-and-material-specification':'timepiece-calibre-and-specification';
    const gallery=root.querySelector('.product-main-image');
    measured(gallery,{dial:!objects,amount:.65});
    each('.product-purchase details',el=>measured(el));
    measured(root.querySelector('.finish-selector'));
    aperture(root.querySelector('.product-focus'),'img',.65);
    cards('.related-section .product-card',objects);
  } else if (root.querySelector('.catalogue')) {
    const objects=/^#\/objects(?:$|\?)/.test(location.hash);
    recipe=objects?'object-still-lifes-and-plinths':'collection-reference-dials-and-measures';
    heading(); measured(root.querySelector('.catalogue-bar'));
    cards('.catalogue .product-card',objects);
    aperture(root.querySelector('.object-banner'),'img',.6);
    measured(root.querySelector('.collection-end'));
  } else if (root.querySelector('.materials-page')) {
    recipe='material-slit-and-surface-index';
    heading(); aperture(root.querySelector('.material-lab-image'),'img',1);
    measured(root.querySelector('.material-tabs'));
    each('.material-steps article',(el,i)=>measured(el,{dial:true,amount:(i+1)*.3}));
    root.addEventListener('click',event=>{if(event.target.closest('[data-material]'))engine.refresh();},{signal:engine.signal});
  } else if (root.querySelector('.atelier-hero,.studio-panel')) {
    recipe='atelier-surface-proportion-calibration';
    aperture(root.querySelector('.atelier-hero'),'img',.7);
    measured(root.querySelector('.atelier-statement'),{dial:true,amount:.4});
    measured(root.querySelector('.studio-panel'));
    each('.atelier-principles article',(el,i)=>measured(el,{dial:true,amount:(i+1)*.4}));
    measured(root.querySelector('.consultation'));
  } else if (root.querySelector('.article-page')) {
    recipe='editorial-reading-rule-and-aperture';
    heading(); aperture(root.querySelector('.article-image'),'img',.35);
    measured(root.querySelector('.article-body'));
    each('.article-body>section',el=>measured(el));
    measured(root.querySelector('.article-body blockquote'),{dial:true,amount:.25});
  } else if (root.querySelector('.journal-page')) {
    recipe='journal-contact-sheet-and-editorial-rule';
    heading(); each('.journal-image',(el,i)=>{aperture(el,'img',i%2?.7:.35);measured(el);});
    measured(root.querySelector('.journal-end'),{dial:true,amount:.25});
  } else if (root.querySelector('.services-page')) {
    recipe='care-chronology-and-inspection';
    heading(); each('.service-steps article',(el,i)=>measured(el,{dial:i===0,amount:.4}));
    aperture(root.querySelector('.service-closer'),'img',.6);
    each('.faq details',el=>measured(el));
  } else if (root.querySelector('.appointments-page')) {
    recipe='appointment-time-window-and-stationary-form';
    heading(); aperture(root.querySelector('.appointment-image'),'img',.5);
    measured(root.querySelector('.appointment-form'));
    each('.appointment-form label',el=>measured(el));
  } else if (root.querySelector('.bag-page')) {
    recipe='selection-inventory-and-total-rule';
    heading(); each('.cart-photo',el=>measured(el,{dial:true,amount:.4}));
    measured(root.querySelector('.order-summary'));
    measured(root.querySelector('.empty'),{dial:true,amount:.35});
  } else if (root.querySelector('.checkout-page')) {
    recipe='checkout-stationary-steps-and-precision-rules';
    heading(); measured(root.querySelector('.checkout-progress'));
    each('.checkout-block',el=>measured(el));
    measured(root.querySelector('.order-summary'));
  } else if (root.querySelector('.account-entry')) {
    recipe='collector-entry-and-private-aperture';
    heading(); aperture(root.querySelector('.account-entry-photo'),'img',.65);
    measured(root.querySelector('.account-entry .small-note'));
  } else if (root.querySelector('.account-page')) {
    recipe='collector-register-and-keepsake-rules';
    heading(); measured(root.querySelector('.account-sidebar'));
    each('.account-order,.appointment-card',el=>measured(el));
    cards('.account-content .product-card');
    measured(root.querySelector('.empty'),{dial:true,amount:.3});
  } else {
    // Empty checkout and safe not-found states retain a visible instrument.
    recipe='quiet-empty-state-instrument'; heading();
    measured(root.querySelector('.empty') || root.firstElementChild,{dial:true,amount:.3});
  }
  const pinned=[];
  // The tallest instrument stage needs 620px plus the bounded 110px header.
  const wide=matchMedia('(min-width:761px) and (min-height:741px)');
  const motion=matchMedia('(prefers-reduced-motion:reduce)');
  for (const [el, item] of effects) {
    const registration=engine.add(el,(p,reduced)=>item.paints.forEach(paint=>paint(p,reduced)),
      {...item.options,pin:!!item.options.pin&&wide.matches&&!motion.matches});
    if(item.options.pin&&registration)pinned.push(registration);
  }
  const syncPinning=()=>{
    pinned.forEach(registration=>{registration.pin=wide.matches&&!motion.matches;});
    engine.refresh();
  };
  wide.addEventListener('change',syncPinning,{signal:engine.signal});
  motion.addEventListener('change',syncPinning,{signal:engine.signal});
  root.dataset.brandMotionRecipe=recipe;
  root.dataset.brandMotionEffects=String(effects.size);
  mountHorologyPointer(root,engine);
  engine.onDispose(()=>{
    for (const [el, props] of originalStyles) for (const [name,value] of props) value ? el.style.setProperty(name,value) : el.style.removeProperty(name);
    root.removeAttribute('data-ora-motion');
  });
  engine.refresh();
}

function mountHorologyPointer(root,engine) {
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const lens=document.createElement('div');
  lens.className='ora-pointer-lens';
  lens.setAttribute('aria-hidden','true');
  lens.innerHTML='<span class="ora-pointer-ticks"></span><i></i><b>+</b>';
  document.body.append(lens);
  let frame=0, point=null;
  const hide=()=>{point=null;cancelAnimationFrame(frame);frame=0;lens.classList.remove('ora-pointer-visible');};
  const paint=()=>{
    frame=0;if(!point||document.hidden||!root.isConnected||!fine.matches||reduced.matches)return;
    lens.style.transform=`translate3d(${point.x}px,${point.y}px,0)`;
    lens.style.setProperty('--ora-cursor-turn',`${(point.x*.16+point.y*.08).toFixed(2)}deg`);
    lens.classList.add('ora-pointer-visible');
  };
  root.addEventListener('pointermove',event=>{
    if(!fine.matches||reduced.matches||event.pointerType!=='mouse'||event.target.closest('a,button,input,select,textarea,summary,form,[data-watch],[data-story-object]')){hide();return;}
    point={x:event.clientX,y:event.clientY};if(!frame)frame=requestAnimationFrame(paint);
  },{passive:true,signal:engine.signal});
  root.addEventListener('pointerleave',hide,{signal:engine.signal});
  addEventListener('scroll',hide,{passive:true,signal:engine.signal});
  fine.addEventListener('change',hide,{signal:engine.signal});
  reduced.addEventListener('change',hide,{signal:engine.signal});
  document.addEventListener('visibilitychange',hide,{signal:engine.signal});
  engine.onDispose(()=>{cancelAnimationFrame(frame);lens.remove();});
}
