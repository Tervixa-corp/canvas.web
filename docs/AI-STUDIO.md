# Canvas AI workspace

## Customer flow

- Projects uses **Start conversation** for requirements, feedback and files. Attachments remain in the existing private conversation, including its plus button and download controls.
- New project shows the human website plans and domain options. An illustrated **Try Canvas AI** invitation appears above them. The public pricing page still explains AI pricing.
- The invitation opens `#/ai`. The customer names the project and uses the wide, light prompt box to describe the first website.
- Existing AI projects open `#/ai?project=<id>`. Earlier links to an AI project in the ordinary workspace also display the dedicated AI studio.
- Below the prompt are prompt ideas, preview and request history, approval and launch controls, saved versions, credits and AI plan controls.
- **Switch to a human website** shows Launch, Signature and an Advanced quote. The customer confirms the scope before switching. Try and pay remains limited to the first project.

## AI requests

Models and their shared fallback order are maintained in `shared/ai-models.js`. Cloudflare, Groq, OpenRouter and Gemini are connected using the owner’s verified free configurations. See `AI-MODEL-CHECKS.md` for the earlier connection checks and paused routes, and `AI-WEBSITE-COMPARISON.md` for the full website comparison and current ordering. Billing uses measured tokens with returned unused reservations, described in `AI-CREDITS.md`. There is no Canvas eight-request daily cap; providers retain their own free limits. Failed generations and unsuccessful fallback attempts do not consume customer credits.

The additive `supabase/ai-studio.sql` migration records the submitted prompt and saved version on `canvas_jobs`. The customer can read the last 100 request records for their own project. The UI describes request state from saved job records; it does not invent conversational model replies. Older requests without stored prompts are labelled as earlier requests.

The existing generation transaction still deducts credits atomically and refunds failed jobs. Its wrapper validates the project and preserves the request reference checks. Completed job records can point to retained drafts; the reference becomes null if an older draft is removed by the existing version retention policy.

## Human handoff

The handoff updates the existing project, preserving its ID, client folder mapping, website drafts, conversation, uploaded files, domain records, published website version and financial history. It records the previous AI scope in `ai_handoff`. It clears draft approval so the human delivery must be reviewed again.

The human plan is computed on the server from the shared catalog. AI credits and an AI plan payment do not pay for human development. The switch itself collects no payment. Fixed plans use the existing checkout; Advanced requires the owner's written quote. Admin project details show that the project originated with AI and display the selected human implementation scope.

Pending AI generation and open AI checkout orders prevent the handoff. This avoids changing the project while a generation or payment is still in progress. AI editing stops after switching. Previously published AI content stays online while the human website is prepared. The new human care period begins at the first human launch.

## Access and free pilot

The new RPC is available only to the server's service role. It checks project ownership, locks the customer's profile and project, and sets an empty search path. The Edge Function continues to validate the session and enforce configured MFA. Internal generation actions continue to require the existing private worker authentication.

Paid AI plans and credit packs remain disabled by the existing free pilot setting unless the owner later enables capacity and live payments. Their interface explains this status. This change does not enable billing, spend user credits automatically, send a customer message during deployment, or download attachments to a laptop.

## Source files

- `src/ai-studio.jsx` and `src/ai-studio.css`: dedicated light AI interface and mobile layouts.
- `src/main.jsx` and `src/project-plans.jsx`: routes, invitation and customer conversation shortcut.
- `src/admin.jsx`: handoff context for the owner.
- `supabase/ai-studio.ts` and `supabase/ai-studio.sql`: private history and human handoff.
- `supabase/canvas-api.ts` and `functions/worker.js`: generation integration and human payment status.
