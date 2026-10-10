# Canvas features by role

The customer workspace and owner studio are separate interfaces. An owner session opens `AdminWorkspace`; a customer session opens `Workspace`. Shared components receive explicit role context where needed. The admin module loads separately from the customer application.

## Feature catalogue

| Area | Customer view | Owner / admin view |
| --- | --- | --- |
| Public website | Studio introduction, human website services, LUMIIX showcase, pricing and how the process works | Manage delivery through the studio; public content is maintained in the private source repository |
| Sign-in | Email, Google and GitHub; confirmation and password reset; Facebook removed | Designated owner access, separate studio navigation and authenticator challenge when enabled |
| Starting point | Dashboard without a compulsory account-wide plan purchase | Studio overview: recent projects, approvals waiting, unpaid human builds, pending launches and readiness |
| Project plans | Select a plan when clicking New project; other projects retain their own plans | Create an agreed brief for a selected registered customer; no owner checkout or personal trial flow |
| Human website plans | Launch ₹4,999, Signature ₹9,999, Advanced quoted for the agreed capabilities | Review page, revision, integration and care boundaries; issue a written scope and final quote |
| Included care | 30 / 90 / 180 days from first launch; agreed small updates and fixes | View customer care records, end dates and care ending within 14 days |
| First-project offers | First-project Try and pay for a human brief, or a 30-day AI trial; welcome credits granted once | Record a customer's requested first-project offer when eligible; it never marks a payment as received |
| AI trial | One starter website, 100 welcome credits, generation and edits, saved drafts | Read the customer's AI plan, balance and access dates; help through their conversation |
| Credit handling | 20 generation / 10 edit / 20 first subdomain publish / 5 republish; free Canvas links use 0 publishing credits | Inspect customer balances and ledgers in customer details; no personal credit badge or purchase buttons |
| Credit safeguards | Warning near publishing reserve; unsuccessful jobs refunded; shared and per-user daily limits | View shared daily usage and failed/delayed jobs in Operations |
| Paid AI | Pro, Ultra and credit-pack catalogue exists, but purchases are paused for the free pilot | Read historical entitlements; monitor available free capacity before considering any future activation |
| Conversations | Private account and project conversations with Hritvik, including earlier-message history | Select a real customer, reply in their account/project thread and open their details; no owner-as-customer fallback |
| Demos | Preview HTML or HTTPS demos, send feedback and approve the current version | Upload an HTML demo up to 500 KB or share an HTTPS URL, with a customer conversation notification |
| Versions | Saved version history and restoration, with renewed approval | Review and restore a version for customer review; owner cannot approve it on the customer's behalf |
| Scope & quotes | Review and accept the written quote, then use connected checkout | Build guide shows what to implement and what requires another agreement; quote status is read-only in Payments |
| Orders & payments | Buy now, accepted-quote checkout and plan activation after verification | Paginated customer checkout orders and quotes, customer filter, payment references and paid scope |
| Invoices | Verified paid invoice and PDF download | View/download verified customer invoices; payment notices with invoice links are added to account conversations automatically |
| Customer records | Access to the customer's own workspace and records | Searchable, paginated directory; account/sign-in details, projects, plans, credits, care, payments, domains and chats |
| Private files | Select any number of files together; send originals in small parts, progress, pause/retry and private downloads | Share via private temporary Drive storage; save to the current computer only by clicking Download |
| File availability | Drive availability and completed upload confirmation; 7-day attachment expiry | Private Drive authorization, actual account space, temporary shared usage and per-computer folder permission |
| Free publishing | Publish the approved version at `canvas.tervixa.in/s/name` with no publishing-credit cost | Prepare an approved customer launch using the customer's transaction; human payment and customer approval remain mandatory |
| Custom addresses | Request a Canvas subdomain or connect an owned domain without domain-connection publishing credits | Manage publishing, DNS/HTTPS states and customer updates; verification is required to claim a live custom domain |
| Domain purchase | Search, submit registrant details, receive an INR quote and pay after acceptance | Search availability, review submitted details, issue a 24-hour quote and verify registration after the agreed purchase; no personal registrant form |
| Security & privacy | Authenticator setup, password change, own-record export and account-closure request | Owner authenticator, password change and recovery guidance; customer requests are surfaced in Operations |
| Operations | Public periodic service-status page | Drive connection, temporary file usage/expiry, local folder permission, existing backup-helper status, database usage, AI jobs, pending work, care expiry, account requests, recent actions and incidents |
| Recovery | Temporary originals can be downloaded before expiry while Drive is connected | Encrypted private GitHub records and existing local-file backup, source repos and manual asset recovery; new browser downloads are not automatically included |
| Connections | Clear availability messages when payment or publishing setup is incomplete | Private Drive OAuth, Razorpay, Cloudflare publishing and Registrar connection forms; stored secrets are not returned to the browser |
| Source & releases | Customer view receives published app changes | Private GitHub source, preview branch, Cloudflare production deployment history and frontend rollback |

## Connections and capacity that remain conditional

- Live payments require an approved eligible adult merchant account, live credentials and payment-journey review. Pending orders are not successful payments.
- Separate subdomain/custom-domain automation requires the private Cloudflare publishing token. Registrar search and registration verification require suitable Registrar permissions.
- Supabase SMTP and verification/reset email delivery still need a private delivery review. A verified Resend sending domain alone does not confirm those journeys.
- Paid AI plans and credit packs remain paused. Free AI usage has shared capacity limits; it is not unlimited.
- Monitoring runs every 30 minutes. Notices appear in the interface; email incident alerts are not connected.
- Authenticator protection becomes active after the owner privately enrols and verifies their device.
- No paid cloud plan, server, domain purchase or subscription was added for this role separation.

## Owner navigation

Studio overview · Projects · Customers · Conversations · Payments & invoices · Domains & launches · Operations & recovery · Owner security · Connections.

Customer-specific account closure, personal plan shopping, personal AI editing, credit purchases, quote acceptance and demo approval do not mount in the owner workspace.

## Chat files and local project workspaces

| Feature | Customer | Studio owner |
| --- | --- | --- |
| Chat attachments | Left-side + button, any file type, multiple selections, progress and pause/resume | Same chat attachment tools to send deliverables |
| Media groups | Square image/video groups, more-images control, central download button | Same groups; Download saves into the named assets folder after computer permission |
| Documents | Click a file to use the browser download settings | Save into connected Websites/clients/client name/project name/assets; unsupported browsers use Downloads |
| Private file storage | Temporary Drive files, up to 1 GB each, shared 100 GB subject to account space | Google account authorization and usage; original bytes saved only by Download |
| Build preparation | Continue the project conversation and review shared demos | Prepare folders/private source repo; copy client brief, plan, scope and payment state |
| Website source | Receive agreed website deliverables | Separate website folder and private repository per project; assistant pushes source after the requested build/update |

See [CLIENT-WORKFLOW.md](CLIENT-WORKFLOW.md) for the folder mapping, source helper, browser permissions, temporary storage limits and source helper. See [DRIVE-SETUP.md](DRIVE-SETUP.md) for the private owner connection.
