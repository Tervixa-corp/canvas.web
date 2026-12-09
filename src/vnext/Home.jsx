import React, { useEffect, useRef, useState } from 'react';
import './tokens.css';
import './auth.css';
import './legal.css';
import { SiteFooter } from './Chrome';
import { HeroScene } from './hero';
import { StudioStatement, Craft, Collection, Pricing, Process, AiInvitation, Faq, PreviewRail } from './sections';
import { loadLenis, useScrollScenes, usePointerParallax, useMagnetic, useRiseIn } from './motion';

export function Home({ onOpenSearch }) {
  const root = useRef(null);
  useScrollScenes(root);
  usePointerParallax(root);
  useMagnetic(root);
  useRiseIn(root);
  useEffect(() => {
    document.documentElement.setAttribute('data-canvas-theme', 'atelier');
    return () => document.documentElement.removeAttribute('data-canvas-theme');
  }, []);
  useEffect(() => loadLenis(), []);
  return (
    <div className="canvas-home" ref={root}>
      <HeroScene onOpenSearch={onOpenSearch} />
      <StudioStatement />
      <Craft />
      <Collection />
      <Pricing />
      <Process />
      <AiInvitation />
      <Faq />
      <PreviewRail />
      <SiteFooter />
    </div>
  );
}

/** Renders the public route shell: chrome is mounted by App, this just holds the page. */
export function PublicShell({ children }) {
  return <div className="canvas-public">{children}</div>;
}

export function useIsomorphicHash() {
  const [hash, setHash] = useState(() => location.hash.slice(1) || '/');
  useEffect(() => {
    const change = () => setHash(location.hash.slice(1) || '/');
    addEventListener('hashchange', change);
    return () => removeEventListener('hashchange', change);
  }, []);
  return hash;
}
