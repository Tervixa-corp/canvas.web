# Laptop file transfers and private recovery

## Where the files live

Customer file contents are received directly into `Documents/Websites/tervixa/File Transfer Inbox` on the owner's Windows laptop. Cloudflare Tunnel provides the HTTPS connection. Supabase keeps accounts, chat, projects, payment records and file metadata; it does not hold new uploaded file bytes. The old permanent Storage upload endpoint is closed.

The receiver runs from `%LOCALAPPDATA%/Tervixa Canvas Companion`, binds only to `127.0.0.1:50187`, and starts hidden when this Windows account signs in. The public connection is `https://canvas-files.tervixa.in`. It is not a public file directory: every file transfer and download needs a short-lived permission issued to its signed-in project customer or the owner. Two-step sign-in, when enabled, also applies before those permissions are issued.

A Cloudflare configuration rule disables Browser Integrity Check only for the transfer hostname, so automated file clients are not blocked by a browser-only header check. Application tickets and project ownership still protect all file bytes. The receiver returns `private, no-store` responses. The host's public health route reports availability only.

Folder structure uses customer and project IDs, with separate incoming/outgoing folders. Original names and quality are preserved. Files are stored as inert files: the companion does not execute them, unpack archives or publish them automatically.

## What customers see

- Select any number of files in one selection, without a file-count quota.
- Send sequentially in 4 MB chunks with progress for each file.
- Pause or retry remaining files; already received files are not sent again.
- Resume partial files while the page and selected originals remain available.
- See “received” only after the laptop saves the full length and Canvas receives the file's SHA-256 acknowledgement.
- Download privately while the laptop is connected. Files sent by the admin are available in the same project.
- See an offline notice when the laptop is unavailable. There is no persistent cloud queue; users must keep their originals and retry.

The laptop must be on, connected to the Internet, and awake. Upload size depends on available disk space. A 512 MB reserve protects Windows from filling the disk; this is not a cloud storage quota. Closing the page loses its browser selection; reselect files if necessary. Power or Internet interruptions can delay receipt, downloads and backups.

## Private GitHub copies

Repository: `Tervixa-corp/canvas.customer-backups` (private).

The companion exports Canvas records and saved website HTML versions. It encrypts these and supported received files with AES-256-GCM before committing and pushing. Authentication passwords, OAuth credentials and provider keys are excluded. Live demo links are references, not a backup of the source behind that URL: send the completed website source as files or a source archive to retain it too. Existing website source repositories remain private.

Backups run at startup, after received-file changes, every six hours while the laptop is online, or when the admin requests “Back up now.” Content hashes avoid duplicate encrypted commits. The admin page shows the last successful push and files saved to GitHub versus kept locally. A failed push does not report success.

GitHub is not unlimited file storage. Automatic backup supports up to 50 MB per file and 200 MB total current content. It stops before repository history passes a 500 MB safeguard. Larger files are still accepted by the laptop when space permits, but remain local; the admin screen identifies this. Keep another copy of those large files on an existing external drive. No paid Git LFS plan or cloud storage subscription is enabled.

Removing a project file requests removal of its laptop copy. The companion performs that removal when connected and removes it from the current backup. Previous commits in the private repository may retain older encrypted versions. A request for erasure of historic backups requires a separate history cleanup; don't describe ordinary file removal as permanent erasure of every backup.

## Recovery key and restoring

Credentials in `config.dpapi` are protected for the owner's Windows account and are outside the source repository. The portable backup recovery key is saved privately in `Documents/Websites/tervixa/Canvas Recovery/canvas-backup-recovery-key.txt`. Copy that key to a separate device or a private password manager; a copy on the same laptop alone does not survive laptop loss. Never add it to GitHub or send it in customer chat.

`tools/recover-canvas.cjs` can decrypt each `.canvasenc` file offline:

```
node recover-canvas.cjs <recovery-key.txt> <file.canvasenc> <new-output-file>
```

Restore records into a separate reviewed database before changing production. An exported record snapshot does not include authentication credentials or act as a complete platform restore. No restoration exercise has been performed as part of this change.

## Owner controls

Studio → Operations & recovery shows receiver availability, free disk space and GitHub backup status. It has a manual backup request and the existing encrypted record download. Project → Files receives customer references and sends deliverables. This retains the separate owner workspace.

To restart the receiver, open `%LOCALAPPDATA%/Tervixa Canvas Companion/Start Canvas Companion.vbs`. Close it using the companion's stop script. The Startup entry runs at Windows sign-in, not before sign-in. The laptop's usual sleep settings are preserved.
