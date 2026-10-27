# Individual flagship motion — 16 October 2026

The previous word story → stacked cards → horizontal gallery → marquee sequence
was repeated across all five flagships. Each now composes its own actual DOM
order and loads only its own motion module alongside the shared scroll scheduler.

| Demo | Home narrative | Pointer vocabulary |
| --- | --- | --- |
| 5 / Aero Atlas | Arrival → flight search → route globe → paper postcards → Kyoto → boarding pass → departure board → planning → editorial | Travel postmark |
| 6 / Auralis | Landscape → botanical arches → manifesto → place atlas → pavilion → room → daylight dial → courtyard portal → rituals → contour field notes | Window light and finite water rings |
| 7 / Veloce | Car construction → models → opposing bodywork → instrument telemetry → cabin → editorial → racing line | Instrument crosshair and material calipers |
| 8 / ORA | Atelier arrival → original exploded watch → time typography → radial index → material → light shutters → mechanical workbench → collection → product fan → calibration → objects → craft prints → journal → care ledger → consultation | Horology inspection lens and scene-local tactile objects |
| 9 / AETHER | Waterfront aperture → spatial photographs → architectural typography → collection planes → sectional building → exterior/plan → maquette → layered plan → amenities → daylight → lifestyle composition → elevation note → material planes → journal → closing | Architectural survey and scene-local tactile surfaces |

## Inner pages

The former common inner-page word and card markers are not applied to authored
brand routes. Separate recipes cover the existing 14 Atlas, 19 Auralis, 18 Veloce,
20 ORA and 24 AETHER views. Forms, values and action targets stay stationary.

AETHER has explicit route-family implementations for facade louvers, material
light, belief typography, residence planes, floor-plan outlines, landscape routes,
wellbeing geometry, map routes, photographic contact sheets, editorial reading,
the masterplan, inventory, shortlist and concierge workflows.

Atlas now adds animated aircraft paths to current results, a stable journey folio,
fare-ticket studies, passport windows, saved prints, stay windows and editorial
spreads. A scoped observer rebuilds instruments when filtering replaces results.

## Lifecycle and responsive behavior

- Native scrolling with shared cached geometry and one demand scheduler.
- Multiple effects on one anchor are all paused by the shared visibility observer.
- Brand pointers replace the common pointer, retain the native cursor, and stop
  queued paints when cleared or disposed.
- ORA and AETHER construction scenes warm as they approach the viewport.
- Short screens reflow complete scenes instead of clipping their controls.
- Media query changes update pin registration and refresh measurements.
- Reduced motion preserves visible content and usable navigation.
- Brand assets and modules inherit the release graph version.

## Earlier checkpoint evidence and limits

- Production build succeeds; release graph `2148368d15af405c`.
- Source review checked actual home order, inner-route selectors, responsive pin
  geometry, heading hierarchy and pointer cleanup.
- Local Chrome confirmed Atlas's new module, route recipe, DOM sequence and
  short/full-height departure board layouts.
- This checkpoint is ready for deployment while manual cross-page visual review
  and the next Atlas inner-page additions continue. This is not a claim that all
  95 flagship views have been manually inspected at every scroll position.
- No automated tests were added or run, in accordance with workspace instructions.

## Longer top-tier narratives — subsequent pass

Only demos 8 and 9 receive a longer home. The approved ORA 3D exploded watch is
preserved and moved directly after the arrival. No model was replaced by a photo.

ORA adds six substantive chapters:

1. Large time typography, a dimensional dial and independent clock hands.
2. Metal shutters, photographic material detail and a travelling band of light.
3. An original mechanical gear train, spring, balance and bridge study.
4. A dimensional collection fan with real destination links.
5. Opposing editorial prints and large craft typography.
6. A care ledger with the actual collection, account and services destinations.

AETHER adds six different chapters:

1. Large architectural typography and three dimensional orbital lines.
2. A sectional building assembled from seven independently moving floor volumes.
3. A conceptual plan assembled from ground, wall, furniture and landscape layers.
4. A waterfront light cycle with a sun path and three times of day.
5. An asymmetric landscape, wellbeing and club composition.
6. Three tactile material planes and directional light.

The source scores coordinate 51 additional ORA channels and 59 AETHER channels;
these are property/subject channels, not a claim of 110 separate scenes. Native
scrolling remains the timeline. Mobile and short windows use document flow.
The full compositions also fit normal laptop heights from 601 CSS pixels upward.
Forms, prices and room/selection controls remain stationary.

### Loading and runtime evidence

- Veloce's original optimized car has been repackaged from external glTF/buffer/
  textures into a 3,991,476-byte GLB. Both formats contain 97 meshes, 29 materials,
  14 images, 106,724 vertices and 123,151 triangles. This changes packaging rather
  than reducing the silhouette. Original source and attribution are retained.
- The release graph versioner now includes GLB references.
- New narrative photographs warm before entering the viewport.
- Local Chrome displayed the original ORA watch and the packed Veloce model.
- Local Chrome inspected the mechanical workbench, sectional architecture and
  floor assembly. A phone review at approximately 390 × 844 CSS pixels found an
  architectural layer crossing its copy; its mobile model frame now contains it.
- Phone ORA typography and artwork were inspected. Navigation to the atelier
  removed the old narrative index, all home chapters and the old WebGL canvas.
- A subsequent live framing review found that two-dimensional scaling left the
  architectural layers' depth unscaled. The model now uses uniform XYZ scaling
  and a balanced vertical camera path. Chrome at 1604 × 699 CSS pixels showed all
  seven floor planes inside the scene at the reviewed expanded state.
- Atlas filtering changed three rows/instruments to two matching rows/instruments;
  actual displayed fares stayed intact.

The broader objective remains active: current source covers the route inventory,
but a complete manual visual and interaction audit of all 95 flagship views at
all responsive sizes has not been completed. No FPS benchmark is claimed.


## Inner craftsmanship and responsive pass — 17 October

The top-tier home compositions and original approved watch are preserved. This
pass strengthens the authored inner pages rather than extending the other homes.

- ORA: six product-specific photographic specimen tables and dimensional watch,
  Arc clock and Form vessel studies; a four-surface physical material bench linked
  to the existing tabs; atelier prints, editorial plates, fit/proportion studies
  and presentation boxes for local commerce and account states. Product copy in
  the new specimen is concise rather than repeating the original narrative.
- Veloce: aerodynamic profiles, layered battery circuitry, separate response
  signatures, live range instruments, measured studio routes, cabin fields and
  different coastal/material journal diagrams. The range SVG has enough viewBox
  space for both complete arcs. Garage owns one stable holder registration.
- Auralis: forest/water/highland setting studies, native room-zone drawing,
  botanical field-guide growth, separate itinerary sun paths, a dining place
  setting and botanical article folios. Nested photo buttons receive the image
  transform without moving their hit targets. Protruding insets remain visible.
  Planner photo enhancement survives summary replacement without accumulating
  detached-image registrations. Light summary text and the inner header mark,
  menu, room back link and plan note now use readable foreground colours.
- AETHER: three residence routes add a spatial cutaway derived from the same room
  rectangles as the working plan. Private/shared/outdoor zones have native
  controls. Each volume assembles independently; fine-pointer input adjusts the
  viewing angle and light. Pinning is enabled only above 900px width and 700px
  height; the same media condition controls the scheduler and CSS fallback.
  The original plan gains a native room index and labels above furniture. The
  index and SVG selection stay synchronized. The architectural word-lighting
  guard prevents a second set of nested word spans on already-scored headings.

### Review evidence

- A separate read-only source review found the Veloce arc clipping and ORA dark
  disclosure issues; both were corrected before publishing.
- Desktop Chrome displayed the Veloce airflow composition, ORA photographic and
  dimensional Meridian pair and four-surface material bench. Choosing Stone
  selected the existing Stone tab and changed the actual material heading.
- Veloce's native road/weather choices changed the displayed range from 640km
  to 429km; the gauge's available-range and daily-distance properties updated.
- Auralis planner changes replaced the summary image and retained its enhancement.
  Three guests in a studio correctly displayed two rooms and the source estimate.
- At approximately 390 x 844 CSS pixels, ORA Arc's specimen and dimensional clock
  fit their frame without horizontal page overflow. AETHER's plan room index
  selected the corresponding SVG room by pointer and keyboard, with updated
  caption. Its new spatial section used normal document flow on that phone.
- Auralis room Outside selection updated the native copy and one zone overlay.
  Phone DOM review confirmed no horizontal overflow. A fresh phone capture also
  exposed the inherited white inner-header mark; the palette was corrected.
- Syntax compilation and production builds are used, together with source review
  and manual browser interaction. No automated tests were added or run.

These are specific observed flows and layouts, not a claim that all 95 flagship
views have been inspected at every scroll position or on every device. No FPS,
Lighthouse score or slow-device benchmark is claimed.

## Travel paper scenes and standalone 3D repair — 27 October

Aero Atlas now gives its fare, itinerary and editorial routes different authored
subjects: a sample boarding pass leaving an envelope, a three-panel itinerary
map with a travelling marker and live manifest, and a large editorial foldout
with a drawn route and chapter stops. The pass uses the selected fare's actual
name, inclusions and price. The map uses the applied journey's destination,
metadata and day headings; grouped extra days become individually numbered
open days in the illustration, up to the existing fourteen-day limit. These
sections extend inner pages only. Original forms, totals and actions retain
their native containers and hit areas. Decorative duplicates are hidden from
the accessibility tree.

The paper compositions share the demand-driven scroll director. Authored SVG
courses are sampled on mount, pointer bounds are cached, and cursor-only
updates do not redraw the route's scroll artwork. Phone and reduced-motion
layouts flatten the paper and show complete artwork. Disposal removes inserted
scenes, disconnects observers, and restores original classes and inline values.
The director also groups effects by element and caches repeated geometry reads
within each measurement batch, preserving the existing progress calculations.

Manual browser review exposed a separate loading error: relative imports of
the shared render-budget module resolved under `/demo/7/motion/` when the car
studio was opened through its public `/demo/7/site/` alias. The watch and
architecture viewers had the same import pattern. All three now use the
canonical `/price-demos/motion/render-budget.js` address, which the production
asset versioner also fingerprints.

Veloce now owns cancellation before model loading or shader compilation begins.
Removed or aborted hosts dispose their renderer, observers and event handlers.
Only cloned materials are released; shared source geometry and textures remain
available to later mounts. The scene cannot start rendering before compilation
is ready. These changes preserve the approved model and camera choreography.

### Review evidence and limits

- In the in-app browser at approximately 1440 × 900 CSS pixels, the standalone
  car configurator rendered its real model; Pearl and Profile controls updated
  the selection. ORA Meridian's Interactive 3D mode rendered the watch. AETHER's
  masterplan rendered its procedural towers, and choosing Grove changed the
  floor limit and residence cards.
- At approximately 390 × 844 CSS pixels, each of those three viewers rendered
  with no horizontal document overflow. AETHER's floor slider also changed the
  displayed residences from G1201–G1203 to G0201–G0203 by keyboard.
- Atlas Light and Flex selections updated both the sample pass and the actual
  total to the same value. Each rerender retained one fare composition. Adding
  a sample flight continued to the itinerary. Applying Kyoto, three travellers
  and fourteen days updated the map metadata and existing estimate. A fresh
  fourteen-day review showed fourteen distinct marker coordinates and manifest
  entries ending at day 14.
- Phone review displayed the unfolded map and the essay's complete LONG WAY
  foldout with all three actual chapter headings. The inspected travel layouts
  had no horizontal document overflow. A 320px fare review exposed joined words
  where the existing mobile stylesheet hides line breaks; the two new paper
  headings now retain literal spaces across those breaks.
- A separate read-only source review found no actionable regression in the car
  lifecycle, canonical imports or director changes. JavaScript syntax checks,
  CSS parsing and the production build passed. No automated tests were added
  or run, in accordance with the repository instructions.

Reduced-motion behavior has source and CSS coverage, but was not emulated in
this browser pass. This is a reviewed release of these specific routes, not an
FPS measurement or a completed visual/interaction audit of all 95 views.
