# Canvas free AI research

Checked 11 October 2026. No new paid subscriptions, billing upgrades or plugins enabled.

## Implemented

Cloudflare Workers AI remains the generation provider. Default: Qwen2.5-Coder-32B-Instruct, chosen for its coding focus within the existing free pilot. Fallbacks: GLM-4.7-Flash, then Llama-3.1-8B-Instruct-FP8. Qwen3-30B-A3B-FP8 is also available as a manual model choice. Selected models are tried first with the existing bounded fallback route, and requested/actual model keys are saved in request history. All IDs appear in the active model API. The old unqualified Llama model is absent and its documentation redirects to an unavailable-model page. This is the identified configuration defect; the old generic error did not retain provider diagnostics.

Only complete HTML is saved. Both response-text and chat-completion formats are supported. Model/capacity errors and incomplete pages can trigger fallback, capped at three attempts with a shared 105-second deadline. Daily allowance exhaustion stops immediately. A timed-out model does not start another in parallel. Fallbacks share the same Cloudflare allowance and do not add customer credit charges.

Failed jobs use the existing idempotent refund transaction. A committed completion is reconciled before claiming a refund. Lost browser responses check request history rather than generate again. At inspection, the three historical failed jobs all had refund records and none were pending. No customer generation was run in this update. Production builds and deployment checks are handled separately.

The existing safeguards remain 8 jobs/day for Canvas and 6/customer, resetting at 00:00 UTC / 5:30 AM IST. Failed attempts also count toward these anti-abuse limits. Provider allowance may be exhausted earlier.

## APIs

| Provider | Verified offering | Decision |
| --- | --- | --- |
| Cloudflare | 10,000 Neurons/day, shared across account. Some models are paid-only. | Already connected; keep for current pilot. |
| Gemini | Free access to selected models with rate limits; unpaid data can improve Google products. Terms require age 18+ and prohibit API clients likely to be accessed by under-18s. | Not suitable for the minor owner's own account or unrestricted teen-facing Canvas. |
| Groq | Free GPT-OSS 120B: 30 RPM, 1,000 RPD, 8,000 TPM, 200,000 TPD, organization-wide. Account holder must be 18+. | Possible future adult-managed connection; not connected. Long generation hits token caps before request caps. GPT-OSS is an open-weight OpenAI model, not ChatGPT subscription access. |
| OpenRouter | Free plan lists 50 requests/day across free models. Terms require 18+. | Possible future adult-managed connection; explicit free routes and cost limits needed. |
| OpenAI API | Separate billing from ChatGPT subscriptions. | No recurring zero-cost entitlement verified for this account. |
| Claude API | Paid API; some paid subscriptions include API credits. Startup $1,000 offer currently over capacity. | No free recurring entitlement verified for this account; promotions are not a capacity guarantee. |
| Hugging Face | Current pricing lists no monthly inference credits for Free users; purchase or PRO required. | Useful model discovery, not funded generation. |
| Cerebras | $5 trial after verified payment method; expires in 30 days. Docs explicitly deny a permanently free tier. | Exclude from recurring zero-budget design. |
| GitHub Models | Official docs say playground, model catalog, inference API and BYOK are retired. | Exclude; source hosting is separate. |
| Mistral | Plan usage and API pay-as-you-go have different rules; account limits need confirmation. | No recurring free production entitlement verified; not integrated. |
| Pollinations | Authenticated generation and user-wallet API documented. | Recurring free production allowance not verified; not integrated. |
| Local models | No hosted inference fee, but hardware, electricity, uptime and secure endpoint needed. | Private development option, not dependable customer service when laptop is off. |

## Plugins

Reviewed the callable installed tool inventory and two broad catalogue searches, which returned 63 distinct matches. Search is explicitly non-exhaustive; this does not mean every plugin that exists was inspected. Installed status does not prove a paid account or full provider permissions.

| Plugin / group | Available role and limits |
| --- | --- |
| Base44 — installed | Free: 25 message credits, 100 integration credits/month, up to 5 apps. Prototype builder, not unlimited customer generation. |
| Lovable — installed | Free: 5 daily build credits capped at 30/month; shared workspace allowances. Not a verified free unlimited Canvas API. |
| Replit — installed | Starter has daily Agent allowance with monthly cap, Lite build, one published app that expires after 30 days. AI integrations require Core. |
| Wix — installed | Free AI building in Wix; custom domains require paid website plans. No free general-purpose Canvas code-generator API verified. |
| Hugging Face — installed | Model/Space discovery; inference billing separate. |
| Cloudflare — installed, account access confirmed | Hosts Canvas and supplies Workers AI. |
| Sites and Codex local tooling — callable | Owner-led website generation/export in this conversation, not a public inference API for customers. |
| GitHub, Supabase, Vercel, Render, Railway | Source, backend and deployment workflows. No free general AI inference allowance supplied by installation. |
| Figma, Canva, Adobe | Design/media work; no free customer website-generation API entitlement verified. |
| Context7, Firecrawl, search tools | Documentation and research, not inference providers. |
| Floot — not installed | Free 100 build actions/day, 5 projects. Hosting gets one-time $3 credit, no recurring free allowance; custom domains and in-app AI need paid provisions. Exclude from the zero-budget production generator. |
| Webflow, WordPress.com, WPVibe, WPWriter — not installed | Site/CMS tools. No free customer code-generation API verified. |
| MagicPath — not installed | Design/prototyping; no recurring free Canvas generation API verified. |
| Higgsfield, OpenArt — not installed | Creative generation/site tools. No unlimited or recurring free customer generation API verified. |
| OpenAI Developers — not installed | Development guidance; installation does not grant free OpenAI API usage. |
| Other catalogue matches | Domain-specific office, analytics, mail and research tools, without a verified Canvas code-generation entitlement. |

## Recommendation

Keep the repaired Cloudflare route for the small free pilot and human website work as the main service. Add an independent provider only after eligible account ownership, commercial terms, privacy, free quota and private server key are confirmed. No automatic paid fallback. A free API quota belongs to an account; it is not an unlimited promise to each customer.

## Primary sources

- [Cloudflare models](https://developers.cloudflare.com/workers-ai/models/), [pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) and [errors](https://developers.cloudflare.com/workers-ai/platform/errors/)
- [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing) and [terms](https://ai.google.dev/gemini-api/terms)
- [Groq limits](https://console.groq.com/docs/rate-limits) and [agreement](https://console.groq.com/docs/legal/services-agreement)
- [OpenRouter pricing](https://openrouter.ai/pricing) and [terms](https://openrouter.ai/terms)
- [OpenAI API billing](https://help.openai.com/en/articles/9039756-managing-billing-settings-on-the-chatgpt-web-and-api-platform)
- [Claude pricing](https://claude.com/pricing) and [startup availability](https://claude.com/programs/startups)
- [Hugging Face pricing](https://huggingface.co/docs/inference-providers/pricing)
- [Cerebras trial and limits](https://inference-docs.cerebras.ai/support/rate-limits)
- [GitHub Models retirement](https://docs.github.com/en/github-models)
- [Mistral subscriptions](https://docs.mistral.ai/admin/billing-usage/subscriptions) and [Pollinations docs](https://gen.pollinations.ai/)
- [Base44 pricing](https://base44.com/pricing), [Lovable pricing](https://lovable.dev/pricing), [Replit Starter](https://docs.replit.com/billing/plans/starter-plan), [Wix AI](https://www.wix.com/ai-website-builder), [Floot limits](https://floot.com/docs/platform/reliability-and-limits)

## Catalogue matches

| Plugin | Installation | Catalogue status |
| --- | --- | --- |
| Base44 | Installed | Available |
| Hugging Face | Installed | Available |
| Replit | Installed | Available |
| Lovable | Installed | Available |
| OpenAI Developers | Not installed | Available |
| Webflow | Not installed | Available |
| OpenAI Certified | Not installed | Available |
| Wix | Installed | Available |
| WordPress.com | Not installed | Available |
| Codex Security | Not installed | Available |
| Floot | Not installed | Available |
| Shopify | Not installed | Available |
| OpenArt | Not installed | Available |
| Tavily | Not installed | Available |
| ThoughtSpot SpotterCode | Not installed | Available |
| Higgsfield | Not installed | Available |
| TinyFish | Not installed | Available |
| Firecrawl | Installed | Available |
| Figma | Installed | Available |
| Ubersuggest | Not installed | Available |
| Microsoft Power BI | Not installed | Available |
| Azure Cosmos DB | Not installed | Available |
| BigQuery | Not installed | DISABLED_BY_ADMIN |
| Semrush | Not installed | Available |
| Context7 | Installed | Available |
| Omni | Not installed | Available |
| WPVibe | Not installed | Available |
| Superpowers | Installed | Available |
| GitHub | Installed | Available |
| MagicPath | Not installed | Available |
| Exa | Not installed | Available |
| Parallel Search | Not installed | Available |
| WPWriter | Not installed | Available |
| Otter.ai | Not installed | Available |
| Windsor.ai Facebook Ads | Not installed | Available |
| Railway | Installed | Available |
| Windsor.ai | Not installed | Available |
| Read AI | Not installed | Available |
| dbt | Not installed | DISABLED_BY_ADMIN |
| Pocket AI | Not installed | Available |
| HYPD AI - Paid Ads & Analytics | Not installed | Available |
| Blockscout Blockchain Data | Not installed | Available |
| Vercel | Installed | Available |
| FitAI Pro | Not installed | Available |
| Genspark AI Slides | Not installed | Available |
| Similarweb | Not installed | Available |
| HeyGen | Not installed | Available |
| Runway | Not installed | Available |
| Goodnotes | Not installed | Available |
| Google Calendar | Installed | Available |
| Google Drive | Installed | Available |
| Google Contacts | Not installed | Available |
| Flaim Fantasy | Not installed | Available |
| Gmail | Installed | Available |
| Outlook Calendar | Not installed | Available |
| Supermetrics Marketing Agent | Not installed | Available |
| Oracle Analytics | Not installed | Available |
| Stripe | Not installed | Available |
| GitBook | Installed | Available |
| Wispr Flow | Not installed | Available |
| Zoom | Not installed | Available |
| MongoDB Atlas | Not installed | Available |
| GSC Wizard | Not installed | Available |
