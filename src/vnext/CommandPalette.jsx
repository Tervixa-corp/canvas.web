import React, { useEffect, useMemo, useRef, useState } from 'react';
import './palette.css';

const items = [
  { label: 'Home', note: 'The studio, in one page', group: 'Pages', href: '#/' },
  { label: 'Selected work', note: 'Six builds, one point of view', group: 'Pages', href: '#/work' },
  { label: 'Plans & pricing', note: 'Build from ₹4,999', group: 'Pages', href: '#/plans' },
  { label: 'How it works', note: 'Five steps from hello to live', group: 'Pages', href: '#/how' },
  { label: 'Demo collection', note: 'Nine example websites', group: 'Pages', href: '/demo/' },
  { label: 'Start a project', note: 'Create your Canvas account', group: 'Actions', href: '#/signup' },
  { label: 'Canvas AI', note: 'Describe a first draft', group: 'Actions', href: '#/ai' },
  { label: 'Your workspace', note: 'Projects, demos and files', group: 'Actions', href: '#/workspace' },
  { label: 'Tervixa Solar — ₹5,000', note: 'Local solar business example', group: 'Demos', href: '/demo/1/' },
  { label: 'Morrow Coffee — ₹10,000', note: 'Independent café example', group: 'Demos', href: '/demo/2/' },
  { label: 'Stillwater House — ₹20,000', note: 'Boutique hotel example', group: 'Demos', href: '/demo/3/' },
  { label: 'Atelier Form — ₹30,000', note: 'Architecture & interiors example', group: 'Demos', href: '/demo/4/' },
  { label: 'Aero Atlas — ₹45,000', note: 'Travel platform example', group: 'Demos', href: '/demo/5/' },
  { label: 'Auralis Retreats — ₹60,000', note: 'Wellness retreat example', group: 'Demos', href: '/demo/6/' },
  { label: 'Veloce Motors — ₹80,000', note: 'Automotive concept example', group: 'Demos', href: '/demo/7/' },
  { label: 'ORA Atelier — ₹1,00,000', note: 'Luxury commerce example', group: 'Demos', href: '/demo/8/' },
  { label: 'AETHER Residences — ₹1,50,000', note: 'Property platform example', group: 'Demos', href: '/demo/9/' },
  { label: 'Service status', note: 'Live service reports', group: 'Studio', href: '#/status' },
  { label: 'Privacy & terms', note: 'Scope, care and payments', group: 'Studio', href: '#/privacy' },
];

function score(item, terms) {
  if (!terms.length) return 1;
  const haystack = (item.label + ' ' + item.note + ' ' + item.group).toLowerCase();
  let total = 0;
  for (const term of terms) {
    const at = haystack.indexOf(term);
    if (at < 0) return 0;
    total += 1 + (at === 0 ? 1 : 0.4) - at * 0.004;
  }
  return total;
}

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const dialog = useRef(null);
  const field = useRef(null);
  const list = useRef(null);
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = useMemo(() => {
    if (!terms.length) return items.slice(0, 8);
    return items
      .map((item) => ({ item, score: score(item, terms) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((entry) => entry.item);
  }, [terms.join(' ')]);
  useEffect(() => {
    if (!dialog.current) return;
    if (open && !dialog.current.open) {
      setQuery('');
      setActive(0);
      dialog.current.showModal();
      requestAnimationFrame(() => field.current?.focus());
    } else if (!open && dialog.current.open) {
      dialog.current.close();
    }
  }, [open]);
  useEffect(() => setActive(0), [query]);
  const grouped = useMemo(() => {
    const map = new Map();
    results.forEach((item) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push(item);
    });
    return [...map.entries()];
  }, [results]);
  const flat = grouped.flatMap(([, list]) => list);
  function choose(item) {
    if (!item) return;
    onClose?.();
    if (item.href.startsWith('#')) location.hash = item.href.slice(1);
    else location.href = item.href;
  }
  function key(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => Math.min(flat.length - 1, i + 1));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      choose(flat[active]);
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose?.();
    }
  }
  useEffect(() => {
    const node = list.current?.querySelector('[data-active="true"]');
    node?.scrollIntoView?.({ block: 'nearest' });
  }, [active]);
  return (
    <dialog
      ref={dialog}
      className="vpalette"
      aria-label="Search Canvas"
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div className="vpalette-top">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.6-3.6" />
        </svg>
        <input
          ref={field}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={key}
          placeholder="Search pages, plans or the demo collection…"
          aria-label="Search pages and demos"
          autoComplete="off"
          maxLength={120}
        />
        <kbd>ESC</kbd>
      </div>
      <div className="vpalette-list" ref={list} data-lenis-prevent role="listbox" aria-label="Search results">
        {grouped.length ? (
          grouped.map(([group, groupItems]) => (
            <div key={group} className="vpalette-group">
              <p className="vmono">{group}</p>
              {groupItems.map((item) => {
                const index = flat.indexOf(item);
                const isActive = index === active;
                return (
                  <button
                    key={item.href + item.label}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    data-active={isActive}
                    onPointerEnter={() => setActive(index)}
                    onClick={() => choose(item)}
                  >
                    <span>
                      <b>{item.label}</b>
                      <small>{item.note}</small>
                    </span>
                    <span aria-hidden="true">↗</span>
                  </button>
                );
              })}
            </div>
          ))
        ) : (
          <p className="vpalette-empty">Nothing matches “{query}”. Try “plans”, “café” or “work”.</p>
        )}
      </div>
      <div className="vpalette-foot">
        <span>
          <kbd>↑</kbd>
          <kbd>↓</kbd> to move
        </span>
        <span>
          <kbd>↵</kbd> to open
        </span>
        <span>Canvas command menu</span>
      </div>
    </dialog>
  );
}
