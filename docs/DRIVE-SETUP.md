# Canvas Google Drive connection

This connection is for the studio owner's temporary customer-file storage. Connecting Drive to ChatGPT or using Google for customer login does not authorize the deployed Canvas application.

## Google setup

1. Select the Google Cloud project used for Canvas file sharing. A project can be created without an organization. Do not link billing or start a paid trial for this setup.
2. Enable Google Drive API.
3. Open Google Auth Platform. Set Branding to **Tervixa Canvas Files** with the owner's support/contact email.
4. Set Audience to External. During Testing, add the Google account that owns the intended Drive storage under Test users.
5. In Data Access, add only `https://www.googleapis.com/auth/drive.file`.
6. In Clients, create a **Web application** named **Canvas Drive Files**. Use a separate client from the customer Google login application.
7. Authorized JavaScript origin: `https://canvas.tervixa.in`.
8. Authorized redirect URI: `https://canvas.tervixa.in/api/drive/callback`.
9. Save the Client ID and newly created Client Secret privately. Google shows a new secret at creation; if it was lost, create a new secret/client rather than guessing. Keep the downloaded credential JSON outside website source, assets and Git repositories.

## Connect Canvas

1. Sign in to the owner studio at https://canvas.tervixa.in/#/settings.
2. In **Google Drive storage**, enter the Client ID and Client Secret, then click **Save privately**.
3. Click **Connect Google Drive** and select the account that has the intended storage allowance.
4. Review and authorize the limited file permission. Canvas creates a private **Tervixa Canvas - Temporary Files** folder. It does not make that folder or attachments publicly shared.
5. Back in settings, the authorized account and actual account capacity appear after Google confirms the connection. Do not assume a advertised subscription allowance matches the account selected.
6. Use **Your Websites folder → Connect this computer** to choose Documents or an existing Websites folder in desktop Chrome/Edge. This permission creates empty client/project folders; it does not download attachments.

The private server stores encrypted OAuth credentials and a refresh token. Owner access and any enabled authenticator are checked before setup. Upload clients receive a resumable permission for one file, never the owner's general Drive token. Downloads use short-lived project permissions and stream through Canvas without permanent Cloudflare file storage.

## Limits and operation

- No file selection count cap. Sequential uploads use 4 MB parts; there are abuse controls on incomplete uploads and daily traffic.
- Maximum file size: 1 GB. Shared Canvas temporary allowance: 100 GB, reduced by actual remaining Drive space.
- A completed attachment expires after 7 days. Cleanup is scheduled every 30 minutes and deletes only tracked Canvas files while the connection is usable. Download access stops at expiry even if cleanup is delayed.
- Drive remains the temporary transfer store. Supabase retains accounts, conversations and file metadata.
- An External app in Google Testing usually receives refresh tokens expiring after 7 days for Drive scopes. Reconnect when needed. A longer running setup needs Google's Production publishing requirements completed; this does not mean enabling cloud billing.
- Disconnecting preserves files in the owner's Drive but suspends transfers and cleanup. Reconnect the same account while its attachments remain active.
- When cleanup or the Google connection fails, inspect Studio settings and Operations. Do not promise permanent or unlimited storage.

## Troubleshooting

- `redirect_uri_mismatch`: check the exact callback above on the same OAuth client, with no wildcard or trailing slash.
- Access denied during Testing: add the storage account as a test user in the selected project.
- Invalid client: verify the client belongs to the project with Drive API enabled and that its secret matches; Google login and Resend credentials are separate.
- Reconnect requested: the refresh token may have expired or access may have been revoked.
- Named folder saving unavailable: use desktop Chrome/Edge or ordinary browser Downloads; folder permissions are separate on each computer.

Official references: [Web application OAuth](https://developers.google.com/identity/protocols/oauth2/web-server), [Drive scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), [Resumable uploads](https://developers.google.com/workspace/drive/api/guides/manage-uploads), [Token expiry](https://developers.google.com/identity/protocols/oauth2#expiration).
