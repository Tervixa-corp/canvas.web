# Client folders, chat files and source repositories

## Folder structure

The owner workspace is `C:\Users\Remya\Documents\Tervixa.Corp\Websites`.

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

Names are sanitised for Windows. Canvas maps customer/project IDs to stable folder names, reused by the browser and studio source helper. Name collisions receive a short ID suffix; renaming a customer in Canvas does not silently move an existing working website.

## Chat attachments

- The left-side **+** button accepts any file type and multiple files, without a selection count cap. There is no automated execution or extraction of attachments.
- In an account conversation, select the project the files belong to. Project conversations already know that project.
- Files upload sequentially in 4 MB parts to the owner-authorized private Drive folder. Supabase keeps metadata and message links. An attachment becomes a chat message only after Drive confirms its complete size and Canvas verifies its project reference.
- Chat links are sent in groups of up to 100 references per message, so large selections do not exceed the metadata request size. This is not a selection limit. Each media group initially shows four squares and offers more.
- Image and supported video previews use short-lived project permissions. Drive previews use a restricted image/video MIME allowlist, nosniff and a sandbox response; documents stay downloads. Older local previews additionally inspect file signatures. Video previews require an explicit click. HTML, SVG and other documents remain download attachments. Video codec support depends on the browser; download remains available for files without previews.
- Customer downloads use an attachment response and the browser's configured download behaviour. Canvas cannot force a browser to bypass a save prompt or change its Downloads location.
- The owner's Download button streams into the named assets folder on the current computer, using desktop Chrome/Edge folder permission. Connect Documents or Websites on each computer separately. Other browsers use ordinary Downloads. Existing files are preserved; collisions receive a suffix. No attachment is automatically saved to disk.
- Keep the page open while sending. Pause/resume continues confirmed offsets while the selected File objects remain available in the page. Closing or refreshing the page does not preserve those selected objects.
- After owner Drive authorization, new sharing works while the studio laptop is off. Files expire after 7 days, with cleanup scheduled every 30 minutes while connected. Limits are 1 GB per file and 100 GB shared temporary space, subject to actual Drive capacity. The helper is required only for earlier laptop attachments, studio private repository preparation and its existing backups.

## Admin build preparation

Open a customer project in Studio administration. **Prepare empty folders here** creates only folders under the browser-authorized Websites directory. **Prepare private repo on studio laptop** uses the online source helper to create/reuse a private repository under `Tervixa-corp`. Its initial source commit contains project instructions; it does not mark a website built, paid, approved or launched. **Copy build brief** includes client/project IDs, plan, scope, payment state and paths to give to Codex when the agreed work can begin.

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

`--organize-existing` is a historical migration option that copies reference files. Do not run it for routine setup under the current manual-download requirement. Normal admin downloads use the browser and save only after Download is clicked.

## Backups

Customer records and existing supported local files continue to use the separate encrypted private repository `canvas.customer-backups`. Its existing safeguards remain 50 MB per received file, 200 MB total current content and 500 MB repository history. New Drive attachments and browser-downloaded assets are not automatically registered in this older backup. Keep needed asset recovery copies separately before expiry. Large files remain local. Customer website source has a separate private project repository, preventing raw private chat references from being included in the published website.

The companion configuration, GitHub credential and tunnel secret stay DPAPI protected under AppData. Recovery material is outside all source repositories at `Websites/tervixa/Canvas Recovery`; keep a separate private recovery-key copy off this laptop.
