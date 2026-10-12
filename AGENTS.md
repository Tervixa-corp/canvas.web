# Canvas AI updates

Inherit the parent Websites workspace conventions.

- Whenever AI providers or models are added or updated, review the default and complete fallback order in `shared/ai-models.js` during the same change. The selector, Automatic label and worker must use that shared order.
- Verify current model IDs, free pricing, context/output limits and connected-key availability with primary provider sources. Rank for website creation and full-draft edits; describe unmeasured ordering as a recommendation, not a benchmark result.
- Keep unconnected models out of the available selector and Automatic route. Adding a model entry alone does not confirm key access, generation success or capacity.
- Preserve the zero-budget pilot. No billing activation, credit purchases, paid fallback or automatic redemption of subscription benefits. Google API Free tier and disabled billing need the owner's confirmation because its model API does not report billing status.
- Keep keys encrypted on the backend. Never read decrypted keys for diagnostics, ask for keys in chat or include them in Git. Access checks must not run inference.
- Record each AI routing review and the provider findings in the project documentation. Do not schedule background reviews unless the owner requests them.
- Do not add or run tests unless the owner asks. Production builds, syntax compilation, source review and read-only access/deployment checks are appropriate.
