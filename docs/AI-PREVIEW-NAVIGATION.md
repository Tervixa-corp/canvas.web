# AI preview navigation repair

12 October 2026.

## Cause

AI drafts are one complete HTML document displayed through iframe srcdoc with a restrictive sandbox. The current saved draft has valid #introduction, #why, #services, #reviews and #contact links and matching section IDs. Native srcdoc links inherit Canvas's base URL unless they explicitly address the embedded document. That sent menu navigation toward Canvas rather than the draft.

Reference: [MDN iframe / embedded source](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#embedding_source_code_in_an_iframe).

## Change

- Prepare already-sanitized inline preview HTML in src/draft-preview.js.
- Point valid fragment destinations to about:srcdoc#<encoded-id>, staying in the isolated preview.
- Handle Home, root/index links and relative page-style links only when a matching section exists.
- Keep IDs and original layout; source versions are not rewritten.
- Disable missing local destinations and show a bounded explanation outside the draft. A missing HTML page is not silently invented.
- Preserve the empty inline sandbox: no scripts, extra origin privileges or top-level navigation permissions are enabled.
- Keep real uploaded folder demos on their existing multi-page source/bridge path.
- Guide future AI output to use real section anchors and matching IDs instead of absent page files or JavaScript-only navigation buttons.

The existing default and complete fallback order were reviewed and retained for this prompt update; no provider, model, free allowance or model capability claim was changed.

## Review

Production build and source/diff review. No test suite, live inference or credit-consuming regeneration is run for this repair. Existing drafts receive the preview fix when opened.
