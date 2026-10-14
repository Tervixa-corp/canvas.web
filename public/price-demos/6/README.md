# Auralis Retreats — ₹60,000 Canvas showcase

Standalone, fictional premium hospitality website. Serve this folder at `/demo/6/site/`; the persistent Canvas badge returns to `/demo/6`.

## Experience

- Custom line-art SVG emblem; forest/ivory/gold editorial art direction and serif typography.
- Full-bleed photographic home and an immersive, three-chapter pinned landscape sequence. Scroll changes image framing, scale, chapter copy and progress. Chapter buttons navigate the sequence; small screens and reduced-motion visitors use direct chapter selection without a long pinned scroll.
- Home, hideaway collection, three individual retreat routes, nine room/villa configurations, rituals and philosophy pages.
- Live local stay planner: retreat, room type, arrival/departure, guests, room capacity and optional experiences.
- Date validation for 2–21 nights; breakfast included in fictional rates; larger guest parties use two studio/suite rooms or one four-person villa.
- Sample totals update immediately, with a saved-plan confirmation and credential-free member account.
- Browser-saved stays can be reopened, removed and viewed after signing out and entering the demo again.
- Responsive navigation, native dialogs, keyboard focus, descriptive image alternatives and reduced motion. No entrance-reveal observers hide already visible content.

## Scope

Properties, room rates, experiences and location associations are illustrative. Images are scenery, not evidence of an operating property. The planner cannot reserve inventory, collect payment or provide real authentication. Plans are stored on this browser only. This is not medical or wellness advice.

Photographs are self-hosted in `assets/` as decoded-and-verified WebP files, resized to a maximum source width of 1400 pixels at quality 80. `sources.json` records the public Unsplash source URLs, retrieval date, format, dimensions and file hashes. Font styles come from Google Fonts; image surfaces have colour fallbacks. Files use relative asset URLs and external JavaScript event listeners. Local storage keys begin `auralis-`.

JavaScript syntax was checked with Node. Browser interaction testing and deployment are owned by the parent task.
