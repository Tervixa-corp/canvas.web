/** Auralis motion score: light, water and a day without hurry.
 * Native scrolling is the clock. All scroll effects share directScroll's
 * visibility observer and demand scheduler; no second animation loop is used.
 */
import {clamp, segment, smooth} from './scroll-director.js';

const release = new URL(import.meta.url).searchParams.get('v');
const image = name => './assets/' + name + (release ? '?v=' + release : '');
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const contours = `<svg viewBox="0 0 600 600" class="auralis-contour" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".8"><path pathLength="1" d="M300 44C435 6 578 154 545 301S452 589 296 553 36 438 55 288 145 86 300 44Z"/><path pathLength="1" d="M300 77C418 36 542 170 513 302S441 550 301 522 69 423 86 291 168 119 300 77Z"/><path pathLength="1" d="M300 111C397 74 506 185 481 303S424 512 304 489 102 406 118 295 188 153 300 111Z"/><path pathLength="1" d="M300 145C377 110 469 202 449 304S406 473 307 455 137 389 151 297 209 187 300 145Z"/><path pathLength="1" d="M300 181C357 147 430 220 417 305S389 434 310 421 170 370 184 300 230 221 300 181Z"/><path pathLength="1" d="M300 217C337 185 393 238 385 306S370 395 312 387 204 351 217 302 251 255 300 217Z"/><path pathLength="1" d="M300 253C318 226 354 256 352 307S352 356 314 352 237 332 250 305 272 289 300 253Z"/></g></svg>`;

function fragment(source) { const template = document.createElement('template'); template.innerHTML = source; return template.content; }
function replace(section, source) { if (!section) return null; const content = fragment(source), node = content.firstElementChild; section.replaceWith(content); return node; }

function collection(config) {
  return `<section class="auralis-botanical-collection" aria-labelledby="auralis-places-title"><div class="auralis-score-heading"><span class="eyebrow">THREE LANDSCAPES / ONE QUIET INTENTION</span><h2 id="auralis-places-title">Find the place.<br><em>Follow the feeling.</em></h2><a class="line-link" href="#/stays">Every hideaway <span>↗</span></a></div><div class="auralis-botanical-places">${config.rail.map((item, index) => `<a class="auralis-botanical-place" href="${esc(item[3])}" data-garden-index="${index}"><figure><img src="${image(item[2])}" alt="${esc(item[1])} — illustrative Auralis landscape" loading="lazy" decoding="async"><span>0${index + 1}</span><i aria-hidden="true">↗</i></figure><div><small>${esc(item[0])}</small><h3>${esc(item[1])}</h3><span>YOUR OWN KIND OF AWAY.</span></div></a>`).join('')}</div></section>`;
}

function day(config) {
  const hours = ['06:30', '10:00', '19:30'];
  return `<section class="auralis-day-score" data-pin aria-labelledby="auralis-day-title"><div class="auralis-day-heading"><span class="eyebrow">THE SHAPE OF AN UNHURRIED DAY</span><h2 id="auralis-day-title">Keep a little<br><em>time for yourself.</em></h2></div><div class="auralis-day-layout"><div class="auralis-day-atmosphere" data-pin-stage><div class="auralis-day-dial" aria-hidden="true"><svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="141" fill="none" stroke="currentColor" stroke-opacity=".18"/><circle class="auralis-day-path" cx="150" cy="150" r="141" pathLength="1" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M150 0v13m150 137h-13M150 300v-13M0 150h13" stroke="currentColor"/></svg><span class="auralis-day-sun"></span><span class="auralis-day-dial-copy">AURALIS<br><b>YOUR OWN PACE.</b></span></div><div class="auralis-day-window"><img src="${image('photo-1441974231531-c6227db76b6e.webp')}" alt="A forest's changing natural light" loading="lazy" decoding="async"><div aria-hidden="true"></div></div><figure class="auralis-day-detail"><img src="${image('photo-1414235077428-338989a2e8c0.webp')}" alt="Warm light at an unhurried table" loading="lazy" decoding="async"><figcaption>THE DAY IS YOURS TO SHAPE.</figcaption></figure><span class="auralis-day-weather" aria-hidden="true">MORNING / AFTERNOON / EVENING</span></div><div class="auralis-day-entries">${config.cards.map((card, index) => `<article class="auralis-day-entry"><span class="auralis-day-time">${hours[index]}<i aria-hidden="true"></i></span><div><small>${esc(card[0])}</small><h3>${card[1]}</h3><p>${esc(card[2])}</p><a href="${esc(card[4])}" class="line-link">${esc(card[5])} <span>↗</span></a></div></article>`).join('')}</div></div></section>`;
}

function portal() {
  return `<section class="auralis-light-portal" data-pin id="quiet-journey" aria-labelledby="auralis-light-title"><div class="auralis-portal-stage" data-pin-stage><div class="auralis-portal-copy"><span class="eyebrow">LEAVE THE NOISE / KEEP THE WONDER</span><h2 id="auralis-light-title">Let the<br>outside <em>in.</em></h2><p>A clearing. A sheltered courtyard. A room open to the trees. Space to notice the world moving at another pace.</p><a href="#/philosophy" class="line-link">The Auralis way <span>↗</span></a></div><div class="auralis-portal-landscape"><figure class="auralis-portal-forest"><img src="${image('photo-1441974231531-c6227db76b6e.webp')}" alt="A sunlit forest canopy" loading="lazy" decoding="async"></figure><figure class="auralis-portal-courtyard"><img src="${image('photo-1600607687920-4e2a09cf159d.webp')}" alt="A sheltered courtyard open to the landscape" loading="lazy" decoding="async"></figure><div class="auralis-portal-outline" aria-hidden="true"></div><span class="auralis-portal-axis" aria-hidden="true">CONNECTED INSIDE.<br>CONSIDERED OUTSIDE.</span></div><span class="auralis-portal-index" aria-hidden="true">A SLOWER POINT OF VIEW.</span></div></section>`;
}

function fieldQuote(config) {
  return `<section class="auralis-contour-statement"><div class="auralis-statement-map" aria-hidden="true">${contours}<span>AURALIS / FIELD STUDY 06</span></div><div><span class="eyebrow">YOUR PACE. YOUR OWN SPACE.</span><h2>${esc(config.word)}</h2><p>${esc(config.note)}</p><a href="#/journeys" class="line-link">Make room in the day <span>↗</span></a></div></section>`;
}

/** Called once after the common home composition and before directScroll. */
export function composeHome(root, config) {
  if (root.querySelector('.auralis-botanical-collection')) return;
  const places = replace(root.querySelector('.motion-horizontal'), collection(config));
  const rhythm = replace(root.querySelector('.motion-stack-section'), day(config));
  const quote = replace(root.querySelector('.motion-word-track'), fieldQuote(config));
  const aperture = replace(root.querySelector('.cinema'), portal());
  const coda = replace(root.querySelector('.motion-kinetic'), `<section class="auralis-quiet-coda"><span aria-hidden="true">a</span><p>${esc(config.kinetic[0])}<br>${esc(config.kinetic[1])}</p><a class="line-link" href="#/plan">Your quieter chapter <span>↗</span></a></section>`);
  const sequence = [root.querySelector('.auralis-arrival'), places, root.querySelector('.auralis-manifesto'), root.querySelector('.place-atlas'), root.querySelector('.retreat-object'), root.querySelector('.auralis-room-spotlight'), rhythm, aperture, root.querySelector('.auralis-rituals'), quote, root.querySelector('.auralis-field-notes'), coda].filter(Boolean);
  // Real DOM order follows the story, so keyboard and screen reader traversal
  // remain aligned with the visual layout. No CSS order or hidden duplicates.
  sequence.forEach((section, index) => root.insertBefore(section, root.children[index] || null));
}

/** Called after the shared engine is created on every home/hash-route render. */
export function mountBrandMotion(root, engine, {home = false} = {}) {
  const route = (location.hash.slice(1) || '/').split('?')[0];
  root.dataset.auralisMotion = home ? 'home' : route.split('/').filter(Boolean)[0] || 'home';
  root.dataset.pointerMode = 'water';
  const recipes = {home:'botanical-places / courtyard / pavilion / daylight-dial / garden-aperture / contour-field-notes',stays:'three-arch-landscapes / alternating-growth-rules',retreat:'setting-aperture / courtyard-counterflow / contour-stay / locality-rules',room:'paired-room-windows / spatial-plan-trace / material-lines',rituals:'canopy-windows / paired-water-shutters / morning-contour',experience:'forest-canopy / vertical-field-guide / botanical-pause',dining:'table-plate-aperture / course-trace / evening-contours',journeys:'ridge-window / three-day-vertical-trace / itinerary-lines',journal:route.startsWith('/journal/')?'reading-stem / chapter-rules / reflective-contour':'alternating-journal-arches / editorial-contour',philosophy:'landscape-window / belief-rules / drifting-letter / contour-statement',plan:'stable-planner / completion-growth / summary-window',login:'sanctuary-arch / benefits-trace',member:'saved-stay-windows / sanctuary-contours'};
  root.dataset.brandMotionRecipe = recipes[home ? 'home' : route.split('/').filter(Boolean)[0]] || 'quiet-native-route';
  const signal = engine.signal, removals = [], animated = new Set(); let extraEffects = 0;
  const decorate = (host, className, source = '') => {
    if (!host) return null;
    let node = host.querySelector(`:scope > .${className}`);
    if (!node) { node = document.createElement('span'); node.className = className; node.setAttribute('aria-hidden', 'true'); node.innerHTML = source; host.append(node); removals.push(node); }
    return node;
  };
  const score = (element, paint, options = {}) => {
    if (!element || animated.has(element)) return;
    animated.add(element); return engine.add(element, paint, options);
  };
  const trace = (selector, {vertical = false, reverse = false} = {}) => root.querySelectorAll(selector).forEach((element, index) => {
    element.classList.add('auralis-rule-surface');
    if (vertical) element.classList.add('auralis-rule-vertical');
    decorate(element, 'auralis-grown-rule');
    score(element, (p, reduce) => {
      const q = reduce ? 1 : smooth(segment(p, .06, .85));
      element.style.setProperty('--auralis-trace', q.toFixed(4));
      element.style.setProperty('--auralis-warmth', (Math.sin(q * Math.PI) * .8).toFixed(4));
    }, {start: .87 - index % 3 * .025, end: .08});
    if (reverse || index % 2) element.classList.add('auralis-rule-reverse');
  });
  const frame = (selector, {kind = 'arch', amount = 18, reverse = false} = {}) => root.querySelectorAll(selector).forEach((element, index) => {
    if (!element.querySelector('img')) return;
    element.classList.add('auralis-window', `auralis-window-${kind}`);
    const pane = decorate(element, 'auralis-window-light');
    score(element, (p, reduce) => {
      const q = reduce ? .5 : p, side = reverse || index % 2 ? -1 : 1;
      element.style.setProperty('--auralis-drift', `${((q - .5) * amount * side).toFixed(3)}px`);
      element.style.setProperty('--auralis-window', smooth(segment(q, .05, .82)).toFixed(4));
      pane?.style.setProperty('--auralis-shutter', `${((q - .5) * side * 42).toFixed(2)}%`);
    }, {start: .98, end: -.15});
  });
  const leaf = selector => root.querySelectorAll(selector).forEach(element => {
    element.classList.add('auralis-leaf-surface');
    decorate(element, 'auralis-leaf-lines', contours);
    score(element, (p, reduce) => {
      element.style.setProperty('--auralis-contour', (reduce ? 1 : smooth(segment(p, .05, .94))).toFixed(4));
      element.style.setProperty('--auralis-leaf-turn', `${(reduce ? 0 : (p - .5) * 12).toFixed(3)}deg`);
    });
  });

  if (home) {
    // These two authored scenes become normal-flow compositions on phones,
    // compact landscape windows and reduced motion. Keep the engine's geometry
    // mode aligned with that CSS, including a breakpoint crossed after mount.
    const pinnedScore = matchMedia('(min-width:701px) and (min-height:601px) and (prefers-reduced-motion:no-preference)');
    const arrival = root.querySelector('.auralis-arrival');
    if (arrival) {
      decorate(arrival, 'auralis-arrival-orbit', `<svg viewBox="0 0 600 600"><ellipse cx="300" cy="300" rx="236" ry="285" pathLength="1" fill="none" stroke="currentColor" stroke-width=".6"/><path pathLength="1" d="M64 300H8m584 0h-56M300 15v54m0 462v54" fill="none" stroke="currentColor" stroke-width=".6"/></svg>`);
      score(arrival, (p, reduce) => { const q = reduce ? 0 : p; arrival.style.setProperty('--auralis-arrival-progress', q.toFixed(4)); }, {start: 0, end: -.65});
    }
    root.querySelectorAll('.auralis-botanical-place').forEach((card, index) => score(card, (p, reduce) => {
      const q = reduce ? .5 : p;
      card.style.setProperty('--auralis-garden-drift', `${((q - .5) * [38, -56, 25][index]).toFixed(3)}px`);
      card.style.setProperty('--auralis-arch', `${(28 + Math.sin(q * Math.PI) * (index === 1 ? 22 : 10)).toFixed(2)}%`);
    }, {start: .95, end: -.2}));
    const daySection = root.querySelector('.auralis-day-score');
    // The sticky visual lives in the layout BELOW the section heading. Its
    // timeline must use that actual containing block, not the heading/padding.
    const dayLayout = daySection?.querySelector('.auralis-day-layout');
    const dayEffect = score(dayLayout, (p, reduce) => {
      const q = reduce ? .4 : p;
      daySection.style.setProperty('--auralis-day', q.toFixed(4));
      daySection.style.setProperty('--auralis-sun-angle', `${(-120 + q * 240).toFixed(3)}deg`);
      daySection.style.setProperty('--auralis-day-hue', `${(160 - q * 132).toFixed(2)}`);
      daySection.style.setProperty('--auralis-day-light', `${(94 - Math.sin(q * Math.PI) * 9).toFixed(2)}%`);
      daySection.style.setProperty('--auralis-detail-drift', `${(reduce ? 0 : (p - .5) * 52).toFixed(2)}px`);
      const entries = [...daySection.querySelectorAll('.auralis-day-entry')];
      entries.forEach((entry, index) => entry.classList.toggle('is-day-current', Math.min(2, Math.floor(q * 3)) === index));
    }, {pin: pinnedScore.matches, start: .88, end: .12});
    const portalSection = root.querySelector('.auralis-light-portal');
    const portalEffect = score(portalSection, (p, reduce) => {
      const q = reduce ? .5 : smooth(p);
      portalSection.style.setProperty('--auralis-aperture', q.toFixed(4));
      portalSection.style.setProperty('--auralis-aperture-radius', `${(48 - q * 29).toFixed(2)}%`);
      portalSection.style.setProperty('--auralis-aperture-turn', `${(-7 + q * 12).toFixed(3)}deg`);
      portalSection.style.setProperty('--auralis-courtyard-turn', `${(8 - q * 14).toFixed(3)}deg`);
    }, {pin: pinnedScore.matches, start: .88, end: .12});
    pinnedScore.addEventListener('change', () => {
      if (dayEffect) dayEffect.pin = pinnedScore.matches;
      if (portalEffect) portalEffect.pin = pinnedScore.matches;
      engine.refresh();
    }, {signal});
    leaf('.auralis-contour-statement');
    frame('.spotlight-picture', {kind: 'layered', amount: 30});
    frame('.field-notes-photo', {kind: 'arch', amount: 22});
    frame('.atlas-photo', {kind: 'water', amount: 15});
    trace('.auralis-manifesto,.ritual-stack>a,.auralis-quiet-coda');
    extraEffects += drawLines(root.querySelectorAll('.abstract-map'), engine);
  } else if (route === '/stays') {
    frame('.modern-stay-picture', {kind: 'arch', amount: 34});
    trace('.modern-stay-row');
    leaf('.modern-stays-head');
  } else if (route.startsWith('/retreat/')) {
    frame('.property-arrival-visual', {kind: route.endsWith('water') ? 'water' : route.endsWith('highlands') ? 'ridge' : 'arch', amount: 32});
    frame('.property-collage-main,.property-collage-small,.property-stay-photo', {kind: 'layered', amount: 26, reverse: true});
    trace('.property-intro,.property-amenities>div,.local-edit-links>a,.property-book-strip');
    leaf('.property-stay');
  } else if (route.startsWith('/room/')) {
    frame('.room-main-visual', {kind: 'arch', amount: 24});
    frame('.room-side-visual,.room-gallery-image', {kind: 'layered', amount: 32, reverse: true});
    trace('.modern-room-amenities>div,.modern-room-intro');
    extraEffects += drawLines(root.querySelectorAll('.floor-plan svg'), engine);
    leaf('.room-gallery>div:last-child');
  } else if (route === '/rituals') {
    frame('.modern-experience-header>div:last-child,.experience-feature-photo', {kind: 'arch', amount: 28});
    frame('.experience-pair>a>div', {kind: 'water', amount: 20});
    trace('.experience-pair>a,.ritual-original');
    leaf('.modern-experience-header>div:first-child');
  } else if (route === '/experience/forest') {
    frame('.modern-forest-cover', {kind: 'canopy', amount: 32});
    trace('.walking-notes article', {vertical: true});
    trace('.experience-specs>div');
    leaf('.forest-cta');
  } else if (route === '/dining') {
    frame('.dining-hero-visual', {kind: 'plate', amount: 20});
    frame('.food-story>div:first-child', {kind: 'layered', amount: 25, reverse: true});
    trace('.menu-paper>div', {vertical: true});
    leaf('.dining-last');
  } else if (route === '/journeys') {
    frame('.modern-journey-header>div:last-child', {kind: 'ridge', amount: 28});
    trace('.journey-days>article', {vertical: true});
    trace('.journey-time-list>span');
    leaf('.journey-select');
  } else if (route === '/journal') {
    frame('.journal-entry-photo', {kind: 'arch', amount: 32});
    trace('.journal-entry');
    leaf('.journal-note');
  } else if (route.startsWith('/journal/')) {
    frame('.modern-article-portrait', {kind: 'water', amount: 24});
    trace('.auralis-article-body>h2');
    leaf('.auralis-article-body blockquote');
    const article = root.querySelector('.auralis-article-body');
    if (article) {
      article.classList.add('auralis-reading-surface');
      decorate(article, 'auralis-reading-rule', '<i></i><b></b><b></b><b></b>');
      score(article, (p, reduce) => article.style.setProperty('--auralis-reading', (reduce ? 1 : p).toFixed(4)), {start: .22, end: .2});
    }
  } else if (route === '/philosophy') {
    frame('.philosophy-panorama', {kind: 'water', amount: 24});
    trace('.philosophy-beliefs>article');
    leaf('.philosophy-statement');
    const intro = root.querySelector('.philosophy-arrival');
    score(intro, (p, reduce) => intro.style.setProperty('--auralis-glyph', `${(reduce ? 0 : (p - .5) * 58).toFixed(2)}px`));
  } else if (route === '/plan') {
    // Only decorative linework and image light respond. Inputs, prices, button
    // positions and focus targets remain stable while the guest fills the form.
    trace('.planner-stage,.stay-summary');
    frame('.summary-image', {kind: 'water', amount: 0});
    const form = root.querySelector('#stay-planner'), planner = root.querySelector('.planner');
    if (form && planner) {
      const guide = decorate(planner, 'auralis-plan-growth', '<i></i><span>YOUR STAY, TAKING SHAPE.</span>');
      const update = () => { const fields = [...form.querySelectorAll('select,input[type=date]')]; const complete = fields.filter(field => field.value && field.validity.valid).length / Math.max(1, fields.length); guide.style.setProperty('--auralis-plan-growth', complete.toFixed(3)); };
      form.addEventListener('input', update, {signal}); form.addEventListener('change', update, {signal}); update();
    }
  } else if (route === '/login' || route === '/member') {
    frame('.member-entry-scene', {kind: 'arch', amount: 22});
    frame('.saved-card', {kind: 'water', amount: 0});
    trace('.member-entry-benefits>span,.account-meta,.account-welcome');
    leaf('.empty-state');
  }
  // Closing and header details differ from Auralis's home; they never become
  // marquee, card-stack or highlighted-word scenes on an inner route.
  if (!home) {
    frame('.closing', {kind: 'water', amount: 15});
    const intro = root.querySelector('.page-heading,.modern-stays-head,.modern-room-head,.modern-journal-head,.auralis-article-head,.member-entry-copy');
    if (intro && !animated.has(intro)) { decorate(intro, 'auralis-grown-rule'); intro.classList.add('auralis-rule-surface'); score(intro, (p, reduce) => intro.style.setProperty('--auralis-trace', (reduce ? 1 : smooth(p)).toFixed(4))); }
  }
  mountWaterPointer(root, engine);
  root.dataset.brandMotionEffects = String(animated.size + extraEffects);
  engine.onDispose(() => { removals.forEach(node => node.remove()); delete root.dataset.pointerMode; });
  engine.refresh();
}

function drawLines(artworks, engine) {
  artworks.forEach(artwork => {
    artwork.classList.add('auralis-traced-drawing');
    artwork.querySelectorAll('path,circle,rect').forEach(shape => shape.setAttribute('pathLength', '1'));
    engine.add(artwork, (p, reduce) => artwork.style.setProperty('--auralis-drawing', (reduce ? 1 : smooth(p)).toFixed(4)), {start: .94, end: .12});
  });
  return artworks.length;
}

function mountWaterPointer(root, engine) {
  const fine = matchMedia('(hover:hover) and (pointer:fine)'), reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const signal = engine.signal, surfaces = [...root.querySelectorAll('.auralis-botanical-place figure,.auralis-portal-landscape,.auralis-day-atmosphere,.auralis-window,.auralis-leaf-surface,.menu-paper')];
  const touched = new Set(), rings = new Set();
  const enabled = () => fine.matches && !reduced.matches && !document.hidden;
  for (const surface of surfaces) {
    surface.classList.add('auralis-water-surface');
    const move = event => {
      if (!enabled()) return;
      const rect = surface.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / Math.max(1, rect.width)), y = clamp((event.clientY - rect.top) / Math.max(1, rect.height));
      surface.style.setProperty('--auralis-pointer-x', `${(x * 100).toFixed(2)}%`);
      surface.style.setProperty('--auralis-pointer-y', `${(y * 100).toFixed(2)}%`);
      surface.classList.add('auralis-water-engaged'); touched.add(surface);
    };
    const leave = () => surface.classList.remove('auralis-water-engaged');
    surface.addEventListener('pointermove', move, {passive:true, signal});
    surface.addEventListener('pointerleave', leave, {signal});
    surface.addEventListener('pointerdown', event => {
      if (!enabled() || event.button !== 0 || rings.size >= 3) return;
      const rect = surface.getBoundingClientRect(), ring = document.createElement('i');
      ring.className = 'auralis-water-ring'; ring.setAttribute('aria-hidden', 'true');
      ring.style.left = `${(event.clientX - rect.left).toFixed(2)}px`; ring.style.top = `${(event.clientY - rect.top).toFixed(2)}px`;
      surface.append(ring); rings.add(ring);
      const animation = ring.animate([{transform:'translate(-50%,-50%) scale(.2)', opacity:.5}, {transform:'translate(-50%,-50%) scale(1)', opacity:0}], {duration:900,easing:'cubic-bezier(.16,.6,.25,1)'});
      animation.finished.catch(() => {}).finally(() => { rings.delete(ring); ring.remove(); });
    }, {passive:true, signal});
  }
  const reset = () => touched.forEach(surface => surface.classList.remove('auralis-water-engaged'));
  reduced.addEventListener('change', reset, {signal}); fine.addEventListener('change', reset, {signal});
  document.addEventListener('visibilitychange', reset, {signal});
  engine.onDispose(() => { reset(); rings.forEach(ring => { ring.getAnimations().forEach(animation => animation.cancel()); ring.remove(); }); });
}
