# Cloudflare publishing and Registrar setup

Use Studio settings at https://canvas.tervixa.in/#/settings. Enter tokens privately there.
The Cloudflare connector can deploy this project, but its current credential cannot manage API tokens on the account. The owner must create the runtime tokens in Cloudflare.

## Publishing token

1. Open https://dash.cloudflare.com/728f6443a0caa5ac73dddf1ad703859d/api-tokens.
2. Create Token. Name: **Canvas Publishing**.
3. In the current grouped **Permission policies** form, add an **Entire Account** policy for the Tervixa account. Search `Pages` and select **Pages Write** under **Developer Platform**. Pages Read is also acceptable.
4. Add a separate policy scoped to the specific zone **tervixa.in**. Search `DNS` and select **DNS Write** under **DNS & Zones**.
5. Review the summary: account Pages access and DNS Write only on **tervixa.in**. Remove DNS View, Registrar, Registrar Sandbox and Account DNS Settings permissions from the publishing token. For the older three-dropdown form, the equivalents are Account / Cloudflare Pages / Edit and Zone / DNS / Edit, with the same resource scopes.
6. Create the token, paste it into Automatic publishing, and save privately.
7. Check access. The check reads the existing Pages project and DNS zone; it does not create or modify anything.

The current runtime adds approved customer addresses to the existing `tervixa-canvas` Pages project. Canvas previews are published using the saved approved version; full customer source repositories retain their separate build/deployment workflow. Publishing is not a purchase of a paid Cloudflare plan. Provider free limits still apply.

The publishing token cannot edit DNS in other zones. A customer-owned or newly purchased domain needs its DNS updated manually or a separately agreed scoped token for that zone. An account-scoped Pages permission covers the account's Pages projects; do not describe it as restricted to a single Pages project.

## Registrar token

1. Create a separate token named **Canvas Registrar** on the same API tokens page.
2. Scope its policy to the Tervixa account. Search `Registrar` and select **Registrar Domains Read** and **Registrar Domains Admin**, as shown in the current grouped permission menu. Cloudflare's Registrar API guide requires write access; older forms may label it Registrar Edit / Write.
3. Save it in the Registrar field. Check access reads the registration list; it is not proof that a billable registration will succeed.
4. Domain search and registry availability checks use this separate token. Search suggestions are cached, so an authoritative availability check runs before a quote and again before buying.

Cloudflare's general account-token compatibility matrix currently lists Registrar as unsupported, despite the current account-token form exposing Registrar permissions. Confirm the saved token's actual read access before describing the connection as active. If the Registrar API rejects the account token, create a scoped user token at https://dash.cloudflare.com/profile/api-tokens with the Registrar permissions for this account and replace the saved token. Publishing remains compatible with account tokens.

## Owner-approved purchases

Purchases require all of the following:

- A customer domain request with a paid invoice and matching verified order/receipt.
- The eligible adult merchant setup and live Razorpay keys in Canvas. Purchases remain paused while checkout is unavailable.
- The Registrar token, Cloudflare's valid payment profile and registration agreement prerequisites.
- A fresh owner review of the exact domain, years, customer registrant and current USD registrar cost.
- The owner typing the domain and approving that one charge.

The review expires after ten minutes. The backend rechecks the domain, price and contact details, then atomically consumes one approval before the single billable request. Webhooks, token saves, status checks and customer actions do not submit registrations. Registrant contact is supplied explicitly from the customer's approved details; the account owner's default contact is not substituted. Premium domains and extensions requiring extra registry acknowledgements/contact fields use the manual dashboard workflow.

Automatic renewal is explicitly disabled. Annual renewal prices, applicable taxes and currency conversion charges are separate from the customer's INR quote. Provider prices can change; a changed registrar price blocks an API purchase and needs a new customer agreement. Canvas does not claim an atomic provider price lock between Check and Registration.

The registrar may return a pending workflow or require email/account action. Check status until Cloudflare confirms an active registration. Uncertain requests are never automatically submitted again; use status/account inspection and the manual dashboard if needed. A completed domain registration is non-refundable. No real purchase or paid upgrade is performed during setup.

## References

- https://developers.cloudflare.com/pages/configuration/api/
- https://developers.cloudflare.com/fundamentals/api/get-started/create-token/
- https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/
- https://developers.cloudflare.com/registrar/registrar-api/
- https://developers.cloudflare.com/api/resources/registrar/methods/check/
