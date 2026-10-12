# Canvas free AI research

Updated 12 October 2026. Gemini pricing, API project tiers, Google AI Pro developer benefits and additional free providers were reviewed again. No new age or account-eligibility review was performed. The broader plugin comparison below was researched on 11 October; exact Gemini and Mistral/Z.AI catalogue searches were also made today. No paid subscriptions, billing upgrades or plugins were enabled.

## Implemented

### Gemini authorization-key compatibility, 12 October

The original Gemini validation incorrectly required the legacy `AIza` prefix. Google now creates authorization keys by default; Google staff also confirm the `AQ.` prefix. The private settings field now accepts either format, with bounded visible-character validation followed by Google's read-only authentication/model check. Native catalogue requests use `x-goog-api-key`; OpenAI-compatible generation keeps the documented Bearer header. No credential is passed in a URL, added to Git or used in a generation during this repair. The default/fallback order was reviewed and remains conditional on the current checked key: Gemini 3.8 Flash, OpenRouter Nemotron 3 Ultra, Cloudflare Qwen3.8, then Groq GPT-OSS 120B. The owner saved a key privately and read access was confirmed at 13:59 IST on 12 October for all four supported models. Safe metadata confirmed the check belongs to the current sealed key. No inference was run.

Sources: [Google key types](https://ai.google.dev/gemini-api/docs/api-key), [Google staff clarification of AQ. keys](https://discuss.ai.google.dev/t/account-restricted-to-aq-prefix-keys-instead-of-standard-aiza-format/171571) and [OpenAI-compatible endpoint](https://ai.google.dev/gemini-api/docs/openai).

### OpenRouter connection added, 12 October

The private key field, encrypted backend storage, read-only key check and free-route generation proxy are implemented. The owner saved the key privately and read access was confirmed for all fourteen supported free routes at 02:19 UTC on 12 October. Safe metadata verified that the check belongs to the current sealed key and free-only routing is enabled. The account reported 0 used and 50 remaining of 50 daily free requests at that check; no inference was run. The live public catalogue currently lists fifteen free entries; fourteen generate website text and one is a dedicated safety classifier. All fourteen generation entries are explicitly allowlisted in the shared registry. Only entries whose complete reported pricing is zero and whose route has not expired become available after the key check.

The reviewed order now begins Gemini 3.8 Flash when connected, OpenRouter Nemotron 3 Ultra, Cloudflare Qwen3.8, then Groq GPT-OSS 120B. Other coding/reasoning models follow the shared recommended order. It is an inferred order, not a comparative generation benchmark. Manual choice is tried first. At most three actual model requests are made per Canvas job; shared OpenRouter quota failures skip its other models.

Every OpenRouter request has a hard zero-price cap and excludes paid tools/plugins. Current pricing is rechecked through the public catalogue; `provider.max_price` remains zero even if a price changes between checks. Upstream routing uses `data_collection: deny`; some catalogue models may have no compatible free endpoint and then fall back. Settings display the key API's daily free-request counts when supplied. No account credit purchase, billing upgrade or inference call was made. Customer prompt, brief and current HTML can go to the selected upstream model; private chat/attachment data is not automatically forwarded. Final public replies are shown, not private reasoning.

Sources: [live catalogue](https://openrouter.ai/api/v1/models), [free variants](https://openrouter.ai/docs/guides/routing/model-variants/free), [key access and limits](https://openrouter.ai/docs/api_reference/limits), [zero-price provider constraints](https://openrouter.ai/docs/guides/routing/provider-selection), [chat API](https://openrouter.ai/docs/api_reference/overview).

### Groq connection added, 12 October

The Groq backend proxy, private Studio settings field, read-only access check and model availability are implemented. The owner saved the key privately and model access was confirmed. No generation was run as part of connecting the provider. Supported models are `openai/gpt-oss-120b` and `openai/gpt-oss-20b`, both listed as production models with Free-plan limits. Groq's Qwen3.8 is labelled preview/evaluation-only in its current catalogue, so it is excluded from the customer route. Current documents list 8,000 tokens/minute for the GPT-OSS Free-plan models; Canvas reserves a conservative combined input/output budget, caps output and skips oversized drafts without cutting existing HTML. Provider errors can use Cloudflare's separate connection, with at most three actual model attempts per request. Key access checks do not run generation. Billing status is confirmed by the owner rather than exposed by the model API.

Automatic places Groq GPT-OSS 120B after the first supported Gemini, OpenRouter and Cloudflare choices when those are connected. If other keys are absent/disconnected, the nine-model Cloudflare route remains. The API table now reflects the connected Groq state.

Sources: [Groq production and preview models](https://console.groq.com/docs/models), [Free-plan limits](https://console.groq.com/docs/rate-limits) and [chat API](https://console.groq.com/docs/api-reference).

Cloudflare Workers AI remains the built-in generation provider; connected Groq, OpenRouter and Gemini routes are independent alternatives. The Cloudflare-only route now starts Qwen3.8 27B, GPT-OSS 120B, then GLM 4.7 Flash. This order is inferred from coding focus, available context and published capabilities; no comparative generation benchmark was run.

| Order | Model | Canvas use |
| --- | --- | --- |
| 1 | Qwen3.8 27B | Default for full-draft coding and large context |
| 2 | GPT-OSS 120B | Complex briefs and reasoning |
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

On 12 October the Canvas 8 studio/day and 6 customer/day caps were removed. Credits now settle measured tokens on success; failed jobs and unsuccessful fallbacks are free. Provider free allowances and rate limits still apply. See [usage-based credits](AI-CREDITS.md).

## APIs

### Additional provider review, 12 October

| Provider | Current primary-source finding | Canvas decision |
| --- | --- | --- |
| Mistral | Free mode enables API keys without a card. Monthly usage is shared; pay-as-you-go must stay off for this pilot. | Good next connection after the owner supplies a key and checks actual free models/limits. |
| Z.AI | Current pricing marks GLM-4.7-Flash and GLM-4.5-Flash input, output and cache prices Free. Newer GLM-5.x input/output remain paid. | Recommend exact free Flash routes as another independent provider; not connected. GLM-4.7 Flash is already available through Cloudflare. |
| Cohere | North Mini Code and Command A+ pages list free access for trial and production keys until rate limits, and separately direct production use to Model Vault. | Evaluate account access and customer-facing API use/Vault costs before connecting a direct fallback. North Mini Code is already available through OpenRouter. |
| NVIDIA NIM | Hosted Developer Program access is documented for prototyping/evaluation; production has a separate path. | Do not place its developer trial in the customer production fallback. NVIDIA models already have OpenRouter routes. |
| Cerebras | Current docs state a $5, 30-day trial after a verified payment method, with no permanently renewing free tier. Older snippets describe a retired free offering. | Exclude from the recurring zero-budget route. |
| Hugging Face | Current live pricing says Free users have no monthly inference credits. An older indexed page still says $0.10/month. | Follow live pricing; use for model discovery. No funded customer fallback connected. |
| Pollinations | Official pages describe earned Quest Pollen and a credit-based API. A reliable automatically renewing production allowance for this account was not verified. | Do not present earned/promotional credits as guaranteed recurring capacity. |
| SambaNova | A current recurring no-cost allowance could not be confirmed from accessible primary documentation in this pass. | Unverified; not connected or added to the fallback. |

Sources: [Mistral free-key quickstart](https://docs.mistral.ai/getting-started/quickstarts/studio/activate-and-generate-api-key), [Mistral plan usage](https://docs.mistral.ai/admin/billing-usage/subscriptions), [Z.AI pricing](https://docs.z.ai/guides/overview/pricing), [Cohere North Mini Code](https://docs.cohere.com/docs/north-mini-code-1.0), [Cohere Command A+](https://docs.cohere.com/docs/command-a-plus), [NVIDIA NIM FAQ](https://docs.api.nvidia.com/nim/docs/product), [Cerebras limits](https://inference-docs.cerebras.ai/support/rate-limits), [Hugging Face live pricing](https://huggingface.co/docs/inference-providers/pricing) and [Pollinations](https://pollinations.ai/).

### Google AI Pro subscription

Google's current Developer Program documentation lists $10/month in Google Cloud credits for AI Pro and higher quotas on developer tools. Gemini API request/token limits are tied to the API project's tier in AI Studio; subscription status alone is not listed as a tier qualification. Eligible credits can support API/AI Studio usage through Cloud Billing, but a Prepay account may require an initial payment and an active positive prepaid balance. No credit redemption, billing activation or payment was performed. The owner saved a Gemini key privately; the backend confirmed read access for all four supported text models. Free tier and disabled billing are confirmed by the owner. Four documented free text routes are supported. Gemini 3.1 Pro Preview is excluded because its current pricing has no Free-tier input/output allowance. Google's free service may use submitted content to improve products; that disclosure appears in Canvas's service information and model guide.

| Provider | Verified offering | Decision |
| --- | --- | --- |
| Cloudflare | 10,000 Neurons/day, shared across account. Some models are paid-only. | Already connected; keep for current pilot. |
| Gemini | Four supported Free-tier text routes, with project/model-specific limits. AI Pro developer credits require a separate billing benefit setup. | Private key saved and read access confirmed for all four supported models. Free tier and billing off are owner confirmation, not verified by the models API. |
| Groq | Free GPT-OSS 120B/20B connection is active; organization/model token limits apply. | Already connected. Long drafts can exceed the bounded request budget and then use another provider. |
| OpenRouter | Free routes have shared rate/daily limits; this account reported 50 requests/day and 50 remaining at the connection check. | Owner key saved privately and read access confirmed for 14 supported :free routes. Current catalogue price checks and hard zero-price caps are enforced. |
| OpenAI API | Separate billing from ChatGPT subscriptions. | No recurring zero-cost entitlement verified for this account. |
| Claude API | Paid API; some paid subscriptions include API credits. Startup $1,000 offer currently over capacity. | No free recurring entitlement verified for this account; promotions are not a capacity guarantee. |
| Hugging Face | Current pricing lists no monthly inference credits for Free users; purchase or PRO required. | Useful model discovery, not funded generation. |
| Cerebras | $5 trial after verified payment method; expires in 30 days. Docs explicitly deny a permanently free tier. | Exclude from recurring zero-budget design. |
| GitHub Models | Official docs say playground, model catalog, inference API and BYOK are retired. | Exclude; source hosting is separate. |
| Mistral | Official quickstart says Free mode enables API access without a card. Monthly usage is shared across API, Studio and Vibe; pay-as-you-go can bill beyond it. | Good next connection with a Free-mode key and pay-as-you-go off. Account model access and quotas still need checking. |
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
