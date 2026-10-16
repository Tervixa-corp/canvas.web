# Mike Wilcock: motion study

Reviewed 15 October 2026 for the Tervixa Canvas premium demos, tiers 5–9.

## Evidence and limits

The root agent inspected the reference in Chrome. A second agent independently read the public homepage, About page, stylesheet and delivered JavaScript over HTTPS. The homepage returned HTTP 200; the web text-reader could not open it. No source was copied into our implementation, no tests were run, and no reference-site frame-rate or device-wide performance benchmark was taken.

### Browser observations reported by the root agent

- Dragging the project gallery changed its horizontal translation from approximately −587px to −1053px. Its skew reached 3 degrees and settled back to zero.
- The pointer became a blue circular `LOOK` cue over interactive imagery.
- Scrolling progressively illuminated individual words in the large text section.
- Navigating to About used a page-cover transition before revealing the destination.

These are observed interactions. Source findings below explain mechanisms; they do not establish that every source feature was visually exercised.

## What the delivered source confirms

| Layer | Mechanism found in the public delivery |
| --- | --- |
| Pointer typography | Fine-pointer proximity drives individual variable-font letters. Width/weight vary; measured line capacity constrains expansion. This is richer than moving an entire heading. |
| Context cursor | A smoothed ring follows the pointer. Target attributes choose labels and tone; smaller controls use a compact state. |
| Button and object response | Nearby pointer position attracts magnetic controls; a separate element can tilt in perspective. |
| Scroll composition | The motion engine supports word illumination, pinned horizontal galleries, progress lines, changing timeline steps, opposing rows, media masks and parallax. |
| Route transition | Cover bars, clipped lettering and a destination reveal are coordinated with navigation. |
| Drag gallery | Drag offset and scroll progress combine. Velocity influences bounded skew; the track eases toward its target. Focus can reveal a gallery item. |
| Media lifecycle | The video component checks reduced motion and data saving. An intersection observer tracks offscreen state; timed sequences pause during hover/focus. |

The public delivery uses Next.js and a custom motion coordinator with Lenis. Its shared frame method schedules another animation frame continuously. We should retain useful coordination and visibility checks while using our existing demand-driven scheduler for static scenes.

## Lessons for our implementation

1. **Give motion a subject.** Typography should respond letter by letter; galleries should move as browsable collections; architectural pieces should assemble or separate. A photograph zoom can support a scene but cannot carry the entire premium experience.
2. **Coordinate effects.** Use a single measured scroll timeline for each scene. Pointer offsets supplement its composition without taking ownership of page scrolling.
3. **Bound the response.** Limit tilt, travel and velocity distortion. Let the view settle when input stops. Preserve readable labels and useful click targets throughout.
4. **Keep the first paint dependable.** Show the initial content immediately. Warm nearby assets, cache measurements outside scroll handlers, and avoid making already-visible content disappear during initialization.
5. **Design the alternate interaction.** Fine-pointer decoration needs a touch alternative; keyboard focus must reveal offscreen items. Reduced motion needs an ordinary reading layout. Native links and native scrolling remain available in our demos.

## Adaptation by Canvas tier

| Demo | Motion direction in our current revision |
| --- | --- |
| 5 / Aero Atlas / ₹45,000 | Boarding passes spread through depth, an illustrated route draws and its plane travels, destination cards form a horizontal journey, and copy gains emphasis as it passes. |
| 6 / Auralis / ₹60,000 | An original pavilion separates its roof and interior components while the camera changes perspective. Retreat stories stack and landscape cards form an exploratory rail. |
| 7 / Veloce / ₹80,000 | The real car model changes camera position through introduction chapters. Large type separates across the scene; model stories stack and editorial cards travel horizontally. |
| 8 / ORA / ₹1,00,000 | The original watch separates construction layers, changes orientation and comes together again. Material stories use word emphasis, layered cards and an exploration rail. |
| 9 / AETHER / ₹1,50,000 | Original towers change perspective and separate floor layers. The residence collection stacks; a façade changes into a drawn plan; architectural topics form a horizontal sequence. |

Shared additions include restrained letter response, magnetic CTA details, image parallax and a contextual exploration cue. Their local review and release status belong in the deployment checkpoint. This study is not a claim that all reference behaviours, particularly its route curtain and variable-font expansion, have been reproduced.

## Primary sources

- [Official homepage](https://mikewilcockdesign.com/) and [About](https://mikewilcockdesign.com/about).
- [Shared motion delivery inspected](https://mikewilcockdesign.com/_next/static/immutable/chunks/1_3ge1xpasuvl.js): pointer/type coordination, scroll effects, navigation transition and lifecycle cleanup.
- [Component delivery inspected](https://mikewilcockdesign.com/_next/static/immutable/chunks/0j-pp68jxl0wx.js): draggable gallery and media components.
- [Stylesheet inspected](https://mikewilcockdesign.com/_next/static/immutable/chunks/2-_5b41mpezs6.css): pointer, kinetic type and reduced-motion styling.

Asset URLs identify the delivery inspected on this date; future deployments may replace them.
