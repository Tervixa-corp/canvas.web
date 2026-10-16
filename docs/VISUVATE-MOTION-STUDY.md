# Visuvate: motion study

Reviewed 16 October 2026 for Tervixa Canvas premium demos 5–9.

## Evidence and limits

The official [homepage](https://visuvate.com/) returned HTTP 200. The web text-reader could not open it; this independent review inspected the public HTML and delivered JavaScript over HTTPS. The root agent's browser review supplies visual observations separately. No Chrome tabs were operated for this study, no reference code or assets were copied, and no tests or frame-rate benchmark were run.

### Root browser observations

The root agent subsequently opened the official site in Chrome. The first screen combines a blue shader backdrop, mixed serif/sans typography and an editor-shaped screenshot carousel. The page exposes desktop/mobile preview buttons, panel controls and select/zoom/pan modes. Scrolling into the work section produced two distinct arrangements of photographic planes travelling through a three-dimensional path; the camera-facing orientation and depth changed between those views. These observations support the source description of a spatial gallery. They do not establish a frame-rate score or confirm every editor mode's complete behaviour.

## Source-confirmed mechanisms

The delivery uses Next.js, GSAP, ScrollTrigger, Lenis and raw WebGL. It combines several interaction systems rather than relying on one photograph effect.

| System | Mechanism found in the public delivery |
| --- | --- |
| Hero demonstration | An editor-like screenshot carousel supports hand dragging, zoom and press-and-hold previews, with desktop/mobile and theme choices. |
| Work gallery | A sticky viewport uses scroll progress to move a reusable pool of 14 curved, textured cards through depth. Projected hit areas select work. |
| Scroll composition | ScrollTrigger drives the gallery and separate perspective transformations. A dedicated scroll spacer determines the gallery's travel. |
| Laptop illustration | The lid moves from a tilted angle to an open state; layered interface images complete the composition. |
| Collaboration illustration | Pointer position moves a layer horizontally and a collaborator vertically. Other cursors enter along the scroll timeline. |
| Typography and controls | Split-character entrances and rolling labels provide local motion. Decorative copies are hidden from assistive technology and readable text is retained separately. |

These are source findings, not claims that the gallery is a video or that all interactions share one timeline.

## Useful performance patterns

The shader backdrop is particularly relevant to our GPU work. Its renderer limits device pixel ratio to 2 **and** scales the drawing buffer to approximately two million pixels. It pauses when offscreen or when the document is hidden. Reduced motion removes time drift and pointer response; without continuing drift, redraws stop after the remaining values settle. A resize observer maintains its geometry, and cleanup removes observers, listeners and GPU resources.

The 3D gallery separately reuses card state and rendering geometry, fades loaded textures into view and observes intersection state. Its code must be considered separately from the backdrop: the backdrop's pixel ceiling is not proof that every canvas uses that ceiling.

Other components pause a moving screenshot track when it leaves the viewport. Images include responsive sources, explicit dimensions and asynchronous decoding. Smooth scrolling is enabled only for a fine pointer without reduced motion; ordinary scrolling remains the alternate path.

No universal smoothness claim follows from these techniques. Visible shaders can still render continuously, and different canvases have different budgets.

## Lessons for Canvas

1. **Make the scene interactive in a way that fits its subject.** A car changes viewpoint, a watch reveals construction, architecture opens into levels and plans, and travel can follow a route. Their interaction should explain what users are seeing.
2. **Set a complete GPU budget.** A DPR cap alone does not constrain a large desktop canvas. Consider a total pixel ceiling alongside geometry, shadow and texture budgets. Keep existing offscreen and hidden-tab pauses.
3. **Reuse visible objects.** A small pool of cards or instanced architectural pieces can provide a rich composition without loading a new heavy scene for each chapter.
4. **Separate input layers.** Scroll should set the narrative position, while restrained pointer offsets add depth. Keyboard and touch controls must provide equivalent useful actions.
5. **Keep accessible routes outside the canvas.** Pointer hit-testing is not a keyboard interface. Preserve ordinary project links, meaningful text and focus-visible controls. Reduced motion needs a static reading layout, not only lower animation speed.
6. **Protect first paint.** An entrance that initializes after a heading has become visible can recreate the flicker the user reported. Keep initial content available and avoid late transitions back to hidden states.

## Adaptation ideas

These are proposals informed by the reference, not a claim that all have been implemented or deployed.

| Demo | Appropriate direction |
| --- | --- |
| 5 / Aero Atlas / ₹45,000 | Destination cards can follow a curved route while tickets and route labels respond together. Keep ordinary destination links and touch-friendly selection. |
| 6 / Auralis / ₹60,000 | The pavilion's roof and room layers can progress through a coherent architectural assembly; pointer offsets can gently change the composition's depth. |
| 7 / Veloce / ₹80,000 | Retain the real car as the dominant object and let chapter transitions change camera, graphic framing and technical annotations together. |
| 8 / ORA / ₹1,00,000 | Treat the watch as an interactive construction study: assembled silhouette, separated components, detailed inspection and a return to the complete piece. |
| 9 / AETHER / ₹1,50,000 | Reuse instanced floors and a bounded set of residence cards as the view changes from waterfront, to towers, to a chosen level and plan. |

Our current object choreography, text illumination, card stacks and horizontal sequences provide the base. Visuvate is useful for richer interaction models and explicit rendering budgets; its brand, editor UI and project assets should remain its own.

## Primary delivery inspected

- [Official homepage](https://visuvate.com/).
- [Homepage components and raw WebGL gallery](https://visuvate.com/_next/static/chunks/app/(site)/page-46728e021d8bf5d0.js).
- [Shader backdrop and rendering lifecycle](https://visuvate.com/_next/static/chunks/9945-158a902a7126b23e.js).
- [Layout and scrolling integration](https://visuvate.com/_next/static/chunks/app/(site)/layout-db7d6d45e2196300.js).
- [Theme-transition component](https://visuvate.com/_next/static/chunks/9706-c1eb8ef2ddb3ac76.js).

Asset URLs describe the delivery inspected on this date and may change with future releases.
