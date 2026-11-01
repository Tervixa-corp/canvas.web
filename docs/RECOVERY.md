# Canvas recovery on a zero cloud budget

## Copies already available

A pre-change application-record snapshot was saved on 10 October 2026 at:

C:\Users\Remya\Documents\Tervixa.Corp\Websites\tervixa\Canvas Recovery\2026-10-10-before-free-pilot.dpapi

It is encrypted using Windows account protection (DPAPI). Opening it needs the same Windows user profile and its keys. A Windows reinstall or loss of that profile can make it unreadable. It is not a portable replacement for the browser's passphrase-protected exports.

That snapshot includes the then-current app records and account directory metadata. It does not include authentication passwords, OAuth credentials, runtime keys or a full PostgreSQL dump. There were no uploaded Storage objects at the time of the snapshot.

## Weekly routine

1. Open Canvas → Operations.
2. Choose a unique recovery phrase of at least 12 characters. Keep it in a safe place separate from the file.
3. Download the encrypted **records** copy. Confirm your browser saved it.
4. For each project, click Download on required temporary Drive attachments before their 7-day expiry. Save the project assets and website folders to a separate trusted recovery device. The project panel does not generate an encrypted file archive; the records export excludes file bytes.
5. Save the recovery reader as an HTML file: https://canvas.tervixa.in/backup-reader.html. Keep a copy next to the encrypted archives so it can open locally if Canvas is down.
6. Keep at least two generations on separate trusted storage devices already available to you. Do not put unencrypted records in a public folder or GitHub. If you use an existing free cloud drive, use only the encrypted copies and follow its own limits.
7. Periodically open one copy with the reader and confirm its record collections and files. No restoration exercise has been performed by this implementation pass.

The browser encrypts with AES-256-GCM and a key derived from the phrase using PBKDF2-SHA256, 250,000 iterations and a random salt. The phrase is never sent to the server. Lost phrases cannot be recovered.

A download-prepared audit entry is only a reminder. It cannot prove that the file was saved, stored off this computer, or restored successfully.

## What the copies can recover

Records exports preserve app rows for profiles, projects, versions, messages, credits, jobs, invoices, orders, services, domains, assets and account requests.

Project file archives preserve actual bytes, display names, MIME types and object paths for the ready files in that project.

Neither contains authentication passwords, OAuth-provider applications, private service keys or the full PostgreSQL schema. Store account recovery information in your existing password manager or another private place. Private runtime settings must be reconstructed from legitimate owner-managed credentials.

## Recovery procedure

1. Protect the current state first: make another copy before attempting a restore. Pause public writes and checkout so recovery cannot issue duplicate payments or overwrite newer data.
2. Prefer restoring into a separate local or already available development environment. A paid Supabase branch is not required and has not been created.
3. Recreate the schema from the repository's migrations in their documented order.
4. Recreate legitimate auth users through Supabase's supported account flow or its owner-controlled Auth recovery. If IDs change, prepare and review an old-to-new ID map for every related owner, sender and admin reference before inserting app rows. The record snapshot alone cannot recreate working sign-in.
5. Restore app rows with their original row IDs in dependency order, preserving order IDs, receipt uniqueness and ledger references. Review totals and relationships before activation. Do not replay payment-completion actions merely to recover records.
6. Restore actual Storage objects to the private canvas-files bucket at their saved object paths, then restore corresponding asset metadata. Keep ownership checks, the private bucket and access policies in place.
7. Reconfigure OAuth redirects, SMTP and sealed runtime secrets privately. If recreating the backend, its encryption master key must match any retained sealed values or the credentials must be legitimately re-entered.
8. Review sign-in, ownership restrictions, project versions, file access, payment records and publishing before reopening. Obtain a deliberate test/verification request before running a restore exercise.

This is a documented **manual recovery path**, not an automatic live restore feature. A production restore needs careful ID mapping and owner involvement. A full Postgres backup and separate Auth recovery are more complete than these app-level exports.

## Source and deployment rollback

GitHub history and Cloudflare Pages deployment history retain the source and working frontend deployments. Reverting frontend/Worker code does not restore database rows or uploaded file bytes.

The free-pilot database migration is additive. Leave protective policies and existing paid records in place during a code rollback unless a reviewed compatibility change is needed.

## Windows pre-change snapshot utility

tools/local-recovery.py protect encrypts a supplied records JSON using DPAPI and confirms byte equality after decryption before saving it. recover decrypts to a supplied private output path. Use paths without shell interpolation and keep the resulting plaintext out of the repository. The exact path and input are owner-controlled; there is no automatic deletion or cloud upload.

