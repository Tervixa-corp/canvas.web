# Canvas website comparison — 12 October 2026

## Method

All 29 original model routes and two newer Cloudflare alternatives received the same fictional Frame & Field brief and the same production Canvas system instructions. Requests ran sequentially using saved verified free connections. Provider-specific production parameters and output limits were retained. Groq has a smaller request budget, which is included in the observations; this is an evaluation of Canvas routes as users can use them, not identical compute budgets.

Thirteen complete sites were generated and inspected at 1440 × 1000 and 390 × 844. There are no fabricated websites for failed routes. Each successful output was processed like a Canvas draft: scripts/event handlers removed, DOMPurify applied, real section links prepared, then rendered in a sandboxed frame with external network requests blocked. Source structure, initial visibility, desktop/phone overflow, mobile navigation, native FAQ interaction, CSS animation definitions, reduced-motion behavior and screenshots were inspected. This is HTML/CSS architecture within the current Canvas draft constraints; no framework, backend, payment or JavaScript application was generated.

The score has 80 points for structured checks (architecture 15, navigation 15, responsiveness 20, motion 20, accessibility 10) plus 20 points of visual review. Accessibility checks are limited and are not a full WCAG audit. Motion tests inspect definitions and behavior, not FPS or every device. Failed drafts receive no design score. One sample per route cannot establish general model power. Gemini 3.5 and 3.1 are first and second according to the owner’s stated preference; several later routes scored higher than 3.1 on this brief. The remaining order uses observed quality, usable output and production fit. Gemma 26B is kept as a high-quality manual option because its 90-second generation exceeded the 80-second per-model production timeout.

## Active model order and observed results

| Order | Model | Score / 100 | Seconds | Finding |
| --- | --- | --- | --- | --- |
| 1 | Gemini 3.5 Flash-Lite · Google | 91 | 16.2 | The strongest complete response in this brief: coherent editorial palette and type, consistent project cards and a working native mobile menu. Its paper-like hero has depth, but it missed the requested native scroll-driven effect and exceeded the requested character target. |
| 2 | Gemini 3.1 Flash-Lite · Google | 74 | 35.1 | Strong editorial type and a readable, restrained layout. Mobile navigation is hidden without a replacement. The hero is flat geometric art rather than the requested 3D object. Second position is the owner's preference, not its measured score rank. |
| 3 | North Mini Code · OpenRouter | 83 | 70.3 | All semantic landmarks, reusable variables, native FAQ and mobile navigation passed. Scroll-driven CSS is present. The hero illustration and typography are basic, and the hero uses excessive empty space. |
| 4 | Gemma 4 26B · Cloudflare | 84 | 90.2 | A coherent serif-led layout with a genuine wireframe cube and reusable styling. It hides navigation on phones. This complete draft took 90 seconds, exceeding the production per-model timeout; manual option only. |
| 5 | GPT-OSS 120B | 78 | 34.8 | Working mobile menu and FAQs with a recognizable animated CSS cube. The hero and page copy remain generic, and much of the first screen is empty. Reduced-motion handling does not suppress every long animation. |
| 6 | Qwen2.5 Coder 32B | 76 | 78.9 | Compact, functioning navigation and FAQs with a stacked phone layout. The hero uses a flat geometric panel and links retain default blue styling; it missed the requested 3D treatment. |
| 7 | GPT-OSS 120B · Groq | 76 | 7.0 | Fast output with an actual CSS cube and useful project cards, but mobile overflow and small navigation targets weaken the result. It omitted several semantic landmarks. |
| 8 | Nemotron 3 Super · Cloudflare | 75 | 30.6 | Readable compact cards, usable navigation and FAQs. The hero illustration was absent in the rendered view and the design was generic; it missed scroll-driven animation. |
| 9 | GPT-OSS 20B | 73 | 32.2 | Usable menu, project cards and FAQs. The first screen has large empty areas, weak hierarchy and a missing visible hero object. Long animations remain active in reduced-motion mode. |
| 10 | Qwen3 30B | 72 | 24.2 | Compact sections and a usable phone navigation layout. The dark header and tiny hero hierarchy do not match the requested editorial light-theme treatment well; its geometric hero is simple. |
| 11 | Mistral Small 3.1 | 72 | 72.7 | More CSS and an angular dimensional illustration, but blue/yellow colors depart from the requested palette, mobile overflow is present and the project layout is uneven. |
| 12 | GPT-OSS 20B · Groq | 64 | 3.8 | A more expressive headline, decorative depth and compact project cards. Mobile overflow, interaction checks that did not pass, and seven long animations persisting in reduced-motion mode reduce its usefulness. |
| 13 | Llama 3.3 70B | 64 | 39.7 | The pink diamond and weak desktop composition miss the requested palette and architectural style. It contains the sections but has mobile overflow and little hierarchy. |
| 14 | Qwen3.8 27B | Unscored | 120.2 | Generation timed out |
| 15 | GLM 4.7 Flash | Unscored | — | Comparison request TimeoutError |
| 16 | Gemini 3.8 Flash · Google | Unscored | 56.9 | Incomplete HTML document |
| 17 | Apodex 1.1 Mini · OpenRouter | Unscored | 37.2 | Incomplete HTML document |
| 18 | Llama 3.1 8B | Unscored | 120.4 | Generation timed out |
| 19 | Dots3 Note Preview · OpenRouter | Unscored | 81.2 | Generation timed out |
| 20 | Gemma 4 31B · OpenRouter | Unscored | 5.0 | This model reached its upstream free limit. Other models may still be available. |
| 21 | Gemma 4 26B A4B · OpenRouter | Unscored | 1.3 | This model reached its upstream free limit. Other models may still be available. |

## Paused routes

| Model | Same-brief result |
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

## Exact user brief

Frame & Field is a fictional independent architecture and interior-design studio. All projects, names, claims and quotes in this demo are fictional sample content.

Build a premium light-theme architecture studio website called Frame & Field. Audience: people looking for a thoughtfully designed home. Use ivory, dark ink and one restrained terracotta accent with distinctive editorial typography using system fonts. Deliver seven sections with IDs home, works, services, process, testimonials, faq and contact. A sticky translucent navigation must reach the real matching sections. Include a memorable split-layout hero with a CSS-built architectural 3D object; three sample project cards with clearly fictional project names; three services; a four-step process; clearly labelled sample testimonials; three native details/summary FAQs; and a contact CTA to mailto:hello@example.com explicitly labelled as a demo address. Include a visible route from every CTA to a section or that demo address. Add purposeful CSS hero entrance, card hover depth, a subtle ambient motion and a scroll-driven section effect where supported, with a visible-content fallback and prefers-reduced-motion support. Keep the first screen visible on initial load, with no delayed opacity-zero hiding. Mobile at 390px must have usable navigation, readable text and stacked layouts; desktop at 1440px must use the space well without oversized gaps. Use semantic HTML, unique IDs, accessible focus styles, inline CSS with reusable variables and no JavaScript. Use CSS illustrations or inline SVG, no network images, fonts, libraries or invented real business facts. Return a complete concise HTML document within 14000 characters, not a wireframe. Follow the required Canvas public handoff format.

## Detailed architecture and motion results

| Model | Architecture / 15 | Navigation / 15 | Responsive / 20 | Motion / 20 | Accessibility checks / 10 | Visual / 20 | Phone overflow | Scroll-driven CSS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Gemini 3.5 Flash-Lite · Google | 15 | 15 | 18 | 16 | 10 | 17 | No | No |
| Gemini 3.1 Flash-Lite · Google | 15 | 10 | 16 | 12 | 7 | 14 | No | No |
| North Mini Code · OpenRouter | 15 | 15 | 18 | 16 | 7 | 12 | No | Yes |
| Gemma 4 26B · Cloudflare | 14 | 10 | 18 | 16 | 10 | 16 | No | No |
| GPT-OSS 120B | 12 | 15 | 18 | 16 | 5 | 12 | No | No |
| Qwen2.5 Coder 32B | 14 | 15 | 18 | 12 | 8 | 9 | No | No |
| GPT-OSS 120B · Groq | 12 | 15 | 15 | 16 | 8 | 10 | Yes | No |
| Nemotron 3 Super · Cloudflare | 13 | 15 | 18 | 13 | 8 | 8 | No | No |
| GPT-OSS 20B | 12 | 15 | 18 | 16 | 5 | 7 | No | No |
| Qwen3 30B | 14 | 15 | 18 | 13 | 5 | 7 | No | No |
| Mistral Small 3.1 | 13 | 15 | 13 | 16 | 7 | 8 | Yes | No |
| GPT-OSS 20B · Groq | 14 | 6 | 13 | 16 | 5 | 10 | Yes | No |
| Llama 3.3 70B | 11 | 15 | 13 | 12 | 8 | 5 | Yes | No |

## Limits and safeguards

- Many outputs supplied basic entrances and hover effects but missed the requested scroll-driven effect. North Mini Code included scroll-driven CSS in its complete output.
- Large drafts can produce different results. Reasoning/output budgets, shared free quotas and transient capacity influence completion. Read-only connection access is not generation proof.
- Retries used the unchanged user brief. Apodex was also retried with a provider-supported reasoning-disabled setting; it returned a truncated document. Qwen3.8 and Llama 8B timed out again. GLM remained unfinished after generation/transport retries. No provider settings were changed to allow training, and no paid route or paid plan was enabled.
- No customer prompts, files, projects, jobs or Canvas credit balances were used by the comparison. Synthetic requests consumed shared provider free allowances.
- The temporary Cloudflare comparison Worker was deleted. The Supabase comparison function was replaced with an inert HTTP 410 response. The local private comparison permit was deleted.
- Generated sources, processed previews, screenshots and the local gallery are under output/model-comparison-2026-10-12. The private source repository contains this report and safe results; temporary permits and cloud credentials are excluded.

## References

- [Gemini Free-tier pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Cloudflare model catalogue](https://developers.cloudflare.com/workers-ai/models/)
- [Groq models and limits](https://console.groq.com/docs/models)
- [OpenRouter zero-price provider selection](https://openrouter.ai/docs/guides/routing/provider-selection)

