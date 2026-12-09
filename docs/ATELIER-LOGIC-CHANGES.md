# Canvas Atelier — logic changes

The redesign was mostly visual, but five behaviour problems surfaced while rebuilding the
shell. Each one is a real defect that could cost money, lose a draft or strand a user, so
they were fixed alongside the design work. Everything else in the app keeps its previous
behaviour.

---

## 1. Checkout could open a payment for the wrong order (or none)

`src/commerce.jsx`

**Before.** `checkout()` called the backend to create an order and then immediately
constructed `window.Razorpay`. If the checkout script had not loaded yet the constructor
threw *before* the script loader promise was awaited, and the loader only ran when
`window.Razorpay` was missing — a second checkout attempt could construct against a
partially initialised global. The order was also created before the script was known to be
available, so a failed load left a pending order behind with no way to pay it. The failure
handler resolved *and* rejected: a dismissal after a payment failure could resolve the
promise with `{cancelled:true}` while the rejection was still in flight.

**After.**
- One shared `loadRazorpay()` loader. It resolves only when `window.Razorpay` actually
  exists, and clears itself on error so a retry can succeed.
- `checkout()` validates `d.order.id` and `d.key_id` before anything is shown, and returns
  a clear "Checkout is not available yet. Nothing has been charged." when the backend is
  not ready.
- A single `settling` flag now guards both the dismiss modal and `payment.failed`, so a
  promise is settled exactly once. A dismissal returns `{cancelled:true, order_id}` so the
  caller can point the user back at the same pending order.

## 2. AI generation: errors were swallowed and progress frames could be mistaken for results

`src/client.js` → `generate()`

**Before.** Every non-streaming response was parsed with `response.json()` even when the
response was an HTML error page — the `SyntaxError` was caught by the outer `catch`, which
assumed a network drop, queried request history and then told the user "The AI response
could not be read." Server-side rejections (quota, validation, provider failure) were
therefore invisible. Any malformed `data:` frame in the stream also threw inside the
parser, and `onProgress` was only called for `type === 'progress'` frames, which was fine,
but a frame carrying an error object was silently ignored.

**After.**
- The stream parser skips non-JSON frames instead of aborting, reports progress frames,
  captures the result frame, and raises an explicit error when a frame carries `error`.
- The non-streaming path reads the body once as text, parses it defensively and prefers a
  server-supplied `error`/`message`. A 5xx now reads "The AI service is unavailable right
  now. No draft was created."
- The recovery branch only runs for genuine transport failures (`Failed to fetch`,
  `Load failed`, `NetworkError`, a truncated stream, or an unparsable frame). Server errors
  are rethrown with their own wording.

## 3. `api()` lost the server's error message on 401/403/5xx

`src/client.js` → `api()`

The previous handler tried `error.context.json()` and fell back to the raw Supabase error
string ("Edge Function returned a non-2xx status code"). It now reads the body when
available and otherwise maps the status: 401/403 → "Your session has ended. Sign in again
to continue.", 5xx → "Canvas could not complete that request. Please try again." The HTTP
status is attached to the thrown error so callers can branch on it.

## 4. Client bootstrap could cache a failure, and polling waited a full interval

`src/client.js`

- `connect()` built a new Supabase client on every call until one succeeded. It now shares a
  single in-flight bootstrap between concurrent callers, and clears it on failure so the
  next call retries instead of hanging on a rejected promise.
- `/api/config` is only requested when the build-time env vars are missing, and a malformed
  or unreachable response no longer throws an unhandled rejection.
- `visiblePoll()` now runs its callback once immediately. Dashboards no longer show an
  empty state for up to 30 seconds after load; the interval still skips hidden tabs and
  overlapping runs.

## 5. AI replies were rendered as one plain block

`src/ai-workbench.jsx`, new `src/vnext/useMd.js`

**Before.** Completed AI replies were printed as a single `<p>`, so headings, lists and
code fences appeared as literal `##`, `-` and backticks.

**After.** A small, dependency-light converter renders headings, paragraphs, lists,
blockquotes, fenced code and inline emphasis. Everything is HTML-escaped first and then
passed through DOMPurify with a strict allow-list (no `style`, no event attributes, no
scripts). Verified outputs:

```
"## Draft saved\n\nYou asked for **a cafe site**.\n\n- hero\n- menu with *specials*\n\n```css\nbody{color:red}\n```\n\n<script>alert(1)</script>"
→ <h3>Draft saved</h3><p>…<strong>a cafe site</strong>.</p><ul>…</ul><pre><code class="lang-css">…</code></pre><p>&lt;script&gt;alert(1)&lt;/script&gt;</p>
```

Pending and failed requests keep the previous plain, `aria-live` paragraph.

---

## Smaller hardening

- `src/folder-demos.jsx` — a malformed `source`, `openAddress` or bridge URL used to throw
  during render and blank the preview panel. `new URL()` calls are now guarded; the browser
  chrome degrades to the last known address instead of crashing.
- `src/vnext/motion.js` — `loadLenis(enabled)` is now a single, toggleable instance. Smooth
  scrolling is enabled for marketing routes only; console routes keep native scrolling so
  tables, nested scrollers and text fields behave normally.
- `src/main.jsx` — `publicRoute`/`privatePage`/`nativeScroll` are derived from the route,
  and `isPublicPath()` / `consoleRoutes` live at module scope to avoid temporal-dead-zone
  crashes inside hooks.
- `src/vnext/CommandPalette.jsx` — focus stays inside the palette, Escape closes it, and
  `scrollIntoView` is called defensively. `data-lenis-prevent` keeps its list scrollable.
- Legal pages use scripted section jumps rather than `#anchors`, because the app is
  hash-routed and a plain in-page link would be read as a route change.

## Not changed on purpose

- Pricing, plan gating, credits, invoices, receipts, publishing, domains, privacy exports
  and admin permissions keep their existing rules.
- `/demo`, `functions/worker.js` demo routes and `public/price-demos/` are untouched.
- No new network endpoints, no new database queries.

---

## Verification performed

- `npx vite build` → built in ~22 s, no errors.
- Full app booted in jsdom (React `createRoot` + `act`) for `/`, `/work`, `/plans`, `/how`,
  `/privacy`, `/status`, `/nonsense`, `/login`, `/workspace`: every route renders, zero
  console errors.
- Markdown converter checked against escalation payloads (`<script>`, `onerror` attributes)
  through DOMPurify — both neutralised.
