# Permanent website examples by budget

Created 14 October 2026 for the owner's customer-facing Canvas collection.

| Demo | Illustrative build range | Fictional brand | Experience |
|---|---:|---|---|
| /demo/1 | INR 5,000 | Tervixa Solar | Focused solar service brochure and sample savings calculator |
| /demo/2 | INR 10,000 | Morrow Coffee | Editorial café, menu filters, item details, visit planner |
| /demo/3 | INR 20,000 | Stillwater House | Hotel views, rooms, gallery, stay enquiry |
| /demo/4 | INR 30,000 | Atelier Form | Studio portfolio, project routes, comparison slider and parallax |
| /demo/5 | INR 45,000 | Aero Atlas | Sample flight search, fares, itinerary builder, demo traveller space |
| /demo/6 | INR 60,000 | Auralis Retreats | Cinematic landscape chapters, retreat collection, stay planner, member preview |
| /demo/7 | INR 80,000 | Veloce Motors | Cinematic scroll story, interactive concept configurator, local garage |

The collection opens at `/demo`. Each `/demo/N` is a branded introduction with the price, example scope and an explicit Continue link. The full standalone site is served at `/demo/N/site/`. A small Canvas badge on every site returns to its introduction.

## Boundaries

- These are owner-authored, permanent first-party examples. They do not use the 24-hour expiry, review approval or backend lookup used for client-uploaded demos.
- Numeric example routes are matched only at the introduction or `/site` path. Existing `/demo/<customer>/<project>` routes remain on the prior isolated client demo handler.
- Prices are illustrative build ranges. Domains, third-party hosting, actual transaction integrations, real authentication, live booking inventory, payment processing and agreed production scope are separate. The collection does not change existing Canvas plans or checkout.
- All businesses, service prices, availability, trip results, vehicle specifications, people, enquiries and bookings are illustrative. No real booking, account or payment is created.
- Demo accounts use explicit credential-free entry. Saved plans/builds stay in that browser, under per-site namespaced keys. No Canvas account data is requested.
- Pages have `noindex,nofollow`. No fictional brands are added to the public search sitemap.
- Each site uses external scripts under Canvas's existing CSP. No third-party JavaScript, payment keys or secrets are required.
- Photos are self-hosted in each site's `assets` directory with public source notes. The Veloce hero is a generated original concept asset, converted to WebP; its SVG identity and interactive vehicle illustration are code-native.
- Content is visible by default. Header/ordinary text entry motion uses transforms or initialized below-fold animation. Cinematic chapters intentionally transition within their pinned sequence; reduced-motion versions expose the content without a long pinned scroll.
- The cinematic effects use scroll position as a timeline, not scroll hijacking. They are responsive effects rather than a streamed video file.

## Source and build

`public/price-demos/{1..7}` contains each site's HTML, CSS, JS and assets. `shared/price-demos.js` contains the catalogue, introductions and narrow static routing adapter. `tools/build.mjs` copies that module into the Pages build and rewrites its worker import.

Run `node tools/preview-price-demos.mjs` for a local preview on `http://127.0.0.1:4208/demo`. Production build remains `npm run build`. No new package dependency is needed. Existing source and deployment instructions apply.

No automated tests were added or run for this request. Source/syntax compilation, production build, read-only delivery checks and visual preview are the validation work for these presentation demos.
