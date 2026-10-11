# 24-hour folder demos

## Owner workflow

Open a customer project in the studio and click **Create demo link**. Select the
finished website folder containing `index.html`, images, styles and scripts. The
folder is uploaded with a visible progress bar; no URL or single HTML input is needed.
The bar shows the percentage, bytes sent and files confirmed, followed by a separate
preview preparation stage. Two files upload at a time, with transient failure retries.

When preparation finishes, the owner sees the preview and generated friendly link.
The new demo waits for **Approve and send to customer**. Pending previews persist in
the private backend so the owner can resume reviewing from another computer.
Uploading alone does not send a message or change the customer's active version.

For a bundled application, select its built `dist`, `build` or `out` folder. When
one of these folders exists inside the selected source folder, Canvas uses that
output. Canvas does not run package scripts or build arbitrary uploaded source.

The link is `https://canvas.tervixa.in/demo/<customer>/<project>`, using lowercase
names and hyphens. A short project identifier is appended if names collide. The
friendly address is stable for the project. Approving and sending a new demo updates
that address and clears previous customer approval. Until then, the address still
opens the previously shared version, if one exists. The owner reviews the new
unlisted Cloudflare preview inside the studio before activating its friendly link.

After the owner's approval, the customer sees the demo directly in their existing
project preview and receives a project conversation update with both the demo link
and a link to their workspace. Sending is transactional and safe to retry: it creates
one shared version and one customer message. An open customer workspace checks for
updates every 15 seconds while visible and selects the preview when its version changes.

Both owner and customer get browser controls: Back, Forward, Reload, Home,
desktop/mobile widths, fullscreen and Open in a new tab. The address display follows
navigation and the history is restricted to the demo, rather than navigating the
outer Canvas app. Back and Forward become available as pages are visited. A trusted
navigation bridge runs in new folder demos and relays through the friendly wrapper.
Older previews without that bridge retain reload, home and display controls; browser
navigation buttons stay disabled. Website-specific embedding or script policies may
prevent navigation reporting; Open in a new tab remains available.

The owner can open or copy the link. It is an
unlisted, shareable preview: anyone with the address can view its website files.
Select only material approved for the customer website.

## Expiry and limits

- The deadline is set by the backend for 24 hours from the deployment request.
  Time spent on owner review is included; sending does not restart the clock.
- Both the friendly address and the actual Cloudflare preview deny access at the
  deadline. An open Canvas preview is removed when the deadline arrives.
- A cleanup job runs every 30 minutes and deletes expired preview deployments.
  Hard expiry works even if Cloudflare cleanup temporarily fails.
- Project records, chats, demo version labels and existing source folders remain.
  To share another preview after expiry, click Create demo link and select the
  website folder again. History cannot restore an expired folder demo.
- A ready-to-view demo is limited to 100 MiB, 10 MiB per file and 5,000 files.
  The shared free pilot allows ten folder demos in a rolling 24-hour period.
- No customer credits are spent and no paid cloud plan is enabled.
- Expiry prevents further delivery; it cannot recall files a viewer already
  downloaded, or data saved by the demo's own external services.

## Hosting and access

`tervixa-canvas-demos` is a separate Cloudflare Pages Direct Upload project. Each
demo is a preview deployment with a unique `demo-<upload-id>` branch. Only the
studio owner's authenticated session can start, upload or finish a demo; the
existing second sign-in step still applies. Cloudflare tokens stay on the backend.

The Canvas URL is a trusted wrapper. Uploaded HTML and scripts run inside a
sandboxed frame on the separate Pages preview origin. The generated Worker checks
expiry on every request, including images, scripts and range requests. The route
configuration includes all paths without static asset exclusions. No Canvas
secrets, AI binding or account session are attached to that demo Worker.

Supabase holds upload metadata and expiry records, not website file bytes. The
database tables are private, with no access for browser roles. File hashes follow
Cloudflare's Pages uploader format. The server validates paths and file sizes;
upload workers report progress and retry transient file failures. Deployment POST
timeouts are recovered by finding the unique branch, avoiding duplicate submission.

Development dependencies, dot files, source maps, credentials, server code and
uploaded Cloudflare control files are excluded. Browser source folder selection
does not authorize building or executing those files. Chat attachment storage and
manual downloads to client folders use their existing separate workflow.

## Permanent launch

These are review demos. They are not permanent hosting or a deployment of backend
functions. External backend connections already used by a built site may work,
but local server code is not deployed. Before launch, prepare the permanent website
deployment and connect the customer's address. The API refuses to publish an
expiring demo as a permanent customer website.

## Backend deployment

Apply `supabase/folder-demos.sql` once, then `supabase/demo-review.sql` once. Include `supabase/folder-demos.ts` in
the `canvas-api` deployment along with its existing relative dependencies. Deploy
the frontend and Pages Worker from the normal private `canvas.web` repository.

The cleanup scheduler uses a two-minute, single-use HMAC permission, scoped to
`demo_cleanup`. It can delete only matching preview branches in the demo project.
It neither reads nor deletes permanent client websites or repositories.

References: Cloudflare Pages Direct Upload, advanced Workers and current Pages
API schemas; the file hash format follows Cloudflare workers-sdk's
`packages/deploy-helpers/src/deploy/helpers/hash.ts`.
