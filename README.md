# Tervixa Canvas

A personal web studio operated by Hritvik. Human website work is the main service. The AI starter is a limited way to explore one first project.

Canvas currently runs as a **controlled free pilot**. No paid cloud subscription, domain purchase, extra storage service or paid AI expansion is enabled by this change.

## Open the studio

- [Website](https://canvas.tervixa.in/)
- [Owner sign-in](https://canvas.tervixa.in/#/admin-login)
- [Account security](https://canvas.tervixa.in/#/security)
- [Operations and recovery downloads](https://canvas.tervixa.in/#/operations)
- [Customer directory and build guides](https://canvas.tervixa.in/#/users)
- [Private connections](https://canvas.tervixa.in/#/settings)
- [Public service status](https://canvas.tervixa.in/#/status)
- [Privacy and service information](https://canvas.tervixa.in/#/privacy)
- [Offline recovery reader](https://canvas.tervixa.in/backup-reader.html)
- Private source: Tervixa-corp/canvas.web

## Priorities for the free pilot

1. Enable the Canvas authenticator and privately replace the shared owner password. Enable two-step protection separately in GitHub, Cloudflare and Supabase. Factor enrollment requires a code from the owner's authenticator; it is not done automatically.
2. Keep encrypted records backups weekly and before changes. Export actual uploaded files separately from each project. Follow [RECOVERY.md](docs/RECOVERY.md).
3. Review Operations for storage, failed/delayed jobs, unpaid orders, pending launches, care expiry and account-closure requests.
4. Confirm Supabase SMTP and password-reset delivery privately. A verified Resend sending domain alone does not prove delivery.
5. Keep checkout closed until an eligible adult genuinely operates the approved Razorpay merchant account and privately saves its live keys and webhook secret. Razorpay requires the registering user to be at least 18. The parent controls their own approved KYC, settlement account and merchant responsibilities. Do not register the minor as the adult.
6. Review payment success, cancellation, webhook retries, invoices and access before opening real checkout. This implementation pass has not run payment or end-to-end tests.
7. Paid AI plans and credit packs remain paused until merchant setup and delivery capacity have been reviewed. Existing records and entitlements are preserved.

No server purchase or data centre is needed for this pilot. Free provider limits are shared across the studio and must be respected.

## Service and prices

Plans are selected on **New project**. Login opens the dashboard without forcing a purchase.

| Human plan | Build price | Included scope | Care from first launch |
| --- | --- | --- | --- |
| Launch | ₹4,999 | Up to 6 pages, 2 revision rounds | 30 days, 1 small content update/month |
| Signature | ₹9,999 | Up to 12 pages, 3 revision rounds | 90 days, 1 small content update/month |
| Advanced | Quoted by Hritvik | Written scope for complexity, animations, backend, payments and admin features | 180 days, 3 small updates/month |

Extra features, domains, renewal and external provider costs need separate agreement. Care does not promise unlimited redesigns. Timeline and response expectations are agreed in the conversation.

The first-project human Try and pay offer opens a brief and dashboard. It does not promise a finished human website before payment.

A first AI trial lasts 30 days, receives 100 welcome credits once, and supports one website. AI work costs 1 credit per 5,000 input tokens plus 1 per 2,000 output tokens, rounded up to 0.01. A displayed maximum is reserved; actual provider usage is settled on success and unused credits return. Failed jobs and unsuccessful fallbacks cost zero. Missing usage counters waive the AI charge. Canvas has no daily request-count cap; provider rate limits and free allowances still apply. No unlimited AI promise is made. Pro/Ultra and credit-pack prices are visible as planned prices but purchases are paused by both the interface and API.

## Publishing and files

- A **free Canvas link** is available at https://canvas.tervixa.in/s/your-name with zero publishing credits and no DNS purchase. It publishes the approved current version; customer human builds need verified payment.
- Actual Canvas subdomains and customer domains use the separate Cloudflare publishing connection and verified DNS/HTTPS. They remain pending until that connection is supplied. AI subdomain publishing costs 20 credits initially and 5 to republish; connecting an owned domain costs zero publishing credits. Domain registration and renewal are separate money costs.
- Static starter HTML is isolated by a sandbox Content Security Policy. It cannot use Canvas account privileges or pretend to provide a working backend. Larger custom applications use an agreed external deployment.
- HTML demos are limited to 500 KB; larger demos use an HTTPS URL.
- Project files use the owner's Windows laptop. Select any number together; send originals in 4 MB parts with progress, pause and retry. The laptop must be online and have enough disk space.
- New file contents are not stored in Supabase Storage or Cloudflare storage. Supabase keeps ownership and transfer metadata; Cloudflare Tunnel transports HTTPS to the loopback receiver. References are not automatically published.
- Signed download permissions expire after 10 minutes. Ownership and verified owner access are checked on the backend. Downloads need the laptop to be online.
- The companion encrypts project records, saved website versions and supported file bytes, then pushes to the private `canvas.customer-backups` repository. Large media remains local. See [LAPTOP-FILES.md](docs/LAPTOP-FILES.md) for backup bounds and recovery-key handling.

## Infrastructure

- Cloudflare Pages project: tervixa-canvas, production branch main.
- Supabase: sulaibnjkdipikqvgixe, Mumbai.
- Resend verified sending domain: tervixa.in. SMTP delivery still requires confirmation.
- KV namespace tervixa-canvas-status stores only a public status report.
- Scheduled worker tervixa-canvas-monitor checks Canvas database reachability and the four brand homepages every 30 minutes. It uses one small KV write per run (48/day) and no email or customer secrets.
- Availability notices appear in Operations and public status. **Email alerts are not connected.** A monitor hosted at Cloudflare shares some outage risks with the sites it checks; it is not an independent uptime guarantee.
- Public report and starter pages are cached. Compiled assets bypass the Pages Worker. Hidden browser tabs stop periodic workspace/chat refreshes, reducing avoidable free-tier requests.
- A frontend preview is enabled for codex/canvas. It shares the production Supabase API; it is **not an isolated database environment**. Do not use it for destructive database experiments or real payments.
- No subscription or billing plan was changed. No R2 bucket or paid backup retention was purchased.

See [FREE-PILOT.md](docs/FREE-PILOT.md) for the limits and daily routine.

## Backend and security

Apply migrations in order: schema.sql, customer-commerce.sql, project-plans.sql, free-pilot.sql, laptop-transfers.sql. Keep already-applied production migrations intact.

Deploy canvas-api with:
- supabase/canvas-api.ts
- supabase/free-pilot.ts
- supabase/laptop-transfers.ts
- shared/catalog.js

The function preserves verify_jwt=false because it performs its own Supabase getUser token validation, worker authentication and signed Razorpay webhook authentication. Do not expose service-role or runtime keys. Secrets saved by the owner are sealed by the backend and never returned to the browser.

Public customer tables use ownership/admin access policies. Once an account has a verified MFA factor, private API access and database policies require an aal2 session. Private settings, rate windows and audit tables deliberately have no customer access policies.

Application rate controls limit repeated messages, new projects, uploads, checkout and domain requests. New content is paused near a conservative database footprint safeguard. Core payment confirmation and refunds are not blocked by that content safeguard.

The audit trail records action types, times and project IDs; it does not duplicate chat contents, passwords or keys.

Payment verification creates the paid invoice, entitlement and account-chat notification in the same order transaction. Existing locking/idempotency protections remain in place.

Authentication passwords, OAuth applications, SMTP credentials, sealed runtime settings and customer file bytes are not contained in a records export. The separate private backup repository includes encrypted record exports and supported received file bytes. Its recovery key is held separately, outside GitHub.

## Local build and changes

Run npm run build to create the frontend and Pages runtime. tools/build.mjs adds the Worker and routes. No tests were added or run in this implementation pass.

Use normal Git commits and Cloudflare deployment history for code rollback. Reverting frontend code does not roll back customer data or payment events. Keep database changes additive.

## AI provider routing

### Gemini Free tier and routing reviews

Gemini credentials are opaque: the validator accepts bounded visible ASCII rather than requiring a legacy prefix. Google AI Studio creates service-account-bound authorization keys by default, including the `AQ.` format. Existing explicitly restricted standard `AIza` keys can still work. The native model-list check uses `x-goog-api-key`; Google's OpenAI-compatible generation endpoint uses `Authorization: Bearer`. Credentials never appear in URLs. See [Google's current key guidance](https://ai.google.dev/gemini-api/docs/api-key) and [compatibility endpoint](https://ai.google.dev/gemini-api/docs/openai). Authentication format support does not prove key permissions, quota or successful generation. The shared recommendation still puts Gemini 3.8 Flash first only after the current saved key's model check passes; otherwise it starts with the next connected model.

Studio settings includes a private Gemini field. The owner saved a key privately and Google's read-only check confirmed all four supported text models on 12 October. Safe metadata verified that the access check belongs to the current sealed key. Supported exact text models are `gemini-3.8-flash`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite` and `gemini-2.5-flash-lite`, whose Free-tier input/output pricing was checked on 12 October. Only models returned for the key with `generateContent` and valid input/output limits become available. Saving reads metadata without inference. Metadata does not expose billing tier or generation quota; Free tier and disabled billing are the owner's confirmation. Disconnect before linking a billing account. Canvas does not redeem AI Pro credits, activate Google billing or enable paid models/tools.

Encrypted-key storage, MFA/admin checks and worker/pending-job checks match the existing provider integrations. Generation calls Google's fixed OpenAI-compatible endpoint, with low reasoning effort for current models and none for legacy 2.5 Flash-Lite. Only final message content returns. Google can process the brief, request and current HTML; Free-tier data-use information appears in service information and the model guide. Private project chats/files are not automatically forwarded.

The shared registry controls the selector, Automatic label and worker fallback order. `aiRoutingReview` records the review date. The project `AGENTS.md` requires reviewing free access, model fit and the default/fallback order in every AI provider/model update. This is a development convention, not a scheduled monitor or automatic connection of paid models.

Apply `supabase/gemini-models.sql`, deploy `canvas-api` including `supabase/gemini-provider.ts`, then deploy Pages. Sources: [Google pricing](https://ai.google.dev/gemini-api/docs/pricing), [API limits](https://ai.google.dev/gemini-api/docs/rate-limits), [AI Pro benefits](https://developers.google.com/profile/help/benefits), [credit billing FAQ](https://developers.google.com/profile/help/faq) and [Google compatibility endpoint](https://ai.google.dev/gemini-api/docs/openai).

### OpenRouter free routes

Connect a key in **Studio settings → OpenRouter AI connection**. Saving authenticates it with the read-only `/api/v1/key` endpoint and checks the public live model catalogue. Only explicit supported `:free` entries with zero prices and an unexpired route become available. An API key is not included in frontend assets or Git. Key replacement invalidates the old check; disconnecting removes its sealed key and connection record.

The Supabase proxy accepts only worker-authenticated requests for a pending job belonging to the signed-in customer. It rechecks current model prices (public catalogue cache up to five minutes) and enforces `provider.max_price` of zero for prompt, completion, request and image charges on every request. It does not enable paid routing, billing, plugins or tools. `data_collection: deny` restricts upstream routing to providers whose reported policies meet that constraint. Availability can therefore be lower than the catalogue's raw model count. Only final answer text returns to the worker; private reasoning is not read, saved or shown.

Fourteen supported free routes were listed on 12 October 2026: Nemotron 3 Ultra, Inkling, Laguna S 2.1, North Mini Code, Nemotron 3 Super, Gemma 4 31B, Inkling Small, Laguna XS 2.1, Nemotron 3.5 Lightning, Gemma 4 26B A4B, Apodex 1.1 Mini, Dots3 Note Preview, Nemotron 3 Nano Omni and LFM2.5 2.6B. Free/preview routes can expire or disappear. The dedicated content-safety classifier is excluded from website generation. This ordering is a Canvas recommendation inferred from task fit, not a measured universal quality ranking.

If the key API reports a daily free-request balance, settings show used/remaining counts at the last access check. Shared quota or account-credit restrictions block the OpenRouter provider for that job and try another connected provider. Canvas never buys OpenRouter credits. The wallet now settles token-based charges on success with idempotent credit returns; Canvas has no daily request-count cap. No inference was run during this connection implementation.

Apply `supabase/openrouter-models.sql` and include `supabase/openrouter-provider.ts` in the `canvas-api` bundle. Sources: [free variants](https://openrouter.ai/docs/guides/routing/model-variants/free), [key and limits API](https://openrouter.ai/docs/api_reference/limits), [provider constraints](https://openrouter.ai/docs/guides/routing/provider-selection) and [chat API](https://openrouter.ai/docs/api_reference/overview).

### Groq and Cloudflare

Groq can now be connected in **Studio settings → Groq AI connection**. The owner enters a key privately and confirms the account remains on Groq's Free plan. Saving checks the model catalogue without inference; only listed supported models become selectable. GPT-OSS 120B and GPT-OSS 20B are supported production models on the documented free plan. Qwen3.8 on Groq is currently a preview model, so this integration leaves it out of the customer production route; its Cloudflare option remains.

Groq keys are AES-GCM encrypted in private Supabase settings using the existing key protection mechanism. The browser receives connection status only. Generation uses a worker-authenticated Supabase proxy for a pending job owned by the signed-in customer; the key never crosses into the frontend, source repository or worker response. Replacing a key invalidates its previous access check. Disconnecting removes the private key and its connection record.

The current shared order starts with Gemini 3.8 Flash when connected, OpenRouter Nemotron 3 Ultra, Cloudflare Qwen3.8, then Groq GPT-OSS 120B. Only checked connected models participate. Website task fit and full-draft context drive this recommendation; it is not a measured quality benchmark. The route caps actual model requests at three, skipping a provider with an exhausted shared allowance or invalid connection. Groq 20B offers an additional smaller fallback. Provider limits, one active request per project and the displayed token-credit budget remain; the Canvas eight/day and six/customer caps have been removed.

Groq's documented Free plan currently allows 8,000 tokens/minute for each GPT-OSS model. Canvas budgets up to 7,500 estimated input + reserved output tokens using conservative UTF-8 accounting, leaving a margin, and caps output at 5,000 tokens with low reasoning effort. A request too large for that budget skips Groq without truncating the existing HTML. Actual provider token limits can still reject a request; those failures fall back and do not add a Canvas wallet charge. No billing plan or paid service tier is enabled by Canvas. Free-plan status is the owner's confirmation; the model-list API does not verify billing status.

Apply `supabase/groq-models.sql` and deploy `canvas-api` including `supabase/ai-providers.ts` and `shared/ai-models.js`, then deploy Pages. Runtime availability is returned in authenticated workspace data. Progress, public replies, saved model keys and idempotent refunds use the existing request history.

With no other connected provider keys, the free pilot uses Cloudflare Workers AI. Its reviewed order starts Qwen3.8 27B, GPT-OSS 120B and GLM 4.7 Flash. Nine Cloudflare choices share its account allowance. Two checked Groq models plus fourteen checked OpenRouter routes provide twenty-five choices. Four supported Gemini Free-tier text routes can increase that total to twenty-nine when actually listed for the saved key. No external paid API or billing upgrade is enabled. See [free AI research](docs/free-ai-research.md) for provider and Google AI Pro findings.

Model or capacity errors and incomplete output can move to the next model, with at most three attempts per job and a shared 105-second deadline. Shared allowance exhaustion and account connection errors skip the affected provider; a timed-out call does not start another in parallel. Only complete documents are saved. Failed jobs use the existing idempotent refund transaction; uncertain database outcomes ask the customer to check request history. Logs contain model IDs and safe reason codes, never prompts or private code.


## AI project workspace

New AI projects use the light prompt page at `#/ai`. Existing AI project links use `#/ai?project=<id>` and open the navy/violet/cyan workspace with coloured branding and the standard customer sidebar. The left pane shows saved requests, actual operation updates, model attempts, public replies and change summaries. The right pane contains Preview, Code, Web, Versions and Project tabs. On phones, switch between conversation and tools. Project holds plans, credits and the existing human handoff.

The selector and expandable model guide show only available connected models in recommended order. Manual choices are tried first, with at most three attempts including fallbacks. The database records requested/used models and public replies/activity. Raw private reasoning is never read from provider reasoning fields or shown in chat. Credit rates, refund handling and the shared free quota are unchanged. Paid providers are not configured.

AI desktop previews use a real 1440 × 900 iframe viewport; mobile previews use 390 × 844. A ResizeObserver scales the selected viewport to fit the pane or fullscreen without changing its internal responsive breakpoint. Human demo previews retain their existing sizing.

Code is read-only and can be copied or downloaded after an explicit click. Web browsing uses a sandboxed external iframe; websites that deny framing must be opened in a new tab. Browsing is manual and is not an AI research tool. No customer source, prompt or file is forwarded to a browsed website.

For this upgrade, apply `supabase/ai-workspace-upgrade.sql` before deploying the updated `canvas-api` and its relative dependencies, then deploy Pages. The worker streams bounded public activity events; the backend accepts progress only from an authenticated worker for the request owner. The Pages build copies the worker and model module into the output. No customer generation or automated tests were run in this update.

## Token-based AI credits — 12 October

See [AI-CREDITS.md](docs/AI-CREDITS.md) for the shared token rates, maximum reservations, settlement, missing-counter policy, user/admin displays and deployment order. The current default and fallback recommendation is retained.

## AI preview navigation — 12 October

Inline draft section links explicitly target the embedded document. Home/index and matching page-style section links stay inside Preview; missing destinations show a clear notice. Existing saved source is preserved, and inline sandbox restrictions remain. See [AI-PREVIEW-NAVIGATION.md](docs/AI-PREVIEW-NAVIGATION.md).
