# Canvas workspace experience — 5 November 2026

The customer and owner workspaces share a light, rounded console shell with a
floating navigation bar, compact navigation rail, project cards, filter controls,
grid/list views and charts. The visual reference is the public Vessa Stockists
demonstration. Canvas's own routes, records, access checks and workflow remain in
place; no Vessa backend or customer data is used.

## Functional preservation

- The sidebar still links to all original customer and owner pages.
- On narrow screens, **More** opens the full navigation, including security,
  settings, service status and sign out. Escape closes it.
- Header project search routes to the existing project pages with a query.
- Selecting an AI card opens its existing AI workspace. Selecting a human card
  opens the same customer review or owner management view.
- The owner's detailed project table remains available below the card browser.
- Existing payment, demo approval, launch, file sharing, security, conversation,
  plan and credit actions retain their original API handlers.
- Existing AI editing keeps its toolbar, launch controls and credit display in
  the workbench. The public console bar does not add a second bar over the editor.

## Honest charts

The overview uses the records returned by the existing workspace API. Saved
version activity counts the loaded version timestamps over the last seven days.
Project mix counts actual project kinds. Empty data produces an empty/zero view;
no example revenue, invented trend or generated statistics are displayed.
Owner counts can cover the most recent 100 loaded projects, consistent with the
existing overview. The complete customer history remains in the customer pages.

## Auth inputs

The local `AnimatedField` adapts the supplied animated label design. It supports
controlled and uncontrolled fields, `defaultValue`, focus, blur, browser autofill,
associated labels and reduced motion. The previous shared component forced
`value=""` without an onChange handler, making uncontrolled login fields read-only.
This is corrected without changing authentication or redirect logic.

## First AI prompt

The public home may store a plain string in `sessionStorage["canvas-start-prompt"]`
and direct the visitor to `#/signup?next=%2Fai`. After sign-in, the new AiStudio reads
that string as a draft. The existing initial prompt limit is **3,000 characters**;
the public composer should use the same maximum. A compatible `{prompt: string}`
record is also accepted.

Reading the draft does not create a project, spend credits, buy a plan or run AI.
The visitor must still name the project and submit. Once a project is saved, the
pending public draft is removed.

The first prompt composer has an expanding text area, private reference file
previews, remove controls and an accessible native-dialog preview. It does not add
an unsupported model picker or a pretend microphone function.

Up to six reference files can be selected, within the existing 1 GB-per-file
transfer limit. On explicit submission they use the existing private Drive
`file_prepare` / upload / `file_finish` pipeline for that project. They are **not
sent to the AI model**; the interface says that AI uses the written prompt. Upload
failure preserves the created project and prompt and presents a retry/Files-panel
message. No automatic local attachment download is added.

## Local inspection

`output/creative-workspace-review/` is an ignored layout inspection harness, not a
production route. Its cards are explicitly marked as layout samples.
`Agent-Handoff/2026-11-05/creative-upgrade/canvas-workspace-review.json` records the
local browser inspection: typing worked in the email and password fields,
grid/list switching worked, there was no horizontal overflow at desktop or
390-pixel mobile width, and no JavaScript page errors were seen in that inspection.
This check did not submit authentication, make a payment, upload files or run AI.
