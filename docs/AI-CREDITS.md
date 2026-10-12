# Usage-based AI credits

Reviewed 12 October 2026. This replaces the former fixed 20-credit generation / 10-credit edit policy and removes the eight studio requests/day and six customer requests/day controls.

## Customer rate

- Input: 1 Canvas credit per 5,000 tokens.
- Output: 1 Canvas credit per 2,000 tokens.
- Round the combined charge up to 0.01 credit.
- Use the same rate across all connected free models.
- Example: 5,000 input + 2,000 output = 2 credits; 12,000 input + 6,000 output = 5.40 credits.
- Input includes system instructions, the brief, current HTML and the edit request. A small requested edit can still read and rewrite a full page.
- Output includes reported reasoning where present, without double counting it. Reasoning content is neither returned nor stored.
- Cached input counts remain input work; cache/reasoning counters are informational subsets.

The UI and backend share the same preflight estimator. It uses UTF-8 size / 3 plus overhead and the largest output budget in the available fallback route. That estimate sets a hard maximum charge, not a claim of exact tokenisation. Reserve it once before inference. After a complete draft is saved, settle provider-reported usage up to that maximum and return the rest atomically. Canvas absorbs any excess usage above the reserved maximum. The browser may refuse a higher revised quote; it cannot set token counts or the charge.

If a provider omits valid counters, save the complete draft and waive its AI charge rather than inventing token usage. History clearly states that usage was unavailable. Failed jobs and unsuccessful fallback attempts cost the customer zero. Up to three model attempts, provider quotas, timeouts, context budgets and one active generation per project remain. There is no Canvas daily request-count cap.

## Accounting and safety

Apply `supabase/token-credits.sql`, then deploy the Edge Function and Pages worker/frontend. Wallets, ledger amounts and job charges become exact two-decimal numeric values. Existing balances, plans, published sites and historical job charges are preserved. Earlier jobs retain `legacy` billing; only new jobs use `tokens-v1`.

Existing service-role-only RPC permissions remain. The authenticated Edge Function and Worker secret protect start, progress and completion. Provider proxies accept only pending owned jobs and return final text plus a bounded allowlist of numeric usage counters. Keys, private reasoning and raw provider responses are not exposed.

Profile/project row locks protect reservations. Request IDs make retries idempotent. Completion, draft saving, balance release and charge recording share one transaction; failed saves roll back. Failed and abandoned jobs release the reservation once. Repeating completion/refund cannot charge or credit the balance again. A latest-version guard rejects a stale quote.

Customers see the maximum before sending, actual usage beside the saved reply and a low-balance publishing warning. Admin Customers → Plans & credits shows paginated AI usage and charge history; Operations shows requests, tokens and credits used today without a daily ceiling.

Welcome credits remain 100. First AI subdomain publishing remains 20 and republishing 5; free Canvas links and owned-domain connections use no publishing credits. Paid AI checkout remains paused. No provider billing, paid routing, credit purchase or subscription redemption is enabled.

## Routing review

The existing recommendation remains: connected Gemini 3.8 Flash first, OpenRouter Nemotron 3 Ultra, Cloudflare Qwen3.8, then Groq GPT-OSS 120B, followed by the shared 29-model order. The credit rate is independent of that order; no new model or benchmark claim was introduced.

## Provider references

- [OpenRouter usage accounting](https://openrouter.ai/docs/cookbook/administration/usage-accounting): native-token input/output counters, reasoning and cache details.
- [Groq chat completion reference](https://console.groq.com/docs/api-reference): response usage counters.
- [Cloudflare AI API schemas](https://developers.cloudflare.com/api/resources/ai/): optional prompt/completion/total usage.
- [Gemini OpenAI compatibility](https://ai.google.dev/gemini-api/docs/openai): the connected compatibility route and output budgets.

Builds, TypeScript compilation and read-only schema/deployment checks are suitable validation here. No test suites or live AI generations are run without the owner's request.
