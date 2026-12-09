import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import './hero.css';

const Canvas3DScene = lazy(() => import('./Canvas3D'));

const CHAPTERS = [
  {
    id: 'brief',
    index: '01',
    eyebrow: 'The brief',
    title: ['A studio that thinks', 'in pages, not pixels.'],
    copy: 'Canvas is the independent web practice of Hritvik — one person, one conversation, and a website that sounds like you. Nothing templated. Nothing borrowed.',
    points: ['Human design', 'Direct conversation', 'Included care'],
  },
  {
    id: 'form',
    index: '02',
    eyebrow: 'The form',
    title: ['Structure first.', 'Decoration never.'],
    copy: 'Every project starts with a grid, a rhythm and a reason. Typography carries the brand; motion explains the idea instead of dressing it.',
    points: ['Design system', 'Art direction', 'Motion study'],
  },
  {
    id: 'build',
    index: '03',
    eyebrow: 'The build',
    title: ['Engineered to feel', 'effortless.'],
    copy: 'Hand-built front ends, considered performance budgets and real accessibility. When your scope calls for it, a connected backend with accounts and payments.',
    points: ['Responsive build', 'Connected features', 'Performance'],
  },
  {
    id: 'launch',
    index: '04',
    eyebrow: 'The launch',
    title: ['Live, then looked', 'after.'],
    copy: 'Publishing, domains and HTTPS are set up before launch day. Care begins the moment your website goes live — 30, 90 or 180 days, depending on your plan.',
    points: ['Free Canvas link', 'Domain connection', 'Launch care'],
  },
];

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function useHeroProgress(ref) {
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [chapter, setChapter] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let active = true;
    const paint = () => {
      frame = 0;
      if (!active) return;
      const box = el.getBoundingClientRect();
      const span = Math.max(1, box.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -box.top / span));
      progress.current = p;
      el.style.setProperty('--hero-p', p.toFixed(4));
      const next = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length * 0.999));
      setChapter((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (!frame && active && !document.hidden) frame = requestAnimationFrame(paint);
    };
    const move = (event) => {
      if (event.pointerType === 'touch') return;
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule, { passive: true });
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('visibilitychange', schedule);
    paint();
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [ref]);
  return { progress, pointer, chapter };
}

export function HeroScene({ onOpenSearch }) {
  const hero = useRef(null);
  const { progress, pointer, chapter } = useHeroProgress(hero);
  const [gl, setGl] = useState(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    if (!detectWebGL() || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setGl(false);
      return;
    }
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 900));
    idle(() => setGl(true));
    return () => cancelAnimationFrame(0);
  }, []);
  useEffect(() => {
    const el = hero.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => setInView(entries[0].isIntersecting), { rootMargin: '120px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const chapterData = CHAPTERS[chapter];
  const scrollTo = (target) => {
    const node = document.querySelector(target);
    node?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <section className="vhero" ref={hero} data-scene="hero" aria-labelledby="vhero-title">
      <div className="vhero-stage">
        <div className="vhero-grid" aria-hidden="true" />
        <div className="vhero-glow" aria-hidden="true" />
        <div className="vhero-canvas" aria-hidden="true" data-fallback={gl === false ? 'true' : 'false'}>
          {gl ? (
            <Suspense fallback={null}>
              <Canvas3DScene progress={progress} pointer={pointer} active={inView} />
            </Suspense>
          ) : (
            <div className="vhero-sculpture" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => (
                <i key={i} style={{ '--i': i }} />
              ))}
              <b />
            </div>
          )}
        </div>
        <div className="vhero-inner vwrap">
          <div className="vhero-copy">
            <p className="vkicker">
              <i /> Independent web studio · by Hritvik
            </p>
            <h1 id="vhero-title">
              <span className="vhero-line">
                <span>Websites with</span>
              </span>
              <span className="vhero-line">
                <span>
                  a point of <em>view.</em>
                </span>
              </span>
            </h1>
            <p className="vhero-lede">
              Design, code and care for businesses that want to be remembered — built one project at a time, from <b>₹4,999</b>.
            </p>
            <div className="vhero-actions">
              <a className="vbtn is-accent" href="#/signup" data-magnetic>
                <span>Start a project</span>
                <span className="vbtn-arrow" aria-hidden="true">↗</span>
              </a>
              <button type="button" className="vbtn is-ghost" onClick={() => scrollTo('[data-scene="statement"]')} data-magnetic>
                <span>Walk through the story</span>
                <span className="vbtn-arrow" aria-hidden="true">↓</span>
              </button>
            </div>
            <dl className="vhero-facts">
              <div>
                <dt>9</dt>
                <dd>example builds</dd>
              </div>
              <div>
                <dt>₹4,999</dt>
                <dd>first plan</dd>
              </div>
              <div>
                <dt>30–180</dt>
                <dd>days of care</dd>
              </div>
            </dl>
          </div>
          <div className="vhero-chapter" data-chapter={chapterData.id}>
            <div className="vhero-chapter-nav" role="tablist" aria-label="Story chapters">
              {CHAPTERS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === chapter}
                  className={i === chapter ? 'is-active' : ''}
                  onClick={() => {
                    const target = i / CHAPTERS.length + 0.02;
                    const el = hero.current;
                    const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
                    const span = el ? el.offsetHeight - window.innerHeight : 0;
                    window.scrollTo({ top: top + span * target, behavior: 'smooth' });
                  }}
                >
                  <span>{item.index}</span>
                  <i aria-hidden="true" />
                  <small>{item.eyebrow}</small>
                </button>
              ))}
            </div>
            <div className="vhero-chapter-copy" key={chapterData.id}>
              <p className="vmono">
                Chapter {chapterData.index} / 04 — {chapterData.eyebrow}
              </p>
              <h2>
                {chapterData.title[0]}
                <br />
                <em>{chapterData.title[1]}</em>
              </h2>
              <p>{chapterData.copy}</p>
              <ul>
                {chapterData.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="vhero-foot vwrap">
          <button type="button" className="vhero-scroll" onClick={() => scrollTo('[data-scene="statement"]')} aria-label="Scroll to the story">
            <span className="vhero-scroll-track" aria-hidden="true">
              <i />
            </span>
            Scroll to explore
          </button>
          <span className="vhero-coords vmono">11.0168° N / 76.9558° E — Coimbatore, IN</span>
          <button type="button" className="vhero-kbd vmono" onClick={onOpenSearch}>
            <kbd>⌘K</kbd> search Canvas
          </button>
        </div>
      </div>
    </section>
  );
}

export function useChapterCount() {
  return useMemo(() => CHAPTERS.length, []);
}
