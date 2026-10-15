# Permanent website examples by budget

Created 14 October 2026; expanded 15 October 2026 for the owner's customer-facing Tervixa Canvas collection.

## Final collection — nine distinct businesses

| Introduction | Illustrative build budget | Fictional brand | Full pages / distinct views | Principal scope |
|---|---:|---|---:|---|
| `/demo/1` | ₹5,000 | Tervixa Solar | 6 | Local-service content, residential/commercial guidance, sample savings calculator and enquiry |
| `/demo/2` | ₹10,000 | Morrow Coffee | 12 | Café identity, full menu and individual item stories, favourites, visit planning and brand content |
| `/demo/3` | ₹20,000 | Stillwater House | 12 | Three full room pages, two experience stories, dining menus, filtered gallery, house story and stay enquiry |
| `/demo/4` | ₹30,000 | Atelier Form | 10 | Four substantial architectural case studies, studio, services/process, journal, comparison and project enquiry |
| `/demo/5` | ₹45,000 | Aero Atlas | 14 | Four destination guides, flight search/results/fares, interactive itinerary, stay concepts, editorial and saved journeys |
| `/demo/6` | ₹60,000 | Auralis Retreats | 19 | Cinematic landscape story, three retreat and room collections, spatial plans, dining, journeys, editorial and member stay planner |
| `/demo/7` | ₹80,000 | Veloce Motors | 18 | Actual 3D vehicle explorer, cinematic engineering narrative, model/ownership/editorial pages, configurator, comparison and saved garage |
| `/demo/8` | ₹1,00,000 | ORA Atelier | 20 | Actual 3D timepiece, six full product concepts, materials, craft narrative, comparison, local bag/checkout and account history |
| `/demo/9` | ₹1,50,000 | AETHER Residences | 24 | Actual 3D masterplan linked to floor selection and residence inventory, full property/lifestyle/editorial pages, shortlist, concierge and visit planner |

**Total: 135 full content pages or distinct application views.** These counts describe the current demonstration collection, not a promise that a production quote includes every shown feature or the same page quantity.

### What is counted

A full content route or a distinct substantial application screen is counted once. Hash routes and standalone HTML routes are both used. Project, room, destination and product detail pages add actual narrative, specifications, imagery or useful application state; they are not blank title variations.

Dialogs, lightboxes, filters, tabs, expanded FAQ items, configuration choices, individual days and form confirmations are not additional pages. AETHER's **108 illustrative inventory records are not counted as 108 pages**. Its 24-route inventory includes only the substantial page types listed in `public/price-demos/9/ROUTE-INVENTORY.md`. Alternative sample flight indices use the same fare-detail page type and do not inflate Aero Atlas's 14-view count.

## Entry and routing

The collection opens at `/demo`. Each `/demo/N`, for N from 1 through 9, is a Canvas-branded introduction with its illustrative price, scope, page/view count, real website preview and explicit **Continue to explore** link. The standalone website is served under `/demo/N/site/`. Persistent Canvas badges return visitors to that website's introduction.

These owner-authored permanent examples are separate from expiring client uploads. They do not use the 24-hour expiry, client approval state or backend lookup used by `/demo/<customer>/<project>`.

- `functions/worker.js` intercepts only `/demo`, `/demo/N` and `/demo/N/site...` on approved Canvas platform hosts.
- `shared/price-demos.js` uses the narrow numeric `[1-9]` matcher and maps site files to `env.ASSETS` under `/price-demos/N/`.
- The `/site` root is normalized to a trailing slash. Same-site asset redirects are rewritten to retain the public `/demo/N/site/` address.
- Other customer/project demo paths continue through the existing isolated client demo handler.
- GET and HEAD are supported; the worker removes response bodies for HEAD.
- Introduction pages and site responses are marked `noindex,nofollow`. Fictional brands are not added to the public search sitemap.

## Design progression and meaningful depth

The lower tiers retain their accepted visual direction while adding useful content. Stillwater keeps its cream/sage hospitality design and now has genuine room and experience routes rather than counting its booking dialog as a page. Morrow and Tervixa Solar also have complete navigable content inventories.

Atelier Form uses an asymmetrical editorial composition, oversized paired typography, full project stories and intentional material photography. Aero Atlas moves into a travel application with an immersive image-led introduction, substantial destination guides and a connected search → results → fare → itinerary → saved-journey flow.

Auralis introduces cinematic chapters, property and spatial-plan depth, a setting atlas, a longer editorial collection and a working sample stay planner. Veloce, ORA and AETHER add materially richer real-time 3D exploration and more substantial application flows alongside their full editorial content.

Page quantity alone is not used as a quality score. Art direction, original visual assets, information architecture, content depth, interactions, responsive behavior and production integration requirements all affect a real scope.

## Authentic 3D and cinematic motion

These are actual mesh-based WebGL experiences, not a photograph labelled as 3D:

- **Veloce Motors:** a self-hosted licensed Khronos CarConcept GLB is rendered by Three.js. The vehicle explorer supports real camera/mesh exploration and material/configuration changes. The asset's source and licensing metadata are retained in `public/price-demos/7/assets/car-model-license.md`. Its separately generated automotive hero is illustrative concept artwork, not evidence of a manufactured Veloce vehicle.
- **ORA Atelier:** an original procedural watch model has case, crown, articulated links, dial, hands, material lighting and direct drag exploration. Original vector product artwork remains as a fallback if WebGL is unavailable. It is not a scan or engineering model of a real watch.
- **AETHER Residences:** an original procedural two-tower architectural masterplan connects camera exploration, tower/floor selection and fictional residence state. The model and linked finder demonstrate a useful property workflow; they do not represent a real approved development.

Three.js and associated local files retain applicable license notices. Original conceptual diagrams, floor-plan studies, identities and other vector artwork are clearly distinguished from borrowed public photography.

Motion uses native scrolling and scroll position as a visual timeline. There is no wheel hijacking and no requirement to stream a video file. Ordinary content is visible from the first render; no observer hides already visible headings or introductory text. Cinematic chapters deliberately change within their defined sequence. Reduced-motion layouts expose the content directly or provide explicit chapter controls without requiring a long pinned journey. Mobile arrangements are separately responsive rather than desktop canvases simply shrunk down.

## Functional and privacy boundaries

All businesses, properties, products, people, schedules, prices, availability, performance specifications, enquiries, bookings and transactions are illustrative. No real production vehicle, hotel operation, retailer or property development is asserted.

- Demo accounts use explicit credential-free entry. They are not authentication systems and do not grant access to a real customer account.
- Saved plans, journeys, builds, bags, wishlists, shortlists, visits and sample orders use per-site local browser storage or current-session state. No Canvas account data, passwords or payment credentials are required.
- Enquiry forms preview locally. They do not send a lead or contact a business. Any name/email entered into a demonstration enquiry is not transmitted by that form.
- Flights and stays do not use live inventory. Selecting a sample fare or planning a stay does not reserve seats or accommodation.
- ORA's bag and checkout demonstrate line items, variants, quantities, totals and local order history. They do not request real card/address credentials, create a real order or charge money.
- AETHER's concierge, inventory, shortlist and visit planner are local interface demonstrations. They do not contact an agent, hold property, confirm availability or request a deposit.
- Actual authentication, communications, payments, booking engines, transaction processing and external service integrations need their own agreed production implementation.

The displayed budgets are illustrative website build ranges. Domains, external services, hosting requirements, actual transaction integrations, taxes and the final production scope must be agreed in a written quote. This collection does not change existing Canvas plans or checkout.

## Primary research and original implementation

Official websites were consulted for hierarchy, content structure and experience principles. Their identities, claims, copy and complete layouts were not reproduced. Supporting photographs are independent illustrative Unsplash references, not photos borrowed from these reference brands.

### Architecture and travel

- [Norm Architects](https://normcph.com/) — architecture taxonomy, project narratives and material-led editorial sequencing. Applied to Atelier Form's case-study depth and portfolio index.
- [Aman](https://www.aman.com/) — destination and experience hierarchy. Applied to the relationship between travel settings, dining, culture and stay planning.
- [Black Tomato](https://www.blacktomato.com/) — aspirational destination stories connected to journey planning. Applied to Aero Atlas's destination-to-itinerary flow.

### Retreats

- [Amanwella](https://www.aman.com/resorts/amanwella) — complete guest journey across place, accommodation, dining and experiences.
- [One&Only Mandarina treehouses](https://www.oneandonlyresorts.com/mandarina/stays/treehouses) — room experiences connected to landscape.
- [One&Only family itinerary](https://www.oneandonlyresorts.com/mandarina/experiences/family/itinerary) — useful day-by-day content structure.

### Luxury commerce

- [51North's Delvaux digital flagship case study](https://51north.nl/case/delvaux-digital-flagship-store) — editorial and product understanding connected to an intuitive shopping journey.
- [Cartier watchmaking savoir-faire](https://www.cartier.com/en-us/la-maison/savoir-faire-%26-transmission/savoir-faire/watchmaking-savoir-faire/) — distinct form and material stories, without claiming Cartier manufacturing methods.
- [Delvaux Chronicles](https://www.delvaux.com/en/chronicles) — brand content beyond catalogue pages.
- [Mazarine's Delvaux showroom case study](https://www.mazarine.com/en/projects/delvaux) — immersive discovery as an experience principle.

### Property exploration

- [One&Only Private Homes](https://www.oneandonlyresorts.com/private-homes) — ownership content related to setting and lifestyle.
- [Immersion](https://immersion.re/) — property exploration linked to useful filters and visit planning.
- [Mixed Estate](https://mixedestate.com/) — interactive masterplans and neighbourhood discovery.
- [Immersive Garden](https://immersive-g.com/) — controlled chapter-based destination storytelling.

Detailed decisions and complete route inventories are retained alongside the relevant sites:

- `public/price-demos/3/sources/design-notes.md`
- `public/price-demos/4/sources/design-notes.md`
- `public/price-demos/5/sources/design-notes.md`
- `public/price-demos/6/DESIGN-RESEARCH.md`
- `public/price-demos/8/DESIGN-RESEARCH.md`
- `public/price-demos/9/DESIGN-RESEARCH.md`
- `public/price-demos/9/ROUTE-INVENTORY.md`

## Assets, source and build

`public/price-demos/{1..9}` contains each site's HTML/CSS/JavaScript, local photographs, original visual assets and relevant source/license notes. `public/price-demos/previews/` contains the catalogue and gate previews. `shared/price-demos.js` owns metadata, introductions and static asset adaptation. `tools/build.mjs` copies this module into the Pages build and rewrites its worker import.

Public photographs are self-hosted and documented in per-site source manifests. [Unsplash's official license](https://unsplash.com/license) is retained as a licensing reference. Generated original concept visuals have saved prompts/source notes where applicable. Self-hosted fonts and local 3D dependencies retain their notices where supplied.

Run `node tools/preview-price-demos.mjs` for the local collection preview at `http://127.0.0.1:4208/demo`. The production build remains `npm run build`. Existing repository and deployment instructions apply.

## Validation record

No automated tests were added or run for this request. Source review, JavaScript syntax compilation, local asset-reference checks, production build, read-only delivery inspection and root-agent visual preview are the appropriate validation activities for this presentation collection. Any final production delivery status must come from the corresponding completed build/deployment result, not from this documentation alone.
