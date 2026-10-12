# Canvas model checks — 12 October 2026

The later full website comparison on the same day updates the default and fallback order. See [AI-WEBSITE-COMPARISON.md](AI-WEBSITE-COMPARISON.md). The results below preserve the earlier smaller draft checks.

## What was checked

The owner requested sequential live inference checks and fixes before removal. All 29 original routes received the same synthetic reply request, one at a time. Viable routes then received a small complete website request using the production instructions. No customer content or Canvas jobs were used. Tests consumed shared free provider allowances, not customer Canvas credits. The final route order is a Canvas recommendation for website work and observed availability, not a universal benchmark.

The first reply pass returned 16 successes and 13 failures. Gemini 3.8 subsequently replied, giving 17 original routes with a successful reply. Two added Cloudflare alternatives also replied. Seventeen routes completed a structurally complete synthetic HTML draft: 15 original routes and two alternatives. This checks that a small document can finish; it does not prove every larger customer brief or design will succeed.

## Original routes

| Provider | Model | Observed result | Decision |
| --- | --- | --- | --- |
| Cloudflare | Qwen3.8 27B | Reply and complete draft | Active; default first choice |
| Cloudflare | GPT-OSS 120B | Reply and complete draft | Active |
| Cloudflare | GLM 4.7 Flash | Reply and complete draft | Active |
| Cloudflare | Qwen2.5 Coder 32B | Reply and complete draft | Active |
| Cloudflare | Llama 3.3 70B | Reply and complete draft | Active |
| Cloudflare | Mistral Small 3.1 | Reply and complete draft | Active |
| Cloudflare | Qwen3 30B | Reply and complete draft | Active |
| Cloudflare | GPT-OSS 20B | Reply and complete draft | Active |
| Cloudflare | Llama 3.1 8B | Reply and complete draft | Active |
| Groq | GPT-OSS 120B | Reply and complete draft | Active; smaller request budget preserved |
| Groq | GPT-OSS 20B | Reply and complete draft | Active; smaller request budget preserved |
| Gemini | 3.8 Flash | Initial 503, reply on retry; draft 503 through compatible and native APIs | Kept; temporary high demand, no native API workaround found |
| Gemini | 3.5 Flash-Lite | Reply and complete draft | Active; replacement for legacy 2.5 route |
| Gemini | 3.1 Flash-Lite | Reply and complete draft | Active |
| Gemini | 2.5 Flash-Lite | 404, no longer available to new users, including native request | Paused; account eligibility cannot be fixed in Canvas |
| OpenRouter | Nemotron 3 Ultra | 404 free model training policy; Responses API also fails | Paused; current data restrictions retained |
| OpenRouter | Laguna S 2.1 | 404 free model training policy | Paused |
| OpenRouter | Inkling | 403 integration restriction; tool-enabled request also fails | Paused |
| OpenRouter | North Mini Code | Reply; small output test truncated; production 10,000 budget completes draft | Kept |
| OpenRouter | Nemotron 3 Super | 404 free model training policy | Paused OpenRouter route; working Cloudflare alternative added |
| OpenRouter | Gemma 4 31B | Upstream 429 twice | Kept manual only; temporary model-specific free capacity |
| OpenRouter | Inkling Small | 403 integration restriction; tool-enabled request also fails | Paused |
| OpenRouter | Laguna XS 2.1 | 404 free model training policy | Paused |
| OpenRouter | Nemotron 3.5 Lightning | 404 free model training policy | Paused |
| OpenRouter | Gemma 4 26B A4B | Upstream 429 twice | Kept manual only; working Cloudflare alternative added |
| OpenRouter | Apodex 1.1 Mini | Reply; small output test exhausts reasoning budget; 10,000 completes draft | Kept; tested production output allowance preserved |
| OpenRouter | Dots3 Note Preview | Reply; small draft exhausts reasoning; full budget and reasoning-disabled drafts both time out after 75 seconds | Kept manual only; no reliable draft fix confirmed |
| OpenRouter | Nemotron 3 Nano Omni | 404 free model training policy | Paused |
| OpenRouter | LFM2.5 2.6B | 404 free model training policy | Paused |

## Successful alternate routes

- Nemotron 3 Super on Cloudflare: exact ID @cf/nvidia/nemotron-3-120b-a12b; reply and complete draft passed. It uses documented low_effort and force_nonempty_content chat template options.
- Gemma 4 26B on Cloudflare: exact ID @cf/google/gemma-4-26b-a4b-it; reply and complete draft passed. Thinking is disabled with its documented chat template option.
- These share the existing Cloudflare free allowance. They do not add a new unlimited allowance or restore the denied OpenRouter endpoints.

## Routing and failure fixes

- 21 selectable routes; 18 eligible for Automatic. Dots and both rate-limited OpenRouter Gemma routes are manual only. Paused route names remain available for historical records.
- Shared default: Qwen3.8, followed by Groq GPT-OSS 120B, Cloudflare GPT-OSS 120B and Cloudflare Nemotron Super. The complete order is in shared/ai-models.js and appears in the workspace.
- OpenRouter upstream 429 blocks that model for the current request, rather than the entire provider. A genuine OpenRouter account limit still skips the provider.
- Provider errors, including Google's array-shaped errors, are classified into safe messages. Raw account data and keys never reach the customer.
- Individual provider timeout can fall back while the shared 105-second deadline remains. Actual inference attempts remain bounded to three. The old eight-request daily Canvas limit is not restored.
- Existing token credit accounting and failed-request refunds are preserved. No failed fallback is separately billed in Canvas.
- The two new model keys are added to the existing service-role-only workspace transaction allowlist. No customer plan, job or wallet is created or changed by the checks.
- Read access checks continue to make no inference calls. Saved provider model counts reflect active supported routes.

## Verification and cleanup

Production build passed. Focused checks passed for eight safe error classes, model selection, retained historical names, synthetic fallback after a capacity error, individual/global timeout distinctions, TypeScript compilation and the SQL model allowlist. The temporary Cloudflare diagnostic Worker was deleted. The temporary Supabase diagnostic function was replaced with an inert HTTP 410 response with no imports, keys or database access. The local private diagnostic permit was deleted. Only safe diagnostic results are retained in ai-model-checks-2026-10-12.json.

## Primary references

- [OpenRouter reasoning budget](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens)
- [OpenRouter error handling](https://openrouter.ai/docs/api_reference/errors-and-debugging)
- [OpenRouter provider selection](https://openrouter.ai/docs/guides/routing/provider-selection)
- [Inkling access and data conditions](https://openrouter.ai/thinkingmachines/inkling:free)
- [Gemini model deprecations and eligibility](https://ai.google.dev/gemini-api/docs/deprecations)
- [Cloudflare Nemotron Super](https://developers.cloudflare.com/workers-ai/models/nemotron-3-120b-a12b/)
- [Cloudflare Gemma 4 26B](https://developers.cloudflare.com/workers-ai/models/gemma-4-26b-a4b-it/)
