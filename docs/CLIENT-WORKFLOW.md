# Client folders, chat files and source repositories

## Folder structure

The owner workspace is `C:\Users\Remya\Documents\Websites`.

```text
Websites/
  clients/
    <client name>/
      <project name>/
        assets/          private files saved from chat
        website/         publishable website source, with its private Git repository
        brief.md         customer brief and requested scope; outside the published site
        agreed-brief.md  optional owner-supplied brief
  tervixa/
    Tervixa Canvas Web/
    Tervixa Web/
    Tervixa Forge Web/
    Wavemuzix Web/
    Lumix Web/
    Wavemuzix Earlier Workspace/
    File Transfer Inbox/
    Website Backups/
    Canvas Recovery/
```

Names are sanitised for Windows. The local companion maps Canvas customer/project IDs to stable names. Name collisions receive a short ID suffix; renaming a customer in Canvas does not silently move an existing working website.

## Chat attachments

- The left-side **+** button accepts any file type and multiple files, without a selection count cap. There is no automated execution or extraction of attachments.
- In an account conversation, select the project the files belong to. Project conversations already know that project.
- Files transfer sequentially in 4 MB parts directly through the Cloudflare Tunnel to the owner's laptop. Supabase stores metadata and message links, not file contents. An attachment becomes a chat message only after the laptop confirms receipt.
- Chat links are sent in groups of up to 100 references per message, so large selections do not exceed the metadata request size. This is not a selection limit. Each media group initially shows four squares and offers more.
- Image and supported video previews use short-lived authenticated links. File signatures are checked before serving safe inline media. HTML, SVG and other documents remain download attachments. Video codec support depends on the browser; download remains available for files without previews.
- Customer downloads use an attachment response and the browser's configured download behaviour. Canvas cannot force a browser to bypass a save prompt or change its Downloads location.
- The owner's download button asks the laptop companion to save a private asset copy into the named project folder. A successful message reports the path. Existing files are preserved; collisions receive an ID suffix.
- Keep the page open while sending. Pause/resume continues confirmed offsets while the selected File objects remain available in the page. Closing or refreshing the page does not preserve those selected objects.
- The laptop must be awake, online and running the companion to receive, preview, download or prepare workspaces. Files are not queued in permanent cloud storage while it is offline.

## Admin build preparation

Open a customer project in Studio administration. **Prepare folders & private repo** creates/reuses the project folders and a private repository under `Tervixa-corp`. Its initial source commit contains project instructions; it does not mark a website built, paid, approved or launched. **Copy build brief** includes client/project IDs, plan, scope, payment state and paths to give to Codex when the agreed work can begin.

The owner decides when a brief and permitted build/demo stage are ready. Customer messages alone do not invoke an assistant build. No uploaded file is treated as an instruction to run a command.

## Assistant source workflow

For a registered Canvas project, run the local helper under the studio Windows account:

```powershell
node tools/client-project.cjs --project-id <Canvas-project-UUID>
```

Provide an approved brief, when available, using `--brief-file <local-file>`. Build within the returned `absolute_source` folder. Keep incoming references in the returned `absolute_assets` folder and copy only approved public material into the website.

After the requested build/update is complete, commit and push its source to the private repository:

```powershell
node tools/client-project.cjs --project-id <Canvas-project-UUID> --push-source
```

The helper checks repository ownership/privacy, excludes runtime credentials and build output, rejects linked files and oversized source files, and pushes without placing tokens in command arguments. Its studio source safeguards are 90 MB per file and 500 MB current tracked source. These are distinct from the encrypted file-backup allowances. Resolve remote changes before retrying a non-fast-forward push; the helper never force pushes.

`--organize-existing` is a migration option. Use it only while the receiver is stopped, then restart the receiver; it edits the local file manifest. Normal admin downloads use the running receiver instead.

## Backups

Customer records and supported received files continue to use the separate encrypted private repository `canvas.customer-backups`. Its existing safeguards remain 50 MB per received file, 200 MB total current content and 500 MB repository history. Large files remain local. Customer website source has a separate private project repository, preventing raw private chat references from being included in the published website.

The companion configuration, GitHub credential and tunnel secret stay DPAPI protected under AppData. Recovery material is outside all source repositories at `Websites/tervixa/Canvas Recovery`; keep a separate private recovery-key copy off this laptop.
