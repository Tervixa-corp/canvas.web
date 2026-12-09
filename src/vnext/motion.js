// Shared, dependency-light motion utilities for the Canvas public site.
// Everything here is opt-in, cancels itself and stops work while the tab is hidden.
import {useEffect} from 'react';

export const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// One smooth-scroll instance for the whole app. The console scrolls natively:
// nested scrollers, tables and text fields behave predictably that way.
let smooth = null;
export function loadLenis(enabled = true) {
  if (!enabled || reducedMotion()) {
    smooth?.destroy();
    smooth = null;
    return () => {};
  }
  let frame = 0;
  let alive = true;
  let cancelled = false;
  import('lenis').then(({ default: Lenis }) => {
    if (cancelled || smooth) return;
    const lenis = smooth = new Lenis({ lerp: 0.085, wheelMultiplier: 1, touchMultiplier: 1.6, smoothWheel: true, syncTouch: false });
    const raf = (time) => {
      if (!alive) return;
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
  }).catch(() => {});
  return () => {
    cancelled = true;
    alive = false;
    cancelAnimationFrame(frame);
    if (smooth) {
      smooth.destroy();
      smooth = null;
    }
  };
}

/**
 * One requestAnimationFrame loop drives every scroll scene on the page.
 * Each `[data-scene]` element receives `--p` (0 → 1) and optional `--b` (0 → 1 bookend).
 * Nothing is written unless the value changes, and nothing runs while off-screen.
 */
export function useScrollScenes(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return;
    const scenes = [...root.querySelectorAll('[data-scene]')].map((el) => ({
      el,
      type: el.dataset.scene,
      top: 0,
      height: 0,
      varName: el.dataset.sceneVar || '--p',
      measured: false,
    }));
    if (!scenes.length) return;
    let frame = 0;
    let dirty = true;
    let visible = true;
    const cache = new WeakMap();
    const put = (el, name, value) => {
      let map = cache.get(el);
      if (!map) cache.set(el, (map = new Map()));
      if (map.get(name) === value) return;
      map.set(name, value);
      el.style.setProperty(name, value);
    };
    const measure = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      for (const scene of scenes) {
        const box = scene.el.getBoundingClientRect();
        scene.top = y + box.top;
        scene.height = box.height;
        scene.measured = true;
        scene.pinned = scene.el.hasAttribute('data-pinned');
        scene.vh = vh;
      }
      dirty = false;
    };
    const paint = () => {
      frame = 0;
      if (!visible || document.hidden) return;
      if (dirty) measure();
      const y = window.scrollY;
      const vh = window.innerHeight;
      for (const scene of scenes) {
        const { top, height } = scene;
        if (top - y > vh * 1.35 || top + height - y < -vh * 0.35) continue;
        const p = scene.pinned
          ? clamp((y - top) / Math.max(1, height - vh))
          : clamp((vh * 0.92 - (top - y)) / Math.max(1, height + vh * 0.42));
        put(scene.el, scene.varName, p.toFixed(4));
        if (scene.el.dataset.sceneOut) put(scene.el, '--out', (1 - clamp(p * 1.12 - 0.06)).toFixed(4));
      }
    };
    const schedule = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(paint);
    };
    const resize = () => {
      dirty = true;
      schedule();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) schedule();
      },
      { rootMargin: '220px 0px' }
    );
    observer.observe(root);
    const ro = new ResizeObserver(resize);
    scenes.forEach((scene) => ro.observe(scene.el));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', schedule);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', schedule);
      scenes.forEach((scene) => {
        scene.el.style.removeProperty(scene.varName);
        scene.el.style.removeProperty('--out');
      });
    };
  }, [rootRef]);
}

/** Subtle pointer parallax on a container: sets --mx / --my in a -1…1 range. */
export function usePointerParallax(ref, selector = '[data-tilt]') {
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    let frame = 0;
    let target = null;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      if (!target) return;
      target.style.setProperty('--mx', x.toFixed(3));
      target.style.setProperty('--my', y.toFixed(3));
    };
    const move = (event) => {
      const next = event.target instanceof Element ? event.target.closest(selector) : null;
      if (next !== target) {
        if (target) target.removeAttribute('data-tilting');
        target = next;
        if (target) target.setAttribute('data-tilting', '');
      }
      if (!target) return;
      const box = target.getBoundingClientRect();
      x = clamp(((event.clientX - box.left) / box.width) * 2 - 1, -1, 1);
      y = clamp(((event.clientY - box.top) / box.height) * 2 - 1, -1, 1);
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => {
      if (target) {
        target.style.removeProperty('--mx');
        target.style.removeProperty('--my');
        target.removeAttribute('data-tilting');
      }
      target = null;
    };
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave, { passive: true });
    window.addEventListener('scroll', leave, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', leave);
      leave();
    };
  }, [ref, selector]);
}

/** Magnetic hover for buttons: nudges a control toward the cursor by a few pixels. */
export function useMagnetic(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion() || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const cleanups = [];
    root.querySelectorAll('[data-magnetic]').forEach((el) => {
      let frame = 0;
      let tx = 0;
      let ty = 0;
      let cx = 0;
      let cy = 0;
      const paint = () => {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        el.style.setProperty('--mag-x', cx.toFixed(2) + 'px');
        el.style.setProperty('--mag-y', cy.toFixed(2) + 'px');
        frame = Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2 ? requestAnimationFrame(paint) : 0;
      };
      const start = () => {
        if (!frame) frame = requestAnimationFrame(paint);
      };
      const move = (event) => {
        const box = el.getBoundingClientRect();
        tx = ((event.clientX - box.left) / box.width - 0.5) * 14;
        ty = ((event.clientY - box.top) / box.height - 0.5) * 10;
        start();
      };
      const leave = () => {
        tx = 0;
        ty = 0;
        start();
      };
      el.addEventListener('pointermove', move, { passive: true });
      el.addEventListener('pointerleave', leave, { passive: true });
      cleanups.push(() => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
        cancelAnimationFrame(frame);
        el.style.removeProperty('--mag-x');
        el.style.removeProperty('--mag-y');
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, [rootRef]);
}

/** Reveals `[data-rise]` elements once, in document order. Content is visible if JS or IO fails. */
export function useRiseIn(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = [...root.querySelectorAll('[data-rise]')];
    if (!nodes.length) return;
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.setAttribute('data-risen', ''));
      return;
    }
    nodes.forEach((node) => node.setAttribute('data-armed', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target;
          observer.unobserve(node);
          const siblings = [...(node.parentElement?.children || [])].filter((child) => child.hasAttribute('data-rise') && !child.hasAttribute('data-risen'));
          const order = Math.max(0, siblings.indexOf(node));
          node.style.setProperty('--rise-delay', Math.min(order, 7) * 70 + 'ms');
          node.setAttribute('data-risen', '');
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [rootRef]);
}

/** Contact sheet of small decorative frames that react to scroll position. */
export function useSpotlight(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const move = (event) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', ((event.clientX - box.left) / box.width * 100).toFixed(2) + '%');
      el.style.setProperty('--spot-y', ((event.clientY - box.top) / box.height * 100).toFixed(2) + '%');
    };
    el.addEventListener('pointermove', move, { passive: true });
    return () => el.removeEventListener('pointermove', move);
  }, [ref]);
}
