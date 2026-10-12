# Canvas free AI research

Updated 12 October 2026. Cloudflare models, pricing, Gemini terms and Google AI Pro benefits were checked again. The broader provider/plugin comparisons below were researched on 11 October. No new paid subscriptions, billing upgrades or plugins enabled.

## Implemented

### OpenRouter connection added, 12 October

The private key field, encrypted backend storage, read-only key check and free-route generation proxy are implemented. The owner saved the key privately and read access was confirmed for all fourteen supported free routes at 02:19 UTC on 12 October. Safe metadata verified that the check belongs to the current sealed key and free-only routing is enabled. The account reported 0 used and 50 remaining of 50 daily free requests at that check; no inference was run. The live public catalogue currently lists fifteen free entries; fourteen generate website text and one is a dedicated safety classifier. All fourteen generation entries are explicitly allowlisted in the shared registry. Only entries whose complete reported pricing is zero and whose route has not expired become available after the key check.

Priority begins Groq GPT-OSS 120B, OpenRouter Nemotron 3 Ultra, then Cloudflare GPT-OSS 120B when all are connected. Other coding/reasoning models are interleaved by Canvas's recommendation for this task. It is an inferred order, not a comparative generation benchmark. Manual choice is tried first. There remain at most three actual model requests per Canvas job; shared OpenRouter quota failures skip its other models rather than repeatedly hitting the same daily allowance.

Every OpenRouter request has a hard zero-price cap and excludes paid tools/plugins. Current pricing is rechecked through the public catalogue; `provider.max_price` remains zero even if a price changes between checks. Upstream routing uses `data_collection: deny`; some catalogue models may have no compatible free endpoint and then fall back. Settings display the key API's daily free-request counts when supplied. No account credit purchase, billing upgrade or inference call was made. Customer prompt, brief and current HTML can go to the selected upstream model; private chat/attachment data is not automatically forwarded. Final public replies are shown, not private reasoning.

Sources: [live catalogue](https://openrouter.ai/api/v1/models), [free variants](https://openrouter.ai/docs/guides/routing/model-variants/free), [key access and limits](https://openrouter.ai/docs/api_reference/limits), [zero-price provider constraints](https://openrouter.ai/docs/guides/routing/provider-selection), [chat API](https://openrouter.ai/docs/api_reference/overview).

### Groq connection added, 12 October

The Groq backend proxy, private Studio settings field, read-only access check and model availability are implemented. The owner saved the key privately and model access was confirmed. No generation was run as part of connecting the provider. Supported models are `openai/gpt-oss-120b` and `openai/gpt-oss-20b`, both listed as production models with Free-plan limits. Groq's Qwen3.8 is labelled preview/evaluation-only in its current catalogue, so it is excluded from the customer route. Current documents list 8,000 tokens/minute for the GPT-OSS Free-plan models; Canvas reserves a conservative combined input/output budget, caps output and skips oversized drafts without cutting existing HTML. Provider errors can use Cloudflare's separate connection, with at most three actual model attempts per request. Key access checks do not run generation. Billing status is confirmed by the owner rather than exposed by the model API.

Automatic uses Groq GPT-OSS 120B first when access is confirmed, followed by the highest-ranked connected alternatives. If the key is absent/disconnected, the nine-model Cloudflare route below remains. The previous API table's Groq row describes the earlier unconnected state; this section is the current integration status.

Sources: [Groq production and preview models](https://console.groq.com/docs/models), [Free-plan limits](https://console.groq.com/docs/rate-limits) and [chat API](https://console.groq.com/docs/api-reference).

Cloudflare Workers AI remains the built-in generation provider; connected Groq and OpenRouter routes are now independent alternatives. Automatic mode now starts with **GPT-OSS 120B**, followed by **Qwen3.8 27B**, then **GLM 4.7 Flash**. All nine choices appear in the account's active model catalogue. This is Canvas's recommended order for website work, inferred from model size, coding focus and published capabilities; it is not a universal benchmark ranking or a claim from a generation test.

| Order | Model | Canvas use |
| --- | --- | --- |
| 1 | GPT-OSS 120B | Default for complex briefs and reasoning |
| 2 | Qwen3.8 27B | Detailed coding and large context |
| 3 | GLM 4.7 Flash | Coding and instruction following |
| 4 | Qwen2.5 Coder 32B | Focused code changes |
| 5 | Llama 3.3 70B | General instructions and page copy |
| 6 | Mistral Small 3.1 | Balanced layout, copy and coding |
| 7 | Qwen3 30B | Multilingual briefs and general coding |
| 8 | GPT-OSS 20B | Smaller reasoning option |
| 9 | Llama 3.1 8B | Lightweight, simple pages |

Selecting a model tries it first, then the highest-priority alternatives, with at most three attempts total. Requested/actual models are saved. GPT-OSS is an open-weight OpenAI model served by Cloudflare, not a connection to a ChatGPT subscription. Paid-only Cloudflare models are excluded.

Generation instructions now specify genuinely responsive desktop/phone layouts, stronger visual hierarchy, accessible navigation, honest feature limitations and preservation during edits. Output budgets were expanded. Generation remains a single HTML/CSS website starter; it cannot provision a working backend or payment service. Public replies and concrete change lists are requested alongside the HTML. The chat streams actual operation stages and model/fallback attempts, then saves the reply, changes and activity. Private reasoning fields are neither exposed nor stored.

Only complete HTML is saved. Response-text, chat-completion and final Responses API message formats are supported. Model/capacity errors and incomplete pages can trigger fallback, capped at three attempts with a shared 105-second deadline. Shared allowance exhaustion skips that provider and can try a different connected provider. A timed-out model does not start another in parallel. Fallbacks share the same Cloudflare allowance and do not add customer credit charges.

Failed jobs use the existing idempotent refund transaction. A committed completion is reconciled before claiming a refund. Lost browser responses check request history rather than generate again. At inspection, the three historical failed jobs all had refund records and none were pending. No customer generation was run in this update. Production builds and deployment checks are handled separately.

The existing safeguards remain 8 jobs/day for Canvas and 6/customer, resetting at 00:00 UTC / 5:30 AM IST. Failed attempts also count toward these anti-abuse limits. Provider allowance may be exhausted earlier.

## APIs

### Google AI Pro subscription

Google's current Developer Program documentation says AI Pro includes **$10 in monthly Google Cloud credits**. The benefit must be redeemed against an eligible billing account; it is not an unlimited public API allowance. No benefit redemption, billing activation or key was performed here. Gemini API terms require the API user to be at least 18 and prohibit API clients directed toward or likely to be accessed by under-18s. The owner's age and unrestricted customer access therefore prevent treating a personal Pro subscription as a ready Canvas Gemini connection. Gemini 3.8 Flash has a limited free API tier; Gemini 3.1 Pro Preview is paid. Provider privacy, eligibility and costs must be resolved before integrating either.

| Provider | Verified offering | Decision |
| --- | --- | --- |
| Cloudflare | 10,000 Neurons/day, shared across account. Some models are paid-only. | Already connected; keep for current pilot. |
| Gemini | Free access to selected models with rate limits; unpaid data can improve Google products. Terms require age 18+ and prohibit API clients likely to be accessed by under-18s. | Not suitable for the minor owner's own account or unrestricted teen-facing Canvas. |
| Groq | Free GPT-OSS 120B: 30 RPM, 1,000 RPD, 8,000 TPM, 200,000 TPD, organization-wide. Account holder must be 18+. | Possible future adult-managed connection; not connected. Long generation hits token caps before request caps. GPT-OSS is an open-weight OpenAI model, not ChatGPT subscription access. |
| OpenRouter | Free routes have shared rate/daily limits; this account reported 50 requests/day and 50 remaining at the connection check. | Owner key saved privately and read access confirmed for 14 supported :free routes. Current catalogue price checks and hard zero-price caps are enforced. |
| OpenAI API | Separate billing from ChatGPT subscriptions. | No recurring zero-cost entitlement verified for this account. |
| Claude API | Paid API; some paid subscriptions include API credits. Startup $1,000 offer currently over capacity. | No free recurring entitlement verified for this account; promotions are not a capacity guarantee. |
| Hugging Face | Current pricing lists no monthly inference credits for Free users; purchase or PRO required. | Useful model discovery, not funded generation. |
| Cerebras | $5 trial after verified payment method; expires in 30 days. Docs explicitly deny a permanently free tier. | Exclude from recurring zero-budget design. |
| GitHub Models | Official docs say playground, model catalog, inference API and BYOK are retired. | Exclude; source hosting is separate. |
| Mistral | Plan usage and API pay-as-you-go have different rules; account limits need confirmation. | No recurring free production entitlement verified; not integrated. |
| Pollinations | Authenticated generation and user-wallet API documented. | Recurring free production allowance not verified; not integrated. |
| Local models | No hosted inference fee, but hardware, electricity, uptime and secure endpoint needed. | Private development option, not dependable customer service when laptop is off. |

## Plugins

The 11 October review covered the callable installed tool inventory and two broad catalogue searches, which returned 63 distinct matches. On 12 October, a further broad builder/inference search and an exact Gemini/Groq/OpenRouter/Mistral search found no directly connected inference plugin for those providers. Search is explicitly non-exhaustive; this does not mean every plugin that exists was inspected. Installed status does not prove a paid account or full provider permissions. Owner-operated builder plugins are not automatically callable by customers on Canvas.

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
- [GPT-OSS 120B](https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/), [Qwen3.8 27B](https://developers.cloudflare.com/workers-ai/models/qwen3.8-27b/) and [Google Developer Program benefits](https://developers.google.com/profile/help/benefits)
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
