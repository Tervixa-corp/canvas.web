# Canvas website comparison — 12 October 2026

## Ranking and method

The model selector, default and automatic fallback route now share descending comparison marks. There are no owner preference pins. Equal marks retain the previous relative order; unscored routes follow all scored routes. Automatic skips only routes marked manual after repeated timeouts or upstream limits. Eighteen complete drafts are available across 34 investigated routes: the 29 original routes, two Cloudflare alternatives and three direct Google candidates. Failed routes have no design mark and no invented website.

Every inference used the same fictional Frame & Field user brief. Original system instructions were preserved except documented concise-output guidance for Apodex and Dots. Providers have different output and free request budgets; the comparison measures Canvas routes as implemented, not equal compute budgets or universal model power. Requests ran sequentially, using saved free connections. No provider billing, training policy, customer job or wallet was changed by inference diagnostics.

All completed drafts were inspected at desktop 1440 × 1000 and phone 390 × 844 after the same Canvas sanitization: executable code removed, DOMPurify applied, real section links prepared, sandbox enabled and external network requests blocked. Generated sources were not hand-corrected for scoring. Eighteen route outputs were scored; the latest successful repaired output is used for a repaired route, with earlier attempts retained. The two complete Cloudflare Gemma outputs took 90 and 93 seconds.

Marks combine architecture 15, navigation 15, responsive layout 20, motion 20, limited accessibility checks 10 and visual review 20. Grading version 2 fixes three inspection issues: ancestor opacity is included when checking visibility, header links are recognized in native mobile menus, and FAQ clicks pass when they change either an open or closed state. The same revised checks were rerun for every completed original draft and every repaired output. This explains changes from earlier marks. Visual review covers hierarchy, palette, spacing, imagery and phone composition; it does not turn limited checks into a WCAG or FPS certification. A single fictional brief is a snapshot, not a general capability benchmark.

## Measured order

| Order | Model | Mark / 100 | Seconds | Finding |
| --- | --- | --- | --- | --- |
| 1 | Gemini 3.8 Flash · Google | 96 | 75.6 | Strong editorial design, a layered architectural 3D hero and illustrated project cards; legible phone layout and native menu. The output exceeded the concise character target, and the dark header CTA has weak text contrast. |
| 2 | Gemini 3.5 Flash-Lite · Google | 91 | 16.2 | The strongest complete response in this brief: coherent editorial palette and type, consistent project cards and a working native mobile menu. Its paper-like hero has depth, but it missed the requested native scroll-driven effect and exceeded the requested character target. |
| 3 | North Mini Code · OpenRouter | 83 | 70.3 | All semantic landmarks, reusable variables, native FAQ and mobile navigation passed. Scroll-driven CSS is present. The hero illustration and typography are basic, and the hero uses excessive empty space. |
| 4 | Gemma 4 26B · Cloudflare | 82 | 93.1 | The second complete draft took 93 seconds and includes a real wireframe 3D object and consistent serif typography. Desktop content starts flush at the left edge; project cards are grey placeholders, mobile navigation is hidden and initial hero text fades from transparent. |
| 5 | GLM 4.7 Flash | 79 | 146.9 | Readable editorial type, a CSS 3D form and reusable project cards. The hero object is cropped on desktop; the phone heading is narrow and the hamburger menu does not navigate. This complete draft took 147 seconds. |
| 6 | Gemma 4 26B · Google | 77 | 107.8 | Coherent palette, readable serif headline and a real 3D cube; phone layout has no horizontal overflow. Mobile section navigation is hidden and desktop content starts flush against the left edge; project cards are blank colour panels. |
| 7 | GPT-OSS 120B · Groq | 76 | 7.0 | Fast output with an actual CSS cube and useful project cards, but mobile overflow and small navigation targets weaken the result. It omitted several semantic landmarks. |
| 8 | Nemotron 3 Super · Cloudflare | 75 | 30.6 | Readable compact cards, usable navigation and FAQs. The hero illustration was absent in the rendered view and the design was generic; it missed scroll-driven animation. |
| 9 | Qwen2.5 Coder 32B | 73 | 78.9 | Compact, functioning navigation and FAQs with a stacked phone layout. The hero uses a flat geometric panel and links retain default blue styling; it missed the requested 3D treatment. |
| 10 | GPT-OSS 120B | 72 | 34.8 | Working mobile menu and FAQs with a recognizable animated CSS cube. The hero and page copy remain generic, and much of the first screen is empty. Reduced-motion handling does not suppress every long animation. |
| 11 | Qwen3 30B | 72 | 24.2 | Compact sections and a usable phone navigation layout. The dark header and tiny hero hierarchy do not match the requested editorial light-theme treatment well; its geometric hero is simple. |
| 12 | Gemini 3.1 Flash-Lite · Google | 71 | 35.1 | Strong editorial type and a readable, restrained layout. Mobile navigation is hidden without a replacement. The hero is flat geometric art rather than the requested 3D object. |
| 13 | GPT-OSS 20B | 70 | 32.2 | Usable menu, project cards and FAQs. The first screen has large empty areas, weak hierarchy and a missing visible hero object. Long animations remain active in reduced-motion mode. |
| 14 | Mistral Small 3.1 | 69 | 72.7 | More CSS and an angular dimensional illustration, but blue/yellow colors depart from the requested palette, mobile overflow is present and the project layout is uneven. |
| 15 | Apodex 1.1 Mini · OpenRouter | 65 | 31.1 | Complete markup with a 3D object, but many text and card containers stay transparent after executable code is removed. The mobile hamburger relies on missing JavaScript. This is a repaired generation route with poor instruction compliance on this sample. |
| 16 | GPT-OSS 20B · Groq | 64 | 3.8 | A more expressive headline, decorative depth and compact project cards. Mobile overflow, interaction checks that did not pass, and seven long animations persisting in reduced-motion mode reduce its usefulness. |
| 17 | Llama 3.3 70B | 64 | 39.7 | The pink diamond and weak desktop composition miss the requested palette and architectural style. It contains the sections but has mobile overflow and little hierarchy. |
| 18 | Dots3 Note Preview · OpenRouter | 61 | 36.7 | Complete markup with a wireframe cube, but essential copy and cards depend on a JavaScript scroll observer forbidden in Canvas drafts; after sanitization they stay invisible. The mobile menu is a script-dependent button. |
| 19 | Qwen3.8 27B | Unscored | 120.6 | Generation timed out |
| 20 | Llama 3.1 8B | Unscored | 120.2 | Generation timed out |
| 21 | Gemma 4 31B · OpenRouter | Unscored | 1.3 | This model reached its upstream free limit. Other models may still be available. |
| 22 | Gemma 4 26B A4B · OpenRouter | Unscored | 1.4 | This model reached its upstream free limit. Other models may still be available. |

## Implemented repairs

| Route | Implemented change | Observed result |
| --- | --- | --- |
| Gemini 3.8 Flash | Native Google text API, low thinking, 16,000 output tokens, 100-second route budget | Complete 33,057-character draft in 75.6 seconds; 96/100. |
| GLM 4.7 Flash | 6,000 completion-token cap; 155-second route budget | Complete 24,152-character draft in 146.9 seconds; 79/100. Streaming was unsuccessful and is not enabled. |
| Cloudflare Gemma 26B | 110-second route budget | Two complete drafts in about 90 and 93 seconds. The latest scored 82/100; now included in Automatic. |
| Google Gemma 26B | New direct native Google route, thinking disabled, 16,000 output tokens, 120-second budget | Complete 18,739-character draft in 107.8 seconds; 77/100. Uses the existing verified free Google connection. |
| Apodex Mini | Concise-output guidance, reasoning disabled, 16,000 output tokens | Complete in 31.1 seconds; 65/100. Poor instruction compliance hid much content after JavaScript was removed. |
| Dots3 Note | Concise-output guidance and reasoning disabled | Complete in 36.7 seconds; 61/100. Similar hidden-content problems keep it near the bottom. |

Automatic still attempts at most three models. A bounded 210-second overall generation window accommodates the slower verified routes. Each route has its own capped deadline; this does not create unlimited retries. Explicitly selecting a model tries it first. Credits remain based on provider-reported tokens; failed attempts do not incur an additional Canvas charge, and unused reservations return. The largest route output cap raises the preflight reservation ceiling to 16,000 output tokens; that ceiling is not a fixed charge.

## Unresolved routes and supported alternatives

- Qwen3.8 and Llama 8B repeatedly timed out with the full brief, including streaming and capped synchronous attempts. Earlier small-draft checks passed; they remain explicit manual choices and do not delay Automatic.
- OpenRouter Gemma 31B and 26B still returned upstream 429 limits. The direct Google 26B and Cloudflare 26B routes provide checked alternatives. No repeated-request loop or new-key workaround was added.
- Gemini 3.6 and direct Google Gemma 31B are listed for the existing Google key but both full and concise native generation attempts returned provider server/capacity errors. They have no mark and are not offered as working choices.
- Seven OpenRouter routes require a different training/data policy. The previous deny policy remains. The Cloudflare Nemotron Super route is a working alternative, but no verified equivalent route was found for every other model.
- Inkling and Inkling Small reject this integration, including a genuine tool-enabled request. No approved-app identity was impersonated. Gemini 2.5 Flash-Lite remains unavailable to this account under Google eligibility rules.

## Paused or unavailable candidates

| Model | Result |
| --- | --- |
| Nemotron 3 Ultra · OpenRouter | This model is unavailable under the studio’s data settings. |
| Inkling · OpenRouter | This model requires provider access that Canvas does not currently have. |
| Laguna S 2.1 · OpenRouter | This model is unavailable under the studio’s data settings. |
| Nemotron 3 Super · OpenRouter | This model is unavailable under the studio’s data settings. |
| Inkling Small · OpenRouter | This model requires provider access that Canvas does not currently have. |
| Laguna XS 2.1 · OpenRouter | This model is unavailable under the studio’s data settings. |
| Nemotron 3.5 Lightning · OpenRouter | This model is unavailable under the studio’s data settings. |
| Nemotron 3 Nano Omni · OpenRouter | This model is unavailable under the studio’s data settings. |
| LFM2.5 2.6B · OpenRouter | This model is unavailable under the studio’s data settings. |
| Gemini 2.5 Flash-Lite · Google | This legacy model is unavailable to this account. Choose a current model. |
| Gemini 3.6 Flash · Google | The selected model is temporarily unavailable. |
| Gemma 4 31B · Google | The selected model is temporarily unavailable. |

## Detailed checks

| Model | Architecture / 15 | Navigation / 15 | Responsive / 20 | Motion / 20 | Accessibility checks / 10 | Visual / 20 |
| --- | --- | --- | --- | --- | --- | --- |
| Gemini 3.8 Flash · Google | 15 | 15 | 18 | 20 | 10 | 18 |
| Gemini 3.5 Flash-Lite · Google | 15 | 15 | 18 | 16 | 10 | 17 |
| North Mini Code · OpenRouter | 15 | 15 | 18 | 16 | 7 | 12 |
| Gemma 4 26B · Cloudflare | 14 | 10 | 18 | 17 | 10 | 13 |
| GLM 4.7 Flash | 14 | 10 | 18 | 16 | 8 | 13 |
| Gemma 4 26B · Google | 14 | 10 | 18 | 17 | 7 | 11 |
| GPT-OSS 120B · Groq | 12 | 15 | 15 | 16 | 8 | 10 |
| Nemotron 3 Super · Cloudflare | 13 | 15 | 18 | 13 | 8 | 8 |
| Qwen2.5 Coder 32B | 14 | 15 | 18 | 9 | 8 | 9 |
| GPT-OSS 120B | 12 | 15 | 15 | 13 | 5 | 12 |
| Qwen3 30B | 14 | 15 | 18 | 13 | 5 | 7 |
| Gemini 3.1 Flash-Lite · Google | 15 | 10 | 16 | 9 | 7 | 14 |
| GPT-OSS 20B | 12 | 15 | 18 | 13 | 5 | 7 |
| Mistral Small 3.1 | 13 | 15 | 13 | 13 | 7 | 8 |
| Apodex 1.1 Mini · OpenRouter | 14 | 10 | 15 | 13 | 10 | 3 |
| GPT-OSS 20B · Groq | 14 | 6 | 13 | 16 | 5 | 10 |
| Llama 3.3 70B | 11 | 15 | 13 | 12 | 8 | 5 |
| Dots3 Note Preview · OpenRouter | 13 | 15 | 13 | 13 | 5 | 2 |

## Exact user brief

Frame & Field is a fictional independent architecture and interior-design studio. All projects, names, claims and quotes in this demo are fictional sample content.

Build a premium light-theme architecture studio website called Frame & Field. Audience: people looking for a thoughtfully designed home. Use ivory, dark ink and one restrained terracotta accent with distinctive editorial typography using system fonts. Deliver seven sections with IDs home, works, services, process, testimonials, faq and contact. A sticky translucent navigation must reach the real matching sections. Include a memorable split-layout hero with a CSS-built architectural 3D object; three sample project cards with clearly fictional project names; three services; a four-step process; clearly labelled sample testimonials; three native details/summary FAQs; and a contact CTA to mailto:hello@example.com explicitly labelled as a demo address. Include a visible route from every CTA to a section or that demo address. Add purposeful CSS hero entrance, card hover depth, a subtle ambient motion and a scroll-driven section effect where supported, with a visible-content fallback and prefers-reduced-motion support. Keep the first screen visible on initial load, with no delayed opacity-zero hiding. Mobile at 390px must have usable navigation, readable text and stacked layouts; desktop at 1440px must use the space well without oversized gaps. Use semantic HTML, unique IDs, accessible focus styles, inline CSS with reusable variables and no JavaScript. Use CSS illustrations or inline SVG, no network images, fonts, libraries or invented real business facts. Return a complete concise HTML document within 14000 characters, not a wireframe. Follow the required Canvas public handoff format.

## Artifacts and safeguards

The safe result JSON retains all attempts and request variants. The local gallery contains only real completed previews. Temporary diagnostic Workers were deleted, Supabase diagnostic functions were replaced with inert HTTP 410 responses, and local private permits were deleted after checking. Sources, processed previews, screenshots and a downloadable review archive live under output/model-comparison-2026-10-12, excluded from the private source repository. The repository includes this report and safe metadata.

## Primary references

- [Google API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini 3.8 model settings](https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash)
- [Gemma on the Gemini API](https://ai.google.dev/gemma/docs/core/gemma_on_gemini_api)
- [Cloudflare GLM settings](https://developers.cloudflare.com/workers-ai/models/glm-4.7-flash/)
- [OpenRouter zero-price and data routing](https://openrouter.ai/docs/guides/routing/provider-selection)
- [OpenRouter free request limits](https://openrouter.ai/docs/api_reference/limits)
