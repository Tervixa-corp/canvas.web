/* Native scroll story, kinetic navigation and typography. Shared by the public
   sites and Canvas premium demos. Each Pages project has its own copy. */
const clamp = value => Math.max(0, Math.min(1, value));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = () => matchMedia('(max-width: 640px)').matches;
const chapterAt = progress => progress < .32 ? 0 : progress < .68 ? 1 : 2;
const chapterPositions = [0, .49, .9];
const captureWords = text => text.split(/(\s+)/u).filter(Boolean);

export function storyProgress(section, stage) {
  const top = parseFloat(getComputedStyle(stage).top) || 0;
  return clamp((top - section.getBoundingClientRect().top) / Math.max(1, section.offsetHeight - stage.offsetHeight));
}

const descriptions = {
  canvas: ['From first thought to first visit', 'Follow a brief from an idea to a working site.', 'Brief|What should someone know, feel or do when they arrive?', 'Structure|Pages, hierarchy and the moments that bring them together.', 'Live preview|A real design, ready to explore.'],
  corp: ['One idea. Three disciplines.', 'Follow the route from an initial question to the right people.', 'Idea|Begin with what you want to make possible.', 'Disciplines|Canvas, Forge and Creative give the idea different ways to take shape.', 'Connections|Explore the people and work behind each route.'],
  forge: ['From brief to release', 'See how the parts of a project fit together.', 'Design|Turn the brief into a plan someone can use.', 'Build & review|Connect the working pieces and check them together.', 'Release|Ship a useful product and know what comes next.'],
  wave: ['The shape of listening', 'Follow the pulse into the real Wave Muzix interface.', 'Pulse|Every listening session starts with a discovery.', 'Player|Give the track and its controls room to breathe.', 'Library|Keep the music you come back to in one place.'],
  atlas: ['Before you board', 'Follow a trip from the first route to a ready itinerary.', 'Route|Choose a direction and see the journey take shape.', 'Departure|The journey moves from the map to the window.', 'Itinerary|Bring the flight and stay together in one plan.'],
  auralis: ['The approach', 'Follow a slower path through the landscape.', 'Forest|Leave the road and enter the trees.', 'Water|Find the quieter rhythm of the shore.', 'Retreat|Continue into the meadow and plan a stay.'],
  veloce: ['Anatomy of the VX–01', 'Trace the silhouette, scan the form, and see the finish.', 'Silhouette|Read the roofline and stance as the shape emerges.', 'Design scan|A stylized X-ray traces the exterior surfaces.', 'VX–01|Return to the finished form before configuring your own.'],
  ora: ['Inside the Meridian', 'Follow a timepiece from finished form to construction and back.', 'Meridian|Start with the finished timepiece.', 'Construction|Separate the case, dial, hands and bracelet in an illustrated study.', 'Reassembled|See the live mechanism and select its details below.'],
  aether: ['From the water to your door', 'Trace the site from its shoreline to the residences.', 'Waterfront|Arrive on the edge of the water.', 'Tide & Grove|See the two residences as distinct addresses.', 'Terrace|Continue to the terraces and choose a floor on the masterplan.'],
};
const esc = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);

export function storyMarkup(id, base = '/story-media') {
  const [title, description, ...parts] = descriptions[id];
  const chapters = parts.map(part => part.split('|'));
  return `<section class="tx-story" data-story-film="${id}" data-story-base="${base}" aria-labelledby="tx-story-title">
    <div class="tx-story-stage" data-pin-stage>
      <div class="tx-story-grid">
        <div class="tx-story-intro"><p class="tx-story-kicker"><i></i> SCROLL FILM <span> / </span> ${id.toUpperCase()}</p><h2 id="tx-story-title">${esc(title)}</h2><p>${esc(description)}</p></div>
        <div class="tx-story-art">
          <picture class="tx-story-poster" aria-hidden="true"><source media="(max-width:640px)" srcset="${base}/${id}-phone.webp"><img src="${base}/${id}-desktop.webp" alt="" loading="lazy" decoding="async" width="1152" height="648"></picture>
          <video class="tx-story-video" muted playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>
          <div class="tx-story-cross" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        </div>
        <ol class="tx-story-chapters" aria-label="Film chapters">${chapters.map(([label,copy],i)=>`<li><button type="button" data-story-chapter="${i}" aria-current="${i===0?'step':'false'}"><span class="tx-story-number">0${i+1}</span><span>${esc(label)}</span></button><p>${esc(copy)}</p></li>`).join('')}</ol>
        <div class="tx-story-progress" aria-hidden="true"><span></span></div>
      </div>
    </div>
  </section>`;
}

export function mountPublicStory(root, {director} = {}) {
  if (!root) return () => {};
  const lifetime = new AbortController();
  const {signal} = lifetime;
  const listen = (node, type, fn, opts = {}) => node?.addEventListener?.(type, fn, {...opts,signal});
  const section = root.querySelector('[data-story-film]');
  const wordScenes = [...root.querySelectorAll('[data-story-words]')].map(el => {
    const words = [...el.querySelectorAll('[data-story-word],.ch-word')];
    return {el,words};
  }).filter(({words})=>words.length);
  const stage = section?.querySelector('.tx-story-stage');
  const video = section?.querySelector('video');
  const chapters = [...section?.querySelectorAll('[data-story-chapter]') || []];
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const mobilePreference = matchMedia('(max-width: 640px)');
  const connection = navigator.connection;
  let frame = 0, timer = 0, videoFrame = 0, wanted = 0, lastTime = -1, near = false, active = false, failed = false, rendition = '';
  let oldChapter = -1;
  const saveData = () => connection?.saveData === true;
  const permitted = () => !!video && !motionPreference.matches && !saveData() && !failed;

  function show(progress) {
    if (!section) return;
    section.style.setProperty('--tx-p', progress.toFixed(4));
    const chapter = chapterAt(progress);
    if (chapter === oldChapter) return;
    oldChapter = chapter;
    section.dataset.storyActive = String(chapter);
    chapters.forEach((button,index) => button.setAttribute('aria-current', index===chapter?'step':'false'));
  }
  function cancelMedia() {
    clearTimeout(timer);
    if (videoFrame && video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(videoFrame);
    videoFrame = 0;
  }
  function fallback() {
    if (!video || failed) return;
    failed = true; active = false;
    cancelMedia();
    section.dataset.storyState = 'poster';
    section.setAttribute('data-story-failed','');
    video.removeAttribute('src'); video.load();
    show(wanted);
    director?.refresh?.();
  }
  function pump() {
    if (!active || !permitted() || !near || !video?.duration || video.seeking || document.hidden) return;
    const time = Math.min(video.duration - .042, Math.round(wanted * (video.duration - .042) * 24) / 24);
    if (!Number.isFinite(time)) return;
    if (Math.abs(time - video.currentTime) < .018) {
      show(wanted);
      if (video.readyState >= 2) { clearTimeout(timer); section.dataset.storyState = 'ready'; }
      return;
    }
    if (Math.abs(lastTime - time) < .015) return;
    lastTime = time;
    try { video.currentTime = time; } catch { fallback(); }
  }
  function syncVideo() {
    if (!permitted() || !near || !video) return;
    const next = narrow()?'phone':'desktop';
    if (active && next===rendition) return;
    cancelMedia();
    active = true; rendition = next; lastTime = -1;
    video.muted = true;
    section.dataset.storyState = 'loading';
    video.preload = 'auto';
    video.src = `${section.dataset.storyBase}/${section.dataset.storyFilm}-${next}.mp4`;
    video.load();
    timer = setTimeout(fallback, 9000);
  }
  function paintWords({words}, progress) {
    const value = progress * (words.length+.8);
    words.forEach((word, index) => {
      const lit = motionPreference.matches ? 1 : clamp((value-index)/1.6);
      const ink = Math.round(152+93*lit);
      const color = `rgb(${ink} ${ink} ${ink})`;
      if (word.dataset.storyTone !== String(ink)) {
        word.dataset.storyTone=String(ink);
        word.style.color=color;
      }
    });
  }
  function tick() {
    frame = 0;
    if (document.hidden || signal.aborted) return;
    if (stage && !director) {
      const bounds = section.getBoundingClientRect();
      if (bounds.bottom >= 0 && bounds.top <= innerHeight) {
        wanted = storyProgress(section, stage);
        if (section.dataset.storyState !== 'ready') show(wanted);
        pump();
      }
    }
    if (!director) for (const scene of wordScenes) {
      const bounds = scene.el.getBoundingClientRect();
      if (bounds.top < innerHeight*1.05 && bounds.bottom > -innerHeight*.1)
        paintWords(scene,clamp((innerHeight*.87-bounds.top)/(innerHeight*.55+bounds.height*.35)));
    }
  }
  function requestTick() {
    if (!frame && !document.hidden && !signal.aborted) frame = requestAnimationFrame(tick);
  }
  function mediaPreference() {
    if (!section) return;
    section.toggleAttribute('data-story-static', !permitted());
    if (!permitted()) {
      active=false; cancelMedia();
      if (video.hasAttribute('src')) { video.removeAttribute('src'); video.load(); }
      section.dataset.storyState='poster';
      show(wanted);
    } else {
      syncVideo();
    }
    director?.refresh?.();
    requestTick();
  }
  let warmth, headerWatch;
  if (section) {
    section.dataset.storyEnhanced = '';
    if (!director && 'ResizeObserver' in window) {
      const header=document.querySelector('.public-header-shell,body>header,.site-header');
      if (header) {
        headerWatch=new ResizeObserver(()=>{
          section.style.setProperty('--tx-header',`${Math.min(125,Math.ceil(header.getBoundingClientRect().height))}px`);
          requestTick();
        });
        headerWatch.observe(header);
      }
    }
    if ('IntersectionObserver' in window) {
      warmth = new IntersectionObserver(([entry]) => {
        near = entry.isIntersecting;
        if (near) { syncVideo(); requestTick(); pump(); }
        else video.pause();
      },{rootMargin:'320px 0px'});
      warmth.observe(section);
    } else { near = true; syncVideo(); }
    listen(video,'loadedmetadata',pump);
    listen(video,'loadeddata',() => {
      if (!active) return;
      clearTimeout(timer);
      section.dataset.storyState='ready';
      if (!video.seeking) show(video.currentTime/Math.max(.01,video.duration-.042));
      pump();
    });
    listen(video,'seeked',() => {
      if (!active || !Number.isFinite(video.duration)) return;
      show(clamp(video.currentTime/Math.max(.01,video.duration-.042)));
      pump();
    });
    listen(video,'error',() => { if (active) fallback(); });
    if (video.requestVideoFrameCallback) {
      const onFrame = (_,meta) => {
        if (signal.aborted || !active) { videoFrame=0; return; }
        section.style.setProperty('--tx-frame', String(meta.mediaTime));
        videoFrame=video.requestVideoFrameCallback(onFrame);
      };
      listen(video,'loadeddata',() => { if (active && !videoFrame) videoFrame=video.requestVideoFrameCallback(onFrame); });
    }
    chapters.forEach((button,index) => listen(button,'click', () => {
      if (!permitted()) { wanted=chapterPositions[index]; show(wanted); return; }
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const from = scrollY + section.getBoundingClientRect().top - top;
      scrollTo({top:from + chapterPositions[index]*(section.offsetHeight-stage.offsetHeight),behavior:'smooth'});
    }));
    listen(mobilePreference,'change',syncVideo);
    listen(connection,'change',mediaPreference);
    mediaPreference();
    if (director) director.add(section,(progress,quiet) => {
      if (quiet || section.hasAttribute('data-story-static')) return;
      wanted=progress;
      if (section.dataset.storyState !== 'ready') show(wanted);
      pump();
    },{pin:true});
  }
  if (director) wordScenes.forEach(scene => director.add(scene.el, p=>paintWords(scene,p)));
  else {
    listen(window,'scroll',requestTick,{passive:true});
    listen(window,'resize',requestTick,{passive:true});
    listen(document,'visibilitychange',requestTick);
  }
  listen(motionPreference,'change',mediaPreference);
  requestTick();
  const dispose = () => {
    lifetime.abort();
    warmth?.disconnect();
    headerWatch?.disconnect();
    cancelAnimationFrame(frame);
    cancelMedia();
    if (video?.hasAttribute('src')) { video.pause(); video.removeAttribute('src'); video.load(); }
  };
  director?.onDispose(dispose);
  return dispose;
}

const typeSelector = 'h1,h2,.tx-glow';
export function mountStoryTypography(root,{split=true}={}) {
  if (!root || !('IntersectionObserver' in window)) return () => {};
  const done = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (done.has(target) || reduced()) continue;
      done.add(target);
      const glow=target.classList.contains('tx-glow');
      const layers=[...target.querySelectorAll('.cx-title-line>span,.tx-type-line')];
      const words = split && !target.querySelector('a,button,canvas,svg,input,[data-story-word],.ch-word') ? splitWords(target,glow) : layers.length>1?layers:[target];
      const interval = glow?18:25;
      words.forEach((word,index)=>{
        const first=glow?{opacity:.61,filter:'brightness(2)',textShadow:'0 0 16px currentColor',translate:'0 3px'}:{opacity:.82,filter:'blur(3px)',translate:'0 9px'};
        word.animate([first,{opacity:1,filter:'none',textShadow:'none',translate:'0 0'}],
          {duration:glow?460:365,delay:Math.min(index,13)*interval,easing:'cubic-bezier(.21,.68,.28,1)'});
      });
    }
  },{threshold:.18});
  const refresh = () => root.querySelectorAll(typeSelector).forEach(node=>{
    if (split&&node.closest('#forge-creative-root')) return;
    if (!node.closest('dialog,.tx-story-chapters,[hidden],[aria-hidden="true"],[data-story-words]') && !done.has(node)) observer.observe(node);
  });
  refresh();
  return () => observer.disconnect();
}

function splitWords(node,characters) {
  if (node.querySelector('.tx-letter')) return [...node.querySelectorAll('.tx-letter')];
  const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
  const nodes=[]; const spans=[];
  while(walker.nextNode()) nodes.push(walker.currentNode);
  for (const text of nodes) {
    const fragment=document.createDocumentFragment();
    captureWords(text.data).forEach(word=>{
      if (/^\s+$/u.test(word)) { fragment.append(word); return; }
      const hold=document.createElement('span');
      hold.className='tx-type-word';
      if (characters) {
        for (const letter of [...word]) {
          const span=document.createElement('span');
          span.className='tx-letter'; span.textContent=letter; hold.append(span); spans.push(span);
        }
      } else { hold.classList.add('tx-letter'); hold.textContent=word; spans.push(hold); }
      fragment.append(hold);
    });
    text.replaceWith(fragment);
  }
  return spans;
}

export function markStoryWords(element) {
  if (!element) return;
  element.dataset.storyWords='';
  if (element.querySelector('[data-story-word],.ch-word')) return;
  const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
  const nodes=[];
  while(walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const fragment=document.createDocumentFragment();
    for (const part of captureWords(node.data)) {
      if (/^\s+$/u.test(part)) fragment.append(part);
      else {
        const word=document.createElement('span');
        word.dataset.storyWord=''; word.textContent=part; fragment.append(word);
      }
    }
    node.replaceWith(fragment);
  }
}

const icon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>';
let menuId=0;
export function mountKineticNavigation(header, {mode='gate',nav,trigger,label='Site navigation'}={}) {
  if (!header || header.querySelector('[data-tx-menu-trigger]') || !('showModal' in HTMLDialogElement.prototype)) return () => {};
  const menus=nav ? (Array.isArray(nav)?nav:[nav]) : [...header.querySelectorAll('nav')];
  const links=[];
  for (const menu of menus) for (const a of menu.querySelectorAll('a[href]')) {
    const text=(a.getAttribute('aria-label')||a.textContent).trim().replace(/\s+/g,' ');
    if (!text || !a.getAttribute('href') || links.some(item=>item.href===a.href)) continue;
    links.push({href:a.href,text,current:a.getAttribute('aria-current'),target:a.target});
  }
  if (!links.length) return () => {};
  const life=new AbortController();
  const {signal}=life;
  const button=document.createElement('button');
  button.type='button'; button.className='tx-menu-trigger';
  button.dataset.txMenuTrigger='';
  button.innerHTML=icon+'<span>Menu</span>';
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-expanded','false');
  const dialog=document.createElement('dialog');
  dialog.id=`tx-menu-${++menuId}`;
  dialog.className=`tx-menu-dialog tx-menu-${mode}`;
  dialog.setAttribute('aria-label',label);
  button.setAttribute('aria-controls',dialog.id);
  const list=links.map(({href,text,current,target},i)=>{
    const angle=(i/links.length*2*Math.PI)-Math.PI/2;
    return `<li style="--tx-i:${i};--tx-x:${(Math.cos(angle)*183).toFixed(1)}px;--tx-y:${(Math.sin(angle)*157).toFixed(1)}px"><a href="${esc(href)}"${current?` aria-current="${esc(current)}"`:''}${target==='_blank'?' target="_blank" rel="noopener noreferrer"':''}><small aria-hidden="true">${String(i+1).padStart(2,'0')}</small><span>${esc(text)}</span><b aria-hidden="true">↗</b></a></li>`;
  }).join('');
  dialog.innerHTML=`<div class="tx-menu-sheet"><p class="tx-menu-label">${esc(label)}</p><button type="button" class="tx-menu-close" aria-label="Close navigation"><span aria-hidden="true">×</span></button><nav aria-label="${esc(label)}"><ul>${list}</ul></nav></div>`;
  const close=dialog.querySelector('.tx-menu-close');
  const existing = trigger || header.querySelector('[data-menu-toggle],[data-menu],.menu-toggle,.menu-button,.nav-toggle,.mobile-nav-toggle,.mobile-menu-toggle');
  if (existing) {
    existing.dataset.txMenuReplaced='';
    existing.insertAdjacentElement('afterend',button);
  } else (menus[0]?.parentElement || header).append(button);
  document.body.append(dialog);
  header.dataset.txNav='';
  let pending=0,disposed=false;
  const revert=()=>{
    clearTimeout(pending); pending=0;
    if (dialog.open) dialog.close();
    dialog.removeAttribute('data-leaving');
    document.documentElement.classList.remove('tx-menu-open');
    button.setAttribute('aria-expanded','false');
    if (!disposed && button.isConnected) button.focus({preventScroll:true});
  };
  const dismiss = (animate=true) => {
    if (!dialog.open) return;
    if (!animate || reduced()) {revert();return;}
    dialog.dataset.leaving='';
    clearTimeout(pending);
    pending=setTimeout(revert,180);
  };
  button.addEventListener('click',()=>{
    dialog.showModal();
    document.documentElement.classList.add('tx-menu-open');
    button.setAttribute('aria-expanded','true');
    close.focus({preventScroll:true});
  },{signal});
  close.addEventListener('click',()=>dismiss(),{signal});
  dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss();},{signal});
  dialog.addEventListener('click',e=>{
    if (e.target===dialog) dismiss();
    if (e.target.closest('a')) dismiss(false);
  },{signal});
  window.addEventListener('hashchange',()=>dismiss(false),{signal});
  return ()=>{
    disposed=true; revert(); life.abort();
    button.remove(); dialog.remove();
    delete header.dataset.txNav;
    if (existing) delete existing.dataset.txMenuReplaced;
  };
}
