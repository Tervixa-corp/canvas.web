# Three-dimensional creative pass, 27 October 2026

The owner asked for substantial real Three.js work, scroll-controlled cameras,
shader detail, kinetic type and pointer interaction throughout the premium demos
and Tervixa's public brand websites. The supplied agency-engineering prompt is
an art-direction and implementation brief; installing a dependency alone is not
evidence of a finished visual experience.

## Canvas public homepage

The existing Vite/React/Three.js application retains its light public homepage
and original four-chapter introductory scene. A second dimensional workshop
assembles website modules, separates the interface layers and recomposes them
for mobile. Its 2,000-point original GLSL field responds to scroll and pointer
input. The rendering is demand-driven with drawing-area and DPR limits.

GSAP 3.15.0 and the current Lenis 1.3.27 package add scoped public-home scroll,
plan-card depth, kinetic details, a damped pointer cursor and card spotlights.
Lenis is driven by the GSAP ticker and synchronizes ScrollTrigger. The effect
destroys Lenis, media contexts, pointer tweens and listeners on route exit.
The ordinary plan/project/account/admin design and application routing were not
redesigned. A manual move from home into Plans confirmed the homepage and cursor
were gone and the document no longer retained Lenis classes.

The build's dependency audit exposed the preexisting DOMPurify 3.4.16 advisory.
The narrow patch to 3.4.17 leaves UI structure unchanged; the dependency audit
then reported zero known vulnerabilities. No forced or major dependency update
was run.

## Premium demonstrations

- Aero Atlas / 5: a physical map deforms into a globe, an authored aircraft
  follows the route, and traveller objects form a dimensional desk. Contextual
  scenes follow flight, destination, itinerary, account, stay and editorial
  routes while leaving forms and previous fare-pass/map compositions intact.
- Auralis / 6: contour layers, timber pavilion, hinged screens, water, trees and
  actual directional daylight form a four-part architectural sequence. Smaller
  room, landscape, dining and folio studies follow the relevant inner routes.
- Veloce / 7: a tyre, alloy rim, rotor, caliper, fasteners and tread instances
  form an original wheel-assembly study. The full car and configurator remain.
- ORA / 8: an original dimensional mechanism has machined plates, toothed gears,
  bridges, balance spring and jewel details. The existing exploded watch remains.
- AETHER / 9: a furnished room opens into separate boundaries and roof planes.
  The existing towers, explorer, floor controls and architectural narratives
  remain available.

These are illustrative original design studies, not production engineering
specifications or real property plans. New material scenes share the existing
native scroll director. The bodies of the stories, visual order and camera paths
differ by brand. Modules load as their scene approaches; hidden/offscreen and
settled scenes stop drawing. Route-owned cleanup releases their GPU resources.
Save-data, reduced-motion and unavailable-WebGL states keep readable artwork.

## Brand sites in their separate repositories

Corp uses a faceted folded portal/constellation. Forge uses a layered engineering
sculpture. Wave Muzix uses one renderer moving between the real app screenshot
hero and a four-chapter acoustic sculpture with platter layers, tonearm, signal
bars and deforming ribbons. Brand-specific source and their exact vendored
Three.js modules/licenses are documented in each repository's README.

## Evidence and limits

Production build and source/syntax checks passed. Manual local browser review
included the Atlas map-to-globe transition and route change into Flights,
Auralis daytime pavilion and approximately 390px flow layout, ORA mechanism,
AETHER's room at phone width, Corp portal, Forge exploded system and phone
layout, Wave hero and chapter 2 with one renderer, and Canvas desktop/phone
workshop plus route exit into Plans. The inspected document layouts had no
horizontal overflow. No real enquiry, purchase, booking or account submission
was made. No automated tests were added or run.

This evidence does not establish a locked 60 FPS, a cross-device performance
score, or completion of the wider 95-view visual/interaction audit. The active
premium-site goal remains broader than this release.

The production Veloce check subsequently exposed failed embedded GLB textures:
ImageBitmapLoader fetches the locally created blob URLs, which requires the
connect policy as well as the image policy. The worker now permits `blob:` in
`connect-src` only for premium showcase documents under `/demo/5–9/site/` and
their direct `/price-demos/5–9/` paths. Account, AI, payment, uploaded-preview
isolation and offline-backup policies retain their existing restrictions.

## Primary technique references reviewed

- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Current Lenis package and GSAP integration:
  https://github.com/darkroomengineering/lenis
- Codrops scroll-bound shader technique:
  https://tympanus.net/codrops/2021/07/13/rock-the-stage-with-a-smooth-webgl-shader-transformation-on-scroll/

The new geometry and shader code were authored for these sites. No reference
agency's proprietary source, identity or portfolio was copied.
