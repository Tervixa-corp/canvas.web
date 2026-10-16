# Ownitt: motion study

Reviewed 15 October 2026 for Tervixa Canvas premium demos 5–9.

## Evidence and limits

Sources: the official [homepage](https://ownitt.fr/), its public HTML, delivered JavaScript and CSS. The homepage returned HTTP 200 and was also readable through the web research tool. This independent study did not operate the root agent's Chrome tabs. Browser observations and screenshots belong to the root agent's visual review; the mechanisms below are source-confirmed, not an assertion that every effect was visually exercised.

No code, images, video, logos or other reference assets were copied into the demos. No tests, frame-rate benchmark or accessibility conformance audit were performed.

## Source-confirmed motion architecture

The delivery uses Next.js, GSAP, ScrollTrigger and Lenis. Its visual vocabulary combines large typography, branded SVG forms, masked images/video and deliberate colour changes.

| System | Mechanism found in the public delivery |
| --- | --- |
| Opening | A pinned scrub timeline separates the brand mark and supporting copy, changes the backdrop and hands control to the following scene. |
| Hero response | Pointer position tilts a DOM image composition in perspective. The inspected implementation is not evidence of a WebGL mesh. |
| Showreel | A pinned timeline expands a small masked frame, changes the surrounding colour, animates progress and stages playback controls. |
| Manifesto | Separate text beats, masks and graphic elements share scroll timing. Reduced-motion branches expose readable states. |
| Projects | A pinned sequence reveals successive full panels using vertical clip-path wipes, updates a chapter rail and pauses inactive panel videos. |
| Settling | When scrolling stops, selected sections calculate a nearby scene boundary and ask Lenis to move there. Keyboard focus can reveal a project panel. |
| Cursor | A fine-pointer ring follows with smoothing; velocity changes its rotation and stretch. |

The showreel's frame is scroll-controlled. This inspection does **not** establish that the video's playback time is scrubbed frame by frame by scrolling.

## Performance and accessibility lessons

The source includes responsive image variants, posters, media loading controls, intersection-based playback and reduced-motion branches. The hero tilt tracks document visibility and intersection state. Component cleanup removes listeners and cancels scheduled frames. These are useful mechanisms, not proof of universal smoothness.

For our demos:

- **Make one composition change in several coordinated ways.** A boundary can open, a title can change alignment, the surrounding surface can change colour and a progress marker can advance together. This produces a richer sequence than enlarging an image alone.
- **Keep dominant subjects legible.** Give each scene a clear primary object and a limited amount of supporting copy. Keep controls out of the object's active movement path.
- **Retain demand rendering.** A cursor or object should settle when input stops. Warm only upcoming scenes and pause invisible media; avoid adding an independent endless animation loop for each detail.
- **Preserve user control.** Our native scroll timeline can provide the composition without compulsory snapping or forced introductory delays. Keep the native cursor and semantic links available.
- **Provide alternate layouts deliberately.** Touch needs usable controls, keyboard focus must reveal offscreen items, and reduced motion needs a normal reading layout. A CSS declaration alone does not establish that every source interaction is accessible.
- **Keep transformations cheap where possible.** Prefer transforms on bounded layers. Masks and size changes can be appropriate for a featured scene, but their repaint and layout costs need review on modest hardware.

## Adaptation ideas for the current premium demos

These are design directions inspired by the study, not a claim that all have shipped.

| Demo | Appropriate adaptation |
| --- | --- |
| 5 / Aero Atlas / ₹45,000 | Reveal a destination through a boarding-pass or route-shaped window; coordinate the destination label, ticket fan and progress line. Keep the sequence short and direct. |
| 6 / Auralis / ₹60,000 | Open the pavilion composition with offset roof layers and a changing landscape backdrop. Let retreat chapters share a consistent mask and navigation rhythm. |
| 7 / Veloce / ₹80,000 | Combine the real car's camera choreography with a graphic frame that opens and divides, changing typography and chapter context around the car. |
| 8 / ORA / ₹1,00,000 | Use precise mask boundaries to move from the assembled watch to construction detail, then restore the complete object. Keep assembly changes and captions synchronized. |
| 9 / AETHER / ₹1,50,000 | Let the architectural view open into floor layers and a drawn plan. Change the surrounding surface and hierarchy as the story moves from city scale to an individual residence. |

The current revision already supplies real object movement, word emphasis, stacking cards and horizontal sequences. Ownitt adds a useful direction for their transitions and framing; it should inform each brand's own design rather than turn all five sites into the same agency layout.

## Primary delivery inspected

- [Official homepage](https://ownitt.fr/).
- [Opening, hero, showreel and manifesto components](https://ownitt.fr/_next/static/chunks/0o0ge5vihhxq8.js).
- [Project sequence and media components](https://ownitt.fr/_next/static/chunks/3fx7khqw92cx-.js).
- [Cursor component](https://ownitt.fr/_next/static/chunks/44hfx0v7wt0--.js).
- [Shared navigation and scrolling delivery](https://ownitt.fr/_next/static/chunks/2nik2fdjje8bi.js).
- [Shared styling](https://ownitt.fr/_next/static/chunks/3whgzpdfinuyn.css) and [opening/hero styling](https://ownitt.fr/_next/static/chunks/047so6xe48w5u.css).

Asset URLs identify the delivery inspected on this date and can change after future releases.
