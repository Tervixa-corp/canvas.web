# Compact Canvas screens

Customer request: keep useful options in view, especially the website plans below the Canvas AI invitation, and reduce oversized introductions and empty space throughout Canvas.

## Presentation

- New project starts with one instruction and an AI banner. The website plan cards follow directly, without the previous offer block and two-line section introduction.
- Human plans show price, page/revision allowance, included care and action buttons before full details. Native expandable details retain every catalogue feature and restriction. The first-project offer and additional cost note appear once below the cards.
- Domain extensions are expandable; the domain request action remains visible. Public AI pricing is expandable and retains its purchase availability rules.
- Customer and admin headers use concise names. Dashboard introductions no longer repeat a second large title. Long project briefs expand on request.
- The AI prompt, project name and useful controls follow a short title and instruction. Conversation screens use concise empty-state guidance.
- Public pricing, work, sign-in, process, service and trial copy is shorter. The light cinematic introduction still advances with scrolling; its track is 300 viewport heights on desktop, 280 on tablets and 260 on phones, instead of 430 / 380 / 350.
- src/canvas-density.css holds the shared spacing layer. Admin selectors deliberately include the workspace role so later lazy admin styles cannot restore the previous oversized spacing.
- Phone menus and workspace headers take less vertical space. Human plans stack below 700px. Admin and operations metrics use two columns, with wrapping. Main interactive targets retain a 44px minimum, inputs remain 16px on mobile and reduced-motion preferences remain supported.

## Scope

Presentation changes only. Plan amounts, backend entitlement logic, verification, customer data, OAuth/MFA, attachment transfers and paid-service availability are unchanged. No customer generation, conversion, checkout or message was performed for this layout update.

## Build

The production Vite build and Cloudflare runtime packaging completed. No automated or customer workflow tests were requested or run.
