// Standalone preview entry for design review only (not part of the production app).
// Served at /preview.html by the dev server. It mounts the new public site chrome
// and pages without requiring Supabase credentials.
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SiteHeader, AmbientCursor } from './Chrome';
import { CommandPalette } from './CommandPalette';
import './tokens.css';
import './chrome.css';

const Home = lazy(() => import('./Home').then((module) => ({ default: module.Home })));
const WorkPage = lazy(() => import('./pages/Inner').then((module) => ({ default: module.WorkPage })));
const PlansPage = lazy(() => import('./pages/Inner').then((module) => ({ default: module.PlansPage })));
const HowPage = lazy(() => import('./pages/Inner').then((module) => ({ default: module.HowPage })));
const DemosPage = lazy(() => import('./pages/Inner').then((module) => ({ default: module.DemosPage })));

const PAGES = {
  '/': Home,
  '/work': WorkPage,
  '/plans': PlansPage,
  '/how': HowPage,
  '/demos': DemosPage,
};

function PreviewApp() {
  const [path, setPath] = useState(() => location.hash.slice(1).split('?')[0] || '/');
  const [search, setSearch] = useState(false);
  useEffect(() => {
    const change = () => {
      setPath(location.hash.slice(1).split('?')[0] || '/');
      window.scrollTo(0, 0);
    };
    addEventListener('hashchange', change);
    return () => removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    const key = (event) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setSearch(true);
      }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  const Page = PAGES[path] || Home;
  return (
    <div className="canvas-public canvas-preview-root">
      <AmbientCursor />
      <SiteHeader current={path} onOpenSearch={() => setSearch(true)} />
      <main>
        <Suspense fallback={<div className="vwrap" style={{ padding: '160px 0', color: '#cfc9bd', fontFamily: 'monospace', fontSize: 12, letterSpacing: '.16em' }}>LOADING THE CANVAS STORY…</div>}>
          <Page onOpenSearch={() => setSearch(true)} />
        </Suspense>
      </main>
      <CommandPalette open={search} onClose={() => setSearch(false)} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<PreviewApp />);
