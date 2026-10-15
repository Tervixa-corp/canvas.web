# ORA Atelier — ₹1,00,000 digital flagship concept

Research date: 15 October 2026. Reference pages informed the design system and shopping journey; all brand and product content is original and fictional.

## Official references and decisions

- [51North — Delvaux Digital Flagship Store](https://51north.nl/case/delvaux-digital-flagship-store): the agency describes combining editorial storytelling, product understanding and an intuitive shopping path. Applied here as an editorial home, rich product detail pages, a material library, original journal articles, comparison and a complete local checkout flow.
- [Cartier watchmaking savoir-faire, official](https://www.cartier.com/en-us/la-maison/savoir-faire-%26-transmission/savoir-faire/watchmaking-savoir-faire/): design form and material craft are presented through distinct stories. Applied as an original three-part proportion/surface/composition sequence and material study, without claiming Cartier methods or manufacturing capabilities.
- [Delvaux Chronicles, official](https://www.delvaux.com/en/chronicles): an editorial collection supports the brand world beyond catalogue pages. Applied through a dedicated journal index and two complete original articles.
- [Mazarine — Delvaux virtual showroom](https://www.mazarine.com/en/projects/delvaux): the case study demonstrates discovery through an immersive brand environment. ORA uses an original procedural watch explorer, not a replica of that project.

## Design approach

Warm chalk and mineral surfaces, a restrained wine accent, a custom code-native ORA wordmark and a serif/sans editorial system establish an independent design-house identity. Six original product concepts are rendered as detailed vector artwork. The interactive hero and watch detail pages progressively enhance that artwork with a real WebGL model: articulated metal links, crown, case, textured dial, hands, lighting and drag rotation.

The product explorer is not a photograph, scan or engineering model of a real manufactured watch. The vector artwork remains visible if WebGL is unavailable. The 3D renderer pauses when off-screen, limits pixel density and cleans up GPU resources on route changes. Reduced-motion mode removes ambient floating and moving hands while retaining direct exploration.

## Complete route inventory — 20 substantive routes

1. `/` — flagship editorial home and 3D watch.
2. `/collection` — complete catalogue with filtering and sorting.
3. `/timepieces` — watch catalogue and two-design comparison.
4. `/objects` — objects collection and Arc feature.
5. `/product/meridian` — graphite automatic concept.
6. `/product/solstice` — champagne dress-watch concept.
7. `/product/umbra` — midnight ceramic concept.
8. `/product/tide` — deep-blue steel concept.
9. `/product/arc` — sculptural stone desk-clock concept.
10. `/product/form` — cast-metal vessel concept.
11. `/atelier` — brand philosophy and three-part scroll-scrubbed craft sequence.
12. `/materials` — interactive material library.
13. `/journal` — editorial index.
14. `/journal/the-shape-of-time` — complete original design article.
15. `/journal/objects-that-stay` — complete original objects article.
16. `/services` — fit, care, presentation and substantive FAQs.
17. `/appointments` — local sample consultation planner.
18. `/bag` — line items, variants, quantities, removal and totals.
19. `/checkout` — delivery/presentation simulation and order confirmation.
20. `/account` — credential-free entry, order history, wishlist and appointments.

## Working interactions

Material filters, price sorting, two-watch comparison, wishlist, finish selection, fit/presentation variants, quantities, persistent sample bag, checkout simulation, local order history, appointment creation/removal and account sign-out are functional. Local storage keys begin `ora-atelier-`.

This is a fictional showcase, not an operating merchant. Product specifications, prices and warranties are not verified claims. The checkout does not ask for a real address, card, password or email. It never sends an order or charges money.

## Licensing and sources

- Product artwork, the procedural 3D model, dial textures, logo and editorial copy are original code-native work for this demo. No borrowed branded watch photos are used.
- Architectural/editorial images are self-hosted; `sources.json` records original public Unsplash URLs, dates, dimensions, format and hashes. [Official Unsplash license](https://unsplash.com/license).
- Self-hosted Three.js ES modules come from the workspace's installed `three` package. Its MIT notice is retained in `vendor/THREE-LICENSE.txt`.
- Google Fonts Latin subsets for DM Sans and Cormorant Garamond are self-hosted through `fonts.css`; OFL notices are retained in `assets/fonts/`. System fallbacks are defined.

JavaScript syntax compilation was performed. No browser UI, interaction tests, commits or deployment were run by this subtask.
