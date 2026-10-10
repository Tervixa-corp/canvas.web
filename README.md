# Tervixa Canvas

A personal website studio for Hritvik, with a Supabase account system and a private client workspace. Human website work leads the service; the AI assistant is an optional starter and refinement tool.

Interface colors, readable type sizes and component states are documented in [DESIGN.md](DESIGN.md).

## Destinations

- Website: https://canvas.tervixa.in/
- Admin login: https://canvas.tervixa.in/#/admin-login
- Admin connections: https://canvas.tervixa.in/#/settings
- Customer directory: https://canvas.tervixa.in/#/users
- Private source: https://github.com/Tervixa-corp/canvas.web
- Supabase project: `sulaibnjkdipikqvgixe`, Mumbai
- Cloudflare Pages: `tervixa-canvas`, GitHub `main`

## Everyday studio workflow

1. A client creates an account and selects a workspace plan or a human build. Every human plan has **Try and pay** (opens its project dashboard) and **Buy now** (opens the selected plan checkout). The selection survives password login, signup, confirmation links and OAuth redirects.
2. They discuss a brief with Hritvik in an account or project conversation. Starting a human project does not require buying an AI workspace plan.
3. In **Users**, the admin opens a customer to see their account, plans, credits and ledger, care dates, quotes, orders, paid invoices, projects, domains and conversations. The **Build guide** shows the included work and scope boundaries; it is separate from chat. The admin opens the customer's project, shares an HTML file or HTTPS demo URL, and sends an itemised quote with scope, timeline, revisions and any extra domain amount. Quotes can be classified as Launch, Signature, Connected, Care, Care Plus or a custom agreement.
4. The client accepts the quote, pays through Razorpay, reviews the demo and approves the current version.
5. Choose a Canvas subdomain, connect an existing domain, or request a separately quoted domain purchase. Pending requests are not described as live. Cloudflare checks DNS and HTTPS before activation.
6. Maintenance runs for the paid quote's agreed days or selected monthly/yearly care period. Care renewals follow an existing paid period. Exact dates and included updates are shown under the customer's plans and care. Renewal is a new fixed-period purchase.

Every verified successful payment creates a durable paid invoice and an account chat notification in the same database transaction as service activation. The invoice can be viewed or downloaded as a PDF by the customer and admin. Checkout verification and signed webhook retries use the same order lock, so the service, credits, invoice and notification are issued once. The Conversation screen checks for new messages every 12 seconds. A chosen or quoted plan is labelled unpaid until verification succeeds.

An HTML demo is a single file up to 500 KB; larger sites use a live preview URL. These limits are operational safeguards, not gigabyte storage packages. Complex customer apps and their assets receive an agreed deployment arrangement.

## Prices and credits

| Service | INR |
| --- | --- |
| Human Launch / Signature / Connected | From 4,999 / 9,999 / 19,999 one-time |
| Care / Care Plus | 699 / 1,499 monthly; 6,990 / 14,990 yearly |
| AI Trial | Free, first 30 days from registration |
| Pro | 499 monthly / 4,990 yearly, 200 credits each month |
| Ultra | 999 monthly / 9,990 yearly, 500 credits each month |
| Credit packs | 50 for 99; 150 for 249; 350 for 499 |

Accounts receive 100 welcome credits once. First successful AI website: 20; edit: 10; first subdomain publish: 20; republish: 5. Human builds include subdomain publishing. Connecting an existing domain uses zero publishing credits. Failed generations and failed publishing reservations are refunded transactionally. A warning appears at 20 credits, and an edit asks for confirmation if it would spend the first publishing reserve.

Trial: one website during the first 30 days. Pro: three new websites per calendar month; Ultra: ten. Credit-only access permits one new starter per calendar month. Included annual credits are granted monthly when the account next opens its workspace. Credits carry over; AI access requires an active period. Purchased packs extend credit access by at least 30 days.

AI runs on `@cf/meta/llama-3.1-8b-instruct`. This app limits generation to eight attempts across the studio per UTC day and six per account, in addition to the provider's free allowance. An unavailable model returns an honest capacity message and refunds credits. This is not an unlimited AI offer.

## Required owner connections

### Supabase authentication

Open the project's Authentication settings.

- Site URL: `https://canvas.tervixa.in`
- Allowed redirects: `https://canvas.tervixa.in/**`, `https://tervixa-canvas.pages.dev/**` and, during local work, `http://127.0.0.1:4196/**`.
- Configure a custom SMTP sender for customer confirmation and password-reset emails. Supabase's default sender is limited to project organization members.
- Enable Google and GitHub with your own OAuth application credentials. Their provider callback is `https://sulaibnjkdipikqvgixe.supabase.co/auth/v1/callback`.
- Enter provider secrets directly in Supabase. The app shows unavailable providers as disabled until enabled; it does not simulate sign-in.

The designated admin account was created through a one-time authenticated bootstrap. The bootstrap secret was removed immediately afterwards. No password or Supabase service-role key is in this repository.

### Razorpay

In Canvas Studio settings, enter Key ID, Key Secret and a webhook secret privately. Start with merchant test keys. Enable automatic capture in Razorpay.

Webhook URL: `https://sulaibnjkdipikqvgixe.supabase.co/functions/v1/canvas-api`
Subscribe to `payment.captured`. Set the same webhook secret in Razorpay and Canvas.

The server creates INR orders from the shared service catalogue, verifies the checkout signature, fetches the payment, and requires matching order, amount, currency and captured status. A signed webhook activates captured payments idempotently. No order grants credits or services from browser claims. Orders save a scope snapshot so later catalogue edits do not change an existing purchase. Purchases are fixed periods; recurring subscription debits are not enabled. The paid invoice is a payment acknowledgement and does not claim a GST registration or a GST charge.

### Cloudflare automatic customer publishing

The connected assistant can deploy Canvas, but its connector credentials are not available to the running website. Enter a scoped Cloudflare API token in Studio settings:

- Account: Cloudflare Pages Edit for the existing Tervixa account.
- Zone: DNS Edit for `tervixa.in` only.

The backend uses only the `tervixa-canvas` Pages project and validates subdomains with a `canvas-` prefix. Existing customer domains require their own DNS CNAME to `tervixa-canvas.pages.dev` and HTTPS verification. Domain purchases remain manual after the client accepts the quoted extra cost.

## Architecture and access

- React + Vite frontend; public publishable Supabase key only.
- Supabase Auth sessions are validated server-side for each protected action.
- Public tables use RLS and read-only browser grants. The service-only transactional function controls credits, quotas, invoices and publishing reservations.
- Admin membership is held in a private table; client-supplied user metadata does not grant privileges.
- Merchant and publishing secrets are AES-GCM encrypted using server-only key material and never returned to the browser.
- AI draft previews are sanitized and sandboxed. Published starter HTML has a restrictive response policy and cannot run scripts or credential forms.
- Cloudflare runtime secrets remain outside Git. Public runtime configuration is in Wrangler.
- The two private settings/admin tables intentionally deny direct browser access. Supabase's informational “RLS enabled without a policy” notice is expected for them. The default exposed event function's execution grants were revoked.

Public email registration, OAuth, actual payments and automatic customer domains require the owner connections above. A compiled build and a deployed homepage do not confirm those external integrations. The free Supabase project's password-protection settings should be reviewed in its dashboard; the compromised-password checker depends on the available Supabase plan.

## Local work

Run `npm install` then `npm run dev` for the UI at port 4196. `.env.local` contains only the public Supabase URL and publishable key. Run `npm run build` to produce `dist`, including the advanced Cloudflare Pages worker. The AI route runs on Cloudflare; the local Vite UI does not emulate that route.

Source map: `src/main.jsx` screens and routes, `src/commerce.jsx` customer details/conversations/checkout/invoices, `src/commerce.css` customer studio styling, `shared/catalog.js` public offers and authoritative checkout scope, `src/client.js` account/API client, `supabase/schema.sql` initial database, `supabase/customer-commerce.sql` additive customer and commerce upgrade, `supabase/canvas-api.ts` Edge Function, `functions/worker.js` AI and public-site delivery, `wrangler.jsonc` runtime bindings.

For a fresh database, apply the initial schema followed by the customer commerce upgrade. The upgrade retains the existing AI, credit reservation and publishing transaction logic. Deploy the Edge Function with both `supabase/canvas-api.ts` and its relative dependency `shared/catalog.js`. All customer writes remain server-only, and the new service/invoice tables use the same owner-or-admin read policies.

Push the working branch to GitHub `main` for Cloudflare deployment. Secrets, local sessions, generated output and dependencies are ignored. The admin contact is `hritvikkrishnansajeev@gmail.com`.
