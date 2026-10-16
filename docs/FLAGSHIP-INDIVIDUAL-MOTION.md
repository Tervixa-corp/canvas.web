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

Atlas currently has route plotting, postcard frames, result traces and planning
edges. Its richer application and editorial compositions are the next iteration.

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
