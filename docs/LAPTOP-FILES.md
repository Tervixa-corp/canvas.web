# Local saves and existing studio recovery tools

## Current file workflow

New chat file bytes are uploaded to the owner-authorized private Google Drive folder. Supabase holds accounts, projects, chats and file metadata, without storing new attachment bytes. No attachment is downloaded or saved to the studio laptop automatically.

Connect Drive in Studio settings using the private OAuth controls described in [DRIVE-SETUP.md](DRIVE-SETUP.md). The studio laptop may be off for new file sharing after that authorization. Temporary attachments expire after 7 days. Cleanup runs every 30 minutes while authorization remains usable. Limits are 1 GB per file and 100 GB shared temporary capacity, subject to remaining Google account space and daily abuse limits.

## Save to the computer in use

1. Use desktop Chrome or Edge, sign in to the owner account, and open Studio settings, Operations or the folder controls in chat.
2. Click **Connect this computer**. Choose Documents or the existing Websites folder. The browser requests read/write permission.
3. Canvas remembers the handle in that browser. It creates empty clients, tervixa and named project/assets/website folders only. Browser permission may need renewing.
4. Click **Download** on a required attachment. Only this click authorizes reading its bytes and writing to Websites/clients/client name/project name/assets.
5. A completed save reports the path. Existing names are preserved; collisions receive a suffix. Incomplete saves are removed rather than presented as complete.

Connect each computer separately. Folder access and files are not synchronized automatically. Other browsers and customer accounts use the browser's ordinary download settings; Canvas cannot force the default directory or bypass a browser save prompt. This is not a general unrestricted filesystem permission.

## Older local attachments and source preparation

Previously saved files remain preserved under Websites and the older private transfer inbox. The companion under `%LOCALAPPDATA%/Tervixa Canvas Companion` is now a read-only attachment service, explicit source-repository preparation tool and existing encrypted records/local-file backup helper. Its `/upload` and `/finish` routes reject all requests, and automatic cloud-to-disk migration is removed. It reports receiving disabled to Canvas. Its startup entry remains paused unless explicitly restored.

It binds only to 127.0.0.1:50187. The existing HTTPS tunnel is canvas-files.tervixa.in. Older local downloads still require project-scoped short-lived permissions and the helper to be online. Credentials stay Windows-DPAPI protected. This host does not expose a public file directory.

The existing backup keeps records and older files registered in its local manifest. It does not fetch Drive attachments or automatically include new browser downloads. Existing file safeguards are 50 MB per file, 200 MB total current content and 500 MB repository history. Keep larger files and manually downloaded assets backed up separately. Preserve the recovery key from Websites/tervixa/Canvas Recovery in another safe location.

See [CLIENT-WORKFLOW.md](CLIENT-WORKFLOW.md) for separate private customer website source repositories. Source preparation does not mark a project built, paid or launched.
