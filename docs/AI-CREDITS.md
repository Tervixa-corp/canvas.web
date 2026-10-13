# Usage-based AI credits

Reviewed 13 October 2026. This replaces the former fixed 20-credit generation / 10-credit edit policy and removes the eight studio requests/day and six customer requests/day controls.

## Customer rate

- Input: 3 Canvas credits per 5,000 tokens.
- Output: 3 Canvas credits per 2,000 tokens.
- Round the combined charge up to 0.01 credit.
- Use the same rate across all connected free models.
- Example: 5,000 input + 2,000 output = 6 credits; 12,000 input + 6,000 output = 16.20 credits. The owner selected exactly 3x the prior unrounded token rate.
- Input includes system instructions, the brief, current HTML and the edit request. A small requested edit can still read and rewrite a full page.
- Output includes reported reasoning where present, without double counting it. Reasoning content is neither returned nor stored.
- Cached input counts remain input work; cache/reasoning counters are informational subsets.

The UI and backend share the same preflight estimator. It uses UTF-8 size / 3 plus overhead and the largest output budget in the available fallback route. That estimate sets a hard maximum charge, not a claim of exact tokenisation. Reserve it once before inference. After a complete draft is saved, settle provider-reported usage up to that maximum and return the rest atomically. Canvas absorbs any excess usage above the reserved maximum. The browser may refuse a higher revised quote; it cannot set token counts or the charge.

If a provider omits valid counters, save the complete draft and waive its AI charge rather than inventing token usage. History clearly states that usage was unavailable. Failed jobs and unsuccessful fallback attempts cost the customer zero. Up to three model attempts, provider quotas, timeouts, context budgets and one active generation per project remain. There is no Canvas daily request-count cap.

## Accounting and safety

The original `supabase/token-credits.sql` migration introduced two-decimal accounting and tokens-v1. Apply `supabase/credit-rates-v2.sql` after the existing migrations, then deploy the Edge Function and Pages frontend/worker. New requests started by the updated backend use tokens-v2. Historical balances and charges are preserved; pending tokens-v1 jobs retain their original 1-credit rate, and tokens-v2 jobs use the 3-credit rate. The database accepts both token versions during rollout, while the backend controls the version for new requests. An outdated browser estimate is rejected before reserving a higher amount.

Existing service-role-only RPC permissions remain. The authenticated Edge Function and Worker secret protect start, progress and completion. Provider proxies accept only pending owned jobs and return final text plus a bounded allowlist of numeric usage counters. Keys, private reasoning and raw provider responses are not exposed.

Profile/project row locks protect reservations. Request IDs make retries idempotent. Completion, draft saving, balance release and charge recording share one transaction; failed saves roll back. Failed and abandoned jobs release the reservation once. Repeating completion/refund cannot charge or credit the balance again. A latest-version guard rejects a stale quote.

The clean AI workspace shows the maximum before sending and credits used beside saved replies. Detailed token accounting remains available in admin/billing history and service terms. Publishing requires no credit reserve. Admin Customers → Plans & credits shows paginated AI usage and charge history; Operations shows requests, tokens and credits used today without a daily ceiling.

The higher rate makes long drafts and full-page edits consume the allowance faster; it does not guarantee a fixed number of edits. Welcome credits remain 100. Apply supabase/free-ai-publishing.sql for zero-credit Canvas subdomain publishing and republishing, with no approval step for AI projects. Human builds retain their approval/payment requirement. New Canvas links are no longer offered; existing links continue to resolve. Owned-domain connections use no publishing credits. Paid AI checkout remains paused. No provider billing, paid routing, credit purchase or subscription redemption is enabled.

## Routing review

The measured order from the 12 October comparison is unchanged: Gemini 3.8 Flash (96), Gemini 3.5 Flash-Lite (91), North Mini Code (83), then the shared descending mark order. There are 22 selectable models and 18 in Automatic. This rate update changes no provider or model settings and runs no new inference benchmark.

## Provider references

- [OpenRouter usage accounting](https://openrouter.ai/docs/cookbook/administration/usage-accounting): native-token input/output counters, reasoning and cache details.
- [Groq chat completion reference](https://console.groq.com/docs/api-reference): response usage counters.
- [Cloudflare AI API schemas](https://developers.cloudflare.com/api/resources/ai/): optional prompt/completion/total usage.
- [Gemini OpenAI compatibility](https://ai.google.dev/gemini-api/docs/openai): the connected compatibility route and output budgets.

Builds, TypeScript compilation and read-only schema/deployment checks are suitable validation here. No test suites or live AI generations are run without the owner's request.
