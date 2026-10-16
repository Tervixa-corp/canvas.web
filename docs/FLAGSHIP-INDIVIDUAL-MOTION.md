# Individual flagship motion — 16 October 2026

The previous word story → stacked cards → horizontal gallery → marquee sequence
was repeated across all five flagships. Each now composes its own actual DOM
order and loads only its own motion module alongside the shared scroll scheduler.

| Demo | Home narrative | Pointer vocabulary |
| --- | --- | --- |
| 5 / Aero Atlas | Arrival → flight search → route globe → paper postcards → Kyoto → boarding pass → departure board → planning → editorial | Travel postmark |
| 6 / Auralis | Landscape → botanical arches → manifesto → place atlas → pavilion → room → daylight dial → courtyard portal → rituals → contour field notes | Window light and finite water rings |
| 7 / Veloce | Car construction → models → opposing bodywork → instrument telemetry → cabin → editorial → racing line | Instrument crosshair and material calipers |
| 8 / ORA | Atelier arrival → radial index → material study → exploded watch → collection → concentric calibration → objects → journal | Horology inspection lens |
| 9 / AETHER | Waterfront aperture → spatial photographs → rising collection planes → exterior/plan → architectural maquette → amenities → elevation note → journal | Architectural survey |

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

## Checkpoint evidence and limits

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
