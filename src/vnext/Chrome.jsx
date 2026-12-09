import React, { useCallback, useEffect, useRef, useState } from 'react';
import './chrome.css';

const Arrow = ({ dir = 'ne' }) => <span aria-hidden="true">{dir === 'ne' ? '↗' : dir === 'down' ? '↓' : '→'}</span>;

function useScrollState() {
  const [state, setState] = useState({ scrolled: false, hidden: false, progress: 0 });
  useEffect(() => {
    let frame = 0;
    let last = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      const hidden = y > 420 && y > last + 6;
      last = y;
      setState((prev) => {
        const scrolled = y > 24;
        if (prev.scrolled === scrolled && prev.hidden === hidden && Math.abs(prev.progress - progress) < 0.004) return prev;
        return { scrolled, hidden, progress };
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule, { passive: true });
    read();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    };
  }, []);
  return state;
}

export function SiteMark({ compact = false }) {
  return (
    <span className={'vmark' + (compact ? ' is-compact' : '')}>
      <img src="/canvas-mark.png" alt="" width="40" height="40" />
      <span className="vmark-word">
        tervixa <b>canvas</b>
        <small>Independent web studio</small>
      </span>
    </span>
  );
}

export function SiteHeader({ user, admin, current = '/', onOpenSearch }) {
  const { scrolled, hidden, progress } = useScrollState();
  const [menu, setMenu] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const drawerRef = useRef(null);
  const links = [
    ['/work', 'Work'],
    ['/plans', 'Plans'],
    ['/how', 'Process'],
    ['/demo/', 'Demos'],
  ];
  useEffect(() => {
    setMenu(false);
    setDrawer(false);
  }, [current]);
  useEffect(() => {
    const close = (event) => {
      if (event.key === 'Escape') {
        setDrawer(false);
        setMenu(false);
      }
    };
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, []);
  useEffect(() => {
    if (!drawer || !drawerRef.current) return;
    const focusables = drawerRef.current.querySelectorAll('a,button');
    focusables[0]?.focus();
  }, [drawer]);
  const accountHref = user ? (admin ? '#/admin' : '#/workspace') : '#/login';
  return (
    <>
      <header className={'vheader' + (scrolled ? ' is-scrolled' : '') + (hidden && !menu && !drawer ? ' is-hidden' : '')} data-menu={menu || drawer ? 'open' : 'closed'}>
        <a className="vheader-brand" href="#/" aria-label="Tervixa Canvas home">
          <SiteMark />
        </a>
        <nav className="vheader-nav" aria-label="Primary">
          {links.map(([href, label]) => (
            <a key={href} href={'#' + href} aria-current={current === href ? 'page' : undefined}>
              <span>{label}</span>
              {href !== '/demo/' && (
                <span className="vnav-preview" aria-hidden="true">
                  {label === 'Work' ? 'Six selected builds' : label === 'Plans' ? 'From ₹4,999' : label === 'Process' ? 'Five steps, one studio' : 'Nine live examples'}
                </span>
              )}
            </a>
          ))}
        </nav>
        <div className="vheader-actions">
          <button type="button" className="vheader-search" onClick={onOpenSearch} aria-label="Search Canvas (Command K)">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.6-3.6" />
            </svg>
            <kbd>⌘K</kbd>
          </button>
          <a className="vheader-account" href={accountHref}>
            {user ? (admin ? 'Studio' : 'Workspace') : 'Sign in'}
          </a>
          <a className="vbtn is-small is-accent" href={user ? accountHref : '#/signup'} data-magnetic>
            <span>{user ? 'Continue' : 'Start a project'}</span>
            <span className="vbtn-arrow">
              <Arrow />
            </span>
          </a>
          <button type="button" className="vheader-burger" aria-expanded={drawer} aria-controls="canvas-mobile-menu" onClick={() => setDrawer((v) => !v)}>
            <span aria-hidden="true">{drawer ? 'Close' : 'Menu'}</span>
            <i aria-hidden="true" data-open={drawer} />
          </button>
        </div>
        <span className="vheader-progress" style={{ '--sp': progress }} aria-hidden="true" />
      </header>
      <div className="vmobile-drawer" id="canvas-mobile-menu" data-lenis-prevent data-open={drawer} ref={drawerRef} aria-hidden={!drawer}>
        <div className="vmobile-inner">
          <p className="vmono">CANVAS / MENU</p>
          <nav aria-label="Mobile">
            {links.map(([href, label], i) => (
              <a key={href} href={'#' + href} style={{ '--i': i }} aria-current={current === href ? 'page' : undefined}>
                <span>{label}</span>
                <small>{String(i + 1).padStart(2, '0')}</small>
              </a>
            ))}
            <a href={accountHref} style={{ '--i': 4 }}>
              <span>{user ? (admin ? 'Studio' : 'Workspace') : 'Sign in'}</span>
              <small>05</small>
            </a>
          </nav>
          <a className="vbtn is-accent" href={user ? accountHref : '#/signup'}>
            <span>{user ? 'Continue to Canvas' : 'Start a project'}</span>
            <span className="vbtn-arrow">
              <Arrow />
            </span>
          </a>
          <p className="vmobile-note">Website design & development by Hritvik · Coimbatore, India</p>
        </div>
      </div>
    </>
  );
}

export function SiteFooter({ compact = false }) {
  const year = new Date().getFullYear();
  return (
    <footer className="vfooter">
      <div className="vfooter-marquee" aria-hidden="true">
        <div>
          <span>Design</span>
          <i>✳</i>
          <span>Build</span>
          <i>✳</i>
          <span>Launch</span>
          <i>✳</i>
          <span>Care</span>
          <i>✳</i>
          <span>Design</span>
          <i>✳</i>
          <span>Build</span>
          <i>✳</i>
          <span>Launch</span>
          <i>✳</i>
          <span>Care</span>
          <i>✳</i>
        </div>
      </div>
      <div className="vfooter-vwrap vwrap">
        <div className="vfooter-lead">
          <p className="vkicker">
            <i /> The next chapter is yours
          </p>
          <h2>
            Let’s make <em>something matter.</em>
          </h2>
          <div className="vfooter-actions">
            <a className="vbtn is-accent" href="#/signup" data-magnetic>
              <span>Start your project</span>
              <span className="vbtn-arrow">
                <Arrow />
              </span>
            </a>
            <a className="vlink" href="mailto:hritvikkrishnansajeev@gmail.com">
              Say hello to Hritvik <Arrow />
            </a>
          </div>
        </div>
        {!compact && (
          <div className="vfooter-grid">
            <div>
              <p className="vmono">STUDIO</p>
              <a href="#/how">How it works</a>
              <a href="#/plans">Plans & pricing</a>
              <a href="#/work">Selected work</a>
              <a href="#/demo/">Demo collection</a>
            </div>
            <div>
              <p className="vmono">ACCOUNT</p>
              <a href="#/login">Sign in</a>
              <a href="#/signup">Create an account</a>
              <a href="#/workspace">Your workspace</a>
              <a href="#/admin-login">Owner studio</a>
            </div>
            <div>
              <p className="vmono">STUDIO NOTES</p>
              <a href="#/status">Service status</a>
              <a href="#/privacy">Privacy & terms</a>
              <a href="https://tervixa.in/" target="_blank" rel="noreferrer">
                Part of Tervixa <Arrow />
              </a>
              <span className="vfooter-place">Coimbatore, India</span>
            </div>
          </div>
        )}
      </div>
      <div className="vfooter-wordmark" aria-hidden="true">
        <span>CANVAS</span>
      </div>
      <div className="vwrap vfooter-legal">
        <span>© {year} Tervixa Canvas</span>
        <span>Website design & development by Hritvik</span>
        <a href="mailto:hritvikkrishnansajeev@gmail.com">hritvikkrishnansajeev@gmail.com</a>
      </div>
    </footer>
  );
}

export function usePageMeta(title, description) {
  useEffect(() => {
    const previousTitle = document.title;
    if (title) document.title = title;
    let tag = document.querySelector('meta[name="description"]');
    let previousDescription = tag?.getAttribute('content');
    if (description) {
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.append(tag);
        previousDescription = '';
      }
      tag.setAttribute('content', description);
    }
    return () => {
      document.title = previousTitle;
      if (tag && previousDescription != null) tag.setAttribute('content', previousDescription);
    };
  }, [title, description]);
}

export function AmbientCursor() {
  const ref = useRef(null);
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0, frame: 0, active: false });
  const onMove = useCallback((event) => {
    const s = state.current;
    s.tx = event.clientX;
    s.ty = event.clientY;
    if (!s.active) {
      s.active = true;
      ref.current?.setAttribute('data-visible', 'true');
    }
    const target = event.target instanceof Element ? event.target.closest('a,button,[data-cursor]') : null;
    ref.current?.setAttribute('data-action', target ? 'true' : 'false');
    if (!s.frame) s.frame = requestAnimationFrame(tick);
  }, []);
  const tick = useCallback(() => {
    const s = state.current;
    const node = ref.current;
    s.frame = 0;
    if (!node) return;
    s.x += (s.tx - s.x) * 0.2;
    s.y += (s.ty - s.y) * 0.2;
    node.style.setProperty('--cx', s.x.toFixed(1) + 'px');
    node.style.setProperty('--cy', s.y.toFixed(1) + 'px');
    if (Math.abs(s.tx - s.x) > 0.4 || Math.abs(s.ty - s.y) > 0.4) s.frame = requestAnimationFrame(tick);
  }, []);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', () => ref.current?.removeAttribute('data-visible'));
    return () => {
      removeEventListener('pointermove', onMove);
      cancelAnimationFrame(state.current.frame);
    };
  }, [onMove]);
  return (
    <div className="vcursor" ref={ref} aria-hidden="true">
      <i />
      <b />
    </div>
  );
}
