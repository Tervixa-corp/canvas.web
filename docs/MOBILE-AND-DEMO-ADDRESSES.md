# Mobile layouts and demo addresses

Updated 11 October 2026.

Canvas public, customer and studio menus collapse below 901 px. The same navigation remains available through a labelled menu button. Escape closes it and returns focus; selecting a route closes it. Phone layouts enlarge text, form fields and controls, stack panels and keep chat and demo controls inside the workspace width.

The demo browser's Open control uses the Canvas address. Navigation to a page inside a demo is preserved with the `page` query parameter. The worker resolves it against the preview URL and permits only that preview's origin. It never redirects visitors to a supplied external origin.

Customer demos remain at `https://canvas.tervixa.in/demo/<customer>/<project>`. Cloudflare hosts each immutable bundle on a separate preview origin; the Canvas page embeds it so uploaded JavaScript does not execute on the authenticated Canvas origin. Existing navigation bridge messages are checked against the iframe and preview origin.

Before approval, the owner can open a Canvas review address carrying a signed, 30-minute review ticket. The ticket binds the upload ID, administrator, Canvas path and expiry. The worker and backend validate it against the existing private demo record. Tickets are returned only through administrator workspace/status responses. They do not approve the demo or notify the customer. The public customer address remains inactive for the new version until Approve and send is clicked.

The existing 24-hour demo expiry, upload limits, previous-demo protection and approval workflow are retained. No customer attachments are automatically downloaded or saved locally by these changes.
