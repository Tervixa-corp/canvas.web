# Tervixa: continuous motion, pass two

## What moves the story

The public landing pages for Canvas, Corp, Forge, Wave Muzix and all five
flagships put their existing opening, three editorial beats and original film
on **one** sticky stage. Scroll position sets the shot, with the key frames
aligned to the caption positions at each viewport size. The presented video
frame sets the passive chapter index. A separate visual layer projects original
linework through a perspective camera; mouse and pen steer it, and tapping gives
short feedback without replacing native vertical touch scrolling. The actual
calls to action stay in document flow. There is no carousel or video transport
UI in the lander. No fake scrollbars or scroll locks are required to view it.

| Experience | Subject and handoff |
| --- | --- |
| Canvas | A woven field flattens into a wireframe and real viewport; the viewport hands off to the spreading wall of projects before the pricing and launch path. The cursor wordmark is still last. |
| Corp | Routed light starts as a single idea and branches to the three real disciplines. The directory and closing poster carry the same visual language. |
| Forge | Copper traces and the code rain lead into the build rail; the actual Three.js pipeline renders the corresponding step on scroll, not on an idle timer. |
| Wave Muzix | Pressure waves become record grooves and hand off to real Android screens. The download remains the original release link. |
| Aero Atlas | The flight path continues from the landscape, across the map, into departure and the itinerary. |
| Auralis | The actual landscape tunnel shares its clock with the film instead of opening another long pin. Continue into the retreat planner and meadow footer. |
| Veloce | The original VX–01 fills the opening, goes through the stylized design scan and resolves before the real configurator. |
| ORA | The Meridian is visible on entry; the liquid-metal study traces its bezel rather than replacing the product. The original live case, dial and bracelet expansion is kept. |
| AETHER | Shoreline, Tide/Grove and terrace remain the subject. The floor selector is on the existing masterplan, not a decorative exploded building. |

## Reference adaptations

Lusion, Oryzo, Atlas Motion Systems, EverSwap and Ascension were studied through
scrolling, not used as a source of assets or site code. The page composition
keeps the Tervixa dark palette and its own copy, artwork, product models and
routes. Thanor's public animated backgrounds inform the lighting and dark
surface treatment; a Thanor account connection is not required by any page.
The 21st.dev designs are local adaptations, not a dependency on a component CDN:

| Reference family | Placement |
| --- | --- |
| Tilted Grid, Liquid Glass Logo, Hero with Gradient, Dot Field, Hero 1 | Canvas opening and actual signup brief handoff |
| Shiny Button, FAQ Drawer, Apple Spotlight, Split Text | Canvas actions, FAQ, search and closing line |
| Stack Spread, Panoramic Spread | Canvas project wall and AETHER architecture planes |
| Berlix Input, Liquid Glass Toggle, SaaS Template, OTP Input | Canvas account and shared customer/admin console |
| Jahed composer, Thinking Prompt Input, Liquid Multimodal Input, AI Thinking and Tool Calls | Canvas's actual first prompt, local reference preview and real request activity |
| Horizon Hero, Pushpin Tear and Beam Wordmark | Corp opening, poster and footer |
| Aether Hero, Data Rain and Agentic Factory 3D | Forge opening and existing build process |
| Cinematic Hero, Liquid Text, Venom Button, Sticker Slap | Wave Muzix opening, app CTA and footer |
| Hero Scrub, Perspective Tunnel, Meadow Rise, Liquid Sculpture | Veloce scan, Auralis threshold/closing and ORA bezel |
| Reveal Text, Scroll Word Reveal, Glowing Text | Main headings, Canvas and Corp statements, and Forge/Wave highlights |
| Sterling Gate and Circle Menu | Existing navigation destinations in accessible native dialogs |

## Build and behavior contract

- Canvas is built through Vite and `tools/build.mjs`. The three independent
  static generators keep their routes and use byte-identical copies of
  `site-story.js`, `story-field.js` and `site-story.css`. Canvas copies those
  modules into the versioned flagship assets. Make changes to all copies together.
- The original nine films are used in their desktop and phone cuts, with
  Auralis re-encoded at 512 × 640 for quicker phone seeking. The first shot,
  text and depth artwork are available while the film loads. Decorative
  images stay lazy and a cold first frame gets more time than a stalled seek.
  Reduced motion, Data Saver and failed/timed-out video use readable static
  sections and local stills. CPU drawing is limited to the visible stage
  during active input/seek.
- Admin and customer workspaces stay light by default, with Dark and System.
  The project mix dial and activity traces come from real loaded records. Motion
  changes presentation only; no billing, provider, pricing, private-file upload,
  auth or payment contracts were changed.
- Validate every brand home and flagship at desktop, tablet, 390 px and 320 px.
  Verify reverse scroll, caption placement, pointer and native touch, both menu
  styles, data/media fallbacks, and dashboard/auth/AI behavior against fixtures.
  Keep unrelated working-tree edits out of the published commits.
