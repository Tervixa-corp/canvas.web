# Canvas interface guide

## Palette

Use the shared tokens in `src/style.css` across the public website and the private studio.

| Token | Color | Use |
| --- | --- | --- |
| `--paper` | `#f5f9f7` | Page background |
| `--surface` | `#ffffff` | Cards, forms and previews |
| `--ink` | `#142e29` | Headings, labels and primary text |
| `--muted` | `#4e655e` | Descriptions and help text |
| `--green` | `#006b50` | Primary buttons, links and focus outlines |
| `--green-hover` | `#00523e` | Button hover and darker link text |
| `--coral` | `#bc4227` | Brand emphasis and decorative icons |
| `--pale` | `#e0f4e9` | Selected controls and supporting panels |
| `--sidebar` | `#12372e` | Studio navigation and preview toolbars |
| `--field-line` | `#8ca99d` | Input and secondary-button outlines |

Keep the white card surface separate from the page background with a visible border. Mint and warm peach backgrounds identify major homepage sections; avoid fading text to create hierarchy.

## Type and spacing

- DM Sans for controls and body copy; Space Grotesk for headings; Instrument Serif for occasional brand emphasis.
- Body copy is 15–18px. Form values are 16px, labels and navigation are 14–15px. Supporting notes are 13px and small status labels are 11–12px.
- Small decorative labels in the logo and browser illustration are the only exceptions. Do not reuse their scale in forms or important instructions.
- Primary controls are at least 48px high. Cards use 23–31px padding and 12–16px corner radii.
- Retain readable type on mobile. Stack cards and form columns instead of reducing text size to fit.

## Components and states

- Primary action: green fill with white text. Secondary action: white fill with a green label and visible outline.
- Disabled action: readable dark gray text on a gray surface, with a disabled cursor. Do not use opacity on the whole component.
- Focus: a 3px green outline on controls; a warm outline in the dark sidebar. Keep keyboard focus visible.
- Selected navigation: mint fill in the studio; green underline on public pages. Expose the current page with `aria-current`.
- Selected billing and project-type controls use `aria-pressed`, plus a solid green fill.
- Connection status: a green badge and checkmark for ready connections; an amber badge and explicit text for pending setup. Do not communicate status through color alone.
- Notices: green for information, amber for a credit reserve or paused connection, red for an error. The message text must explain the state.
- Conversation messages: separate shapes and alignment for the client and studio, with clear sender names and timestamps.
- Motion: short hover transitions only; respect reduced-motion preferences.

## October 2026 refresh

Replaced pale sage surfaces and tiny interface labels with stronger green/coral accents, white cards, dark copy and larger controls. Pricing, authentication, project previews, chat, credits, domains and admin connections share these tokens. Account, payment and publishing behaviour are unchanged.
