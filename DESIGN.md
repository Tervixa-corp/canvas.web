# Canvas interface guide

Canvas has two deliberately different surfaces. The **public site** is a dark, editorial
studio presentation. The **console** (everything behind sign-in) is a calm paper workspace.
They share one accent, one type family and one spacing rhythm — not one palette.

```
public / marketing   →  obsidian + bone + ion lime      (src/vnext/)
console / dashboard  →  paper + ink + the same lime      (src/console-theme.css)
```

The app icon (`/canvas-mark.png`, `/favicon.png`, `/apple-touch-icon.png`) and the existing
studio assets are the only things carried over from the previous design.

---

## 1. Tokens

### Public site — `src/vnext/tokens.css`

Scoped to `.canvas-public`, so console and embedded previews are unaffected.

| Token | Value | Use |
| --- | --- | --- |
| `--obsidian` | `#0b0b0e` | Page ground |
| `--void` | `#050507` | Deepest wells, vignettes |
| `--carbon` / `--graphite` / `--slate` | `#141419` / `#1c1c23` / `#2a2a33` | Panels and raised surfaces |
| `--ash` / `--mist` | `#6f6f7d` / `#a8a8b6` | Metadata, body copy |
| `--bone` / `--bone-dim` | `#f1ece2` / `#cfc9bd` | Headings, long-form copy |
| `--ion` | `#c6f24e` | The single accent: primary actions, data, focus |
| `--cobalt` | `#5a7cff` | Informational tint (never the primary action) |
| `--flame` | `#ff7a45` | Warning and error tint |
| `--hairline` / `--glass-line` | `rgb(241 236 226 / 14%)` / `rgb(255 255 255 / 12%)` | Borders |

Type: **Bricolage Grotesque** (display), **Inter Tight** (body), **Instrument Serif**
(italic emphasis only), **JetBrains Mono** (indexes, figures, labels).

### Console — `src/console-theme.css`

Applied with `.canvas-console[data-console-tone="light|dark"]`. Both tones expose the same
`--cc-*` names, so a component never needs to know which tone is active.

| Token | Light | Dark |
| --- | --- | --- |
| `--cc-paper` | `#f2f2ef` | `#0f1013` |
| `--cc-surface` | `#fdfdfc` | `#17181d` |
| `--cc-card` | `#f6f6f3` | `#1d1f25` |
| `--cc-ink` | `#14151a` | `#ecebe6` |
| `--cc-accent-fill` | `#c6f24e` | `#d8f79a` |
| `--cc-focus` | `#4d6f2f` | `#a3cd63` |

The file also maps the old names (`--paper`, `--surface`, `--ink`, `--muted`, `--line`,
`--field-line`, `--green`, `--pale`, `--coral`) onto the new values. Any legacy rule that
still reads them keeps working and inherits the new look.

### Motion

`src/vnext/motion.js` holds every public-site motion primitive:

- `loadLenis(enabled)` — one smooth-scroll instance, disabled for console routes and for
  reduced-motion users.
- `useScrollScenes(ref)` — a single rAF loop that writes `--p` (0→1) onto `[data-scene]`
  elements. Off-screen scenes are skipped and values are only written when they change.
- `usePointerParallax`, `useMagnetic`, `useRiseIn`, `useSpotlight` — pointer and entrance
  effects, all gated behind `reducedMotion()`.

Nothing animates a layout property. Scenes move `transform`, `opacity` and custom
properties only, so scroll stays at frame rate on mid-range phones.

---

## 2. Layout rhythm

- `--gutter: clamp(20px, 4.6vw, 68px)` and `--section: clamp(84px, 11vw, 178px)` set every
  horizontal inset and section break. Do not hard-code page padding.
- Public pages are full-bleed sections inside `.vwrap` (max content width) — edge-to-edge
  media, contained text.
- Scroll-scene sections use `height: 380svh` with an inner sticky stage; below 860px they
  collapse to a static, non-pinned block (see `hero.css`, `sections.css`).
- Console pages are a 14px-radius system inside `.workspace-main` (top padding clears the
  floating top bar) with a fixed rail. Panels, cards and tables share `--atelier-radius`
  from `src/canvas-atelier.css`.

---

## 3. Components

### Public
- `.vbtn` — pill button; `.is-accent` is the lime primary, the default is a hairline ghost.
  Arrow glyph stays inside `.vbtn-arrow`, one per button.
- `.vlink` — mono-labelled text link with a sliding underline.
- `.v-index` — the numbered section marker (`01 / The studio`). Always mono, always small.
- `.vheader` / `.vfooter` — glass chrome with the mark at 26px and a full-screen mobile drawer.
- `.vpalette` — the ⌘K command palette; keyboard-first, closes on Escape, traps focus.

### Console
- `.panel` — the only card primitive. No nested cards; use dividers inside a panel.
- `.button` (+ `.secondary`) — primary is solid ink on light, lime on dark; secondary is a
  hairline outline. Disabled keeps readable text, never opacity on the whole control.
- `.cc-field` — underline field with a floating label (`.is-raised`). Focus moves the label
  to the accent and draws a 2px baseline.
- `.cc-status*` — mono micro-labels for project state. Colour is always paired with a word.
- `.notice` — informational, `.warning`, `.error`; each carries an explicit sentence.

---

## 4. States and accessibility

- Focus is a 3px accent ring (`outline-offset: 3px`) on every interactive element in both
  surfaces. Never remove it; use `:focus-visible`.
- Selected navigation uses `aria-current`; toggles use `aria-pressed`; the theme switch uses
  a layout spring and `data-console-tone`.
- Status is never colour-only: every chip, dot and badge has a text label.
- Body copy never drops below 13px; console body is 14px, form values 16px.
- Contrast: bone on obsidian and ink on paper both clear 4.5:1 for body text; lime is used
  for fills behind dark text, or for large/bold text only.
- One `h1` per page; section headings step down without skipping.
- Every animation respects `prefers-reduced-motion: reduce` — pinned scenes become static
  blocks, hover lifts disappear, Lenis is not loaded.

---

## 5. Rules for new work

1. Public pages import tokens from `vnext/tokens.css` only. No new hex values in section CSS.
2. Console work reads `--cc-*`. If a value is missing, add it to `console-theme.css`, not to
   the component.
3. `/demo` and `public/price-demos/` are frozen. The demo iframe is styled by the demo site
   itself; Canvas only frames it.
4. Motion is additive and cancellable: measure in a rAF loop, clean up on unmount, skip work
   while the tab is hidden.
5. Anything that changes money, credits, publishing or privacy needs a note in `docs/`.

---

## 6. History

- **Oct 2026** — pale sage surfaces replaced with green/coral accents and white cards.
- **Dec 2026 — Canvas Atelier.** The public site was rebuilt from scratch: new identity
  (obsidian/bone/ion), new type system, scroll-driven 3D scenes, a new command palette, new
  Work/Plans/How/Demos pages, redesigned account screens and legal pages. The console was
  re-skinned onto the same accent with a paper workspace, a floating top bar and a new
  rail. Logic changes are listed in `docs/ATELIER-LOGIC-CHANGES.md`.
