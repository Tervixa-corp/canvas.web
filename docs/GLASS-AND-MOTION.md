# Canvas glass navigation and motion

## October 11, 2026

This note records the earlier motion pass. The current [cinematic design](CINEMATIC-CANVAS.md) uses a light theme, a fixed glass public header and a scroll-controlled 3D scene. The owner subsequently requested removal of all manual play/pause controls. System reduced motion remains supported.

The public website and the customer and owner workspaces share the Canvas motion provider. It adapts to dynamically mounted routes, plan cards, panels and the lazy owner workspace without adding animation libraries or cloud services.

### Navigation

- The public bar has a glass background, blur, a rounded border and a soft shadow. It remains sticky; scrolling down never hides it.
- On desktop the workspace page header remains visible beside the existing navigation sidebar, with the same glass treatment.
- On phones and tablets the workspace brand and menu bar remain sticky. The page title stays in the document rather than adding a second tall sticky bar.
- Mobile menus retain their keyboard and Escape behavior. Long menus scroll inside the viewport.
- The authenticator sign-in step also keeps the public navigation visible. Verification still requires the enrolled factor.
- Scroll and keyboard focus offsets use the current bar height, including expanded menus.

### Glass refinement

The owner's follow-up reduces the public bar's pale tint from roughly 85–91% opacity to 18–25%, and the workspace bar to 22–30%. Desktop blur increases from 20px to 36px; phone blur increases from 14px to 28px. Border and inset highlights are softer, and the public animation-control button uses a lighter transparent fill.

### Motion

- Short, staggered fades and upward entrances for hero copy, sections, plans, process cards, workspace panels, metrics and conversations. Layout effects and mutation callbacks prepare each entrance before paint; each element runs once, without replaying or double-animating nested panels.
- Gentle scroll parallax for the hero composition and showcase card; the original showcase image remains uncropped by the effect.
- Fine-pointer tilt on decorative browser and showcase cards.
- Floating hero decorations, a slow decorative rotation, and a brief introductory dot pulse.
- Hover lift, navigation underlines, button press feedback and click ripples that also respond to keyboard activation.
- A thin page-reading progress line and subtle feedback for active working indicators and focused fields.

### Controls and constraints

- Pause animations is available in public and workspace navigation. The preference is stored locally under the same `tervixa-motion` key used by the other Tervixa sites.
- The operating system's reduced-motion preference overrides decorative motion.
- Parallax and pointer tilt are disabled on small screens and touch pointers. Entrance animations are shorter in the workspace.
- Animations run with native browser APIs. Scroll and pointer work is batched in requestAnimationFrame; no perpetual JavaScript animation loop is used.
- Decorative animation pauses while the page is hidden. Effects and observers are cleaned up when the preference changes, and removed route elements are released.
- A focused field's containing entrance is finished immediately. Temporary pending states are released on completion, cancellation, reduced motion or cleanup. Unsupported animation APIs leave content visible. Entrance translation is separate from parallax and pointer transforms.
- Forms, chat attachments, private demo iframes, account verification and provider operations retain their existing behavior. No paid plan or new cloud connection is required.

References: [Element.animate](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate) and [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

Validation boundary: compile the production build and confirm the Cloudflare deployment status. Real account actions and browser interaction tests are not part of this styling update.
