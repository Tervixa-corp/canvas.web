# Premium rebuild checkpoint — 15 October 2026

Published for owner inspection before continuing the full creative and motion review.

## Rebuilt examples

| Example | Direction | Existing complete pages/views |
| --- | --- | ---: |
| Aero Atlas / 5 | Electric blue and orange travel platform, geographic route explorer | 14 |
| Auralis / 6 | Immersive forest architecture, celadon/ink contemporary retreats | 19 |
| Veloce / 7 | Graphite/blue performance campaign, photographic scroll sequence and live 3D studio | 18 |
| ORA / 8 | Ink/silver photographic product flagship and local commerce | 20 |
| AETHER / 9 | Contemporary waterfront architecture and interactive residence platform | 24 |

Lower-tier examples remain available. This checkpoint does not claim the entire upgrade goal is finished.

## Performance work included

- Veloce geometry package reduced from approximately 9.8 MB to 4.1 MB with offline optimization and no runtime WASM decoder. Its first screen uses a compressed photograph; the 3D scene loads near its viewport. Configurator rendering sleeps when idle. All scenes suspend outside view/background tabs. Scroll geometry is cached and DOM work scheduled once per animation frame.
- Aero Atlas caches geographic drawing and animates its route marker at a capped cadence. Touch rotation waits for horizontal intent so the page can scroll vertically.
- Auralis avoids offscreen cinematic updates and uses clipping for frame expansion. Ambient imagery pauses out of view.
- ORA uses photographic first views, a dedicated demand-rendered 3D studio and live reduced-motion changes.
- AETHER batches repeated opaque geometry, caches idle reflections and shadows, uses device-specific rendering budgets, and prepares cinematic images before the sequence enters view.
- Numeric demo clean-URL redirects now preserve query parameters for saved builds, model packages and studio handoffs.

## Current evidence

- Production build completed successfully. Existing Canvas application chunk-size advisory remains.
- JavaScript syntax compilation completed for the active edited runtimes. No automated tests were added or run.
- Chrome connection is working. The six owner-supplied reference websites and Awwwards agency collection were opened/read; Awake's Mihailove case study and an AUGE Experience entry were followed. Main reference patterns: differentiated typography, art-directed media, connected page transitions and device-aware motion.
- Current desktop covers for all five redesigned sites were inspected in Chrome and catalogue previews refreshed. Veloce's cinematic scene and real loaded 3D configurator were inspected; colour and camera controls responded.
- Complete mobile, inner-page, slow-device and live delivery review remains in progress. No claim of universal frame rate or reference-site budgets is made.

## Primary reference links

- https://www.wearebulletproof.com/
- https://neutomni.com/
- https://www.awakeagency.dev/
- https://www.awakeagency.dev/projects/mihailove
- https://mkvision.studio/
- https://www.roveia.com/
- https://madebykota.com/
- https://www.awwwards.com/websites/design-agencies/
- https://auge-xp.com/

Each demo has its own source and design notes. Reference brand imagery was not copied into the demos. All example businesses, specifications, commerce, accounts, bookings and property inventory are fictional; persistent choices remain local to the browser.

## Scroll choreography revision — 15 October, second publishing checkpoint

The owner requested immediate delivery for inspection while further reference study continues.

- Aero Atlas adds a perspective boarding-pass composition, a drawn route and a moving paper plane. Auralis adds an original procedural pavilion whose roof and interiors separate as the camera moves.
- Veloce, ORA and AETHER replace their photographic opening sequences with scroll-controlled 3D objects. The car camera orbits, the watch construction separates and reassembles, and the architecture exposes the relationships between its floors. Dedicated studios and the existing functional pages remain accessible.
- All five gain progressive word emphasis, sticky card stacks, opposing large type and horizontally travelling collections. Desktop mouse interactions include contextual exploration labels, small magnetic controls, headline motion, depth and drag-controlled horizontal galleries.
- Native scrolling remains in control. The shared scheduler caches geometry, batches writes, prepares nearby media and stops work when inactive. 3D materials warm before the first rendered frame; visibility and reduced-motion preferences control rendering.
- The parallel source review found and corrected sticky-header timeline offsets, unstable sticky-card measurements, drag click suppression affecting keyboard activation, mobile relative-position offsets and short-screen clipping.
- Chrome revealed that `overflow:hidden` allowed focus to scroll a pinned scene internally by 161.6px. The opening and horizontal stages now use `overflow:clip`; subsequent inspection confirmed internal scroll remains zero and the object/chapter composition stays intact.
- Local Chrome inspection covered the ORA assembly, leaving and returning through its router, the Auralis pavilion and card stacking. Separate review notes document Mike Wilcock and Ownitt. Visuvate was supplied during the publishing checkpoint and remains part of the continuing study.

This is an inspectable release, not a claim that every reference interaction has already been reproduced or every device has been profiled. No automated tests were added or run. Production build and live delivery are checked separately.
