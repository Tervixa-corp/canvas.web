# Tervixa Canvas: owner setup, one step at a time

Start here: https://canvas.tervixa.in/#/admin-login. Use your designated admin email and the password you supplied. Then open **Studio settings**. Keep all secrets in the provider dashboard or Canvas's private settings fields.

## 1. Set the correct website address in Supabase

1. Open https://supabase.com/dashboard/project/sulaibnjkdipikqvgixe.
2. Choose **Authentication → URL Configuration**.
3. Set **Site URL** to `https://canvas.tervixa.in`.
4. Add `https://canvas.tervixa.in/**` to **Redirect URLs**.
5. Also add `https://tervixa-canvas.pages.dev/**` if you want to sign in through its backup address.
6. Save.

Google and GitHub use this same callback, exactly, without an extra slash:

`https://sulaibnjkdipikqvgixe.supabase.co/auth/v1/callback`

The callback sends the person through Supabase; the Site URL returns them to Canvas. [Supabase redirect guide](https://supabase.com/docs/guides/auth/redirect-urls)

## 2. Connect Cloudflare customer publishing

1. Sign in at https://dash.cloudflare.com/profile/api-tokens.
2. Choose **Create Token → Create Custom Token**.
3. Name it **Tervixa Canvas publishing**.
4. Add the two permission rows below.
5. Under **Account Resources**, select only the account containing your Tervixa Pages projects.
6. Under **Zone Resources**, choose **Include → Specific zone → tervixa.in**.
7. Review the summary, then create the token.
8. Copy the token into **Canvas → Studio settings → Automatic publishing → Cloudflare API token**.
9. Click **Save publishing connection**. The connection should then show **Connected**.

| Category | Permission | Access |
| --- | --- | --- |
| Account | Cloudflare Pages | Edit |
| Zone | DNS | Edit |

This permits Canvas to register customer addresses and add DNS records. Canvas itself is already deployed; this token is for the running app's customer publishing. If you set an expiry date, replace the connection before it expires. [Cloudflare token instructions](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/), [permission reference](https://developers.cloudflare.com/fundamentals/api/reference/permissions/)

## 3. Connect Razorpay in Test Mode first

**Payment setup is currently on hold.** Razorpay's account terms require the account holder to be at least 18. Since the studio owner is 16, leave paid checkout unavailable. A parent or guardian can contact Razorpay about a merchant account they legitimately own and operate; use accurate owner, business and KYC details. Having a PAN alone does not remove the account age requirement. The steps below apply only when an eligible account holder is ready to proceed. [Razorpay terms, section 2.1](https://razorpay.com/terms/)

1. Open https://dashboard.razorpay.com. Create your merchant account if needed and complete its owner setup yourself.
2. Select **Test Mode**.
3. Open **Account & Settings → Website and app settings → API Keys**.
4. Choose **Generate Key**.
5. In Canvas Studio settings, enter **Key ID** (starts with `rzp_test_`) and **Key Secret** in their corresponding fields.
6. Complete the webhook steps below, enter the same webhook secret in Canvas, then click **Save privately**.

Test Mode simulates payments. Canvas allows only the admin to open simulated checkout while test keys are connected; customer purchases stay paused. For real customer money, complete Razorpay activation, add `https://canvas.tervixa.in` as your business website, generate Live Mode keys, and replace the Canvas connection. [Razorpay API key guide](https://razorpay.com/docs/payments/dashboard/account-settings/api-keys/)

### Add the payment webhook

1. In Razorpay Test Mode, open **Account & Settings → Webhooks → Add New Webhook**.
2. Paste the public **Webhook URL** below.
3. Choose a separate private secret with at least 12 characters; use a password manager to create and save it. It is different from the API key secret.
4. Choose the event **payment.captured**.
5. Enter `hritvikkrishnansajeev@gmail.com` for failure alerts, then save.
6. Paste that same secret into Canvas's **Webhook secret** field and save privately.
7. Enable automatic payment capture in Razorpay. Canvas grants the paid plan or credits only after capture.

Webhook URL:

`https://sulaibnjkdipikqvgixe.supabase.co/functions/v1/canvas-api`

When you switch to Live Mode, create its live webhook as well and update Canvas's webhook secret to match. [Razorpay webhook guide](https://razorpay.com/docs/webhooks/setup-edit-payments/)

## 4. Enable email confirmations with Resend

Resend's free transactional plan currently includes 3,000 emails per month, limited to 100 per day. Choose the free plan for initial setup. [Current pricing](https://resend.com/pricing)

1. Create your account at https://resend.com.
2. Open **Domains → Add Domain** and use `mail.tervixa.in` for Canvas's sender.
3. Resend will show DNS records to verify it. Add those exact records in Cloudflare, then choose **Verify** in Resend. You can share the DNS record names and values here for help; the API key stays private.
4. Open **API Keys** and create a sending key for this verified domain.
5. In Supabase, open **Authentication → Email → SMTP Settings** and enable custom SMTP.
6. Enter the table below and save. Keep email confirmation enabled.

| Supabase field | Value |
| --- | --- |
| Sender name | Tervixa Canvas |
| Sender email | hello@mail.tervixa.in |
| Host | smtp.resend.com |
| Port | 465 |
| Username | resend |
| Password | Your private Resend API key |

Domain verification must finish before using its sender. This sends account confirmation and password-reset emails; it does not create an inbox for replies. [Resend's Supabase SMTP guide](https://resend.com/docs/send-with-supabase-smtp)

## 5. Enable GitHub login

1. Open https://github.com/settings/developers → **OAuth Apps → New OAuth App**.
2. Application name: **Tervixa Canvas**.
3. Homepage URL: `https://canvas.tervixa.in`.
4. Authorization callback URL: the Supabase callback shown in step 1.
   The field is labelled **Authorization callback URL** near the bottom of the **New OAuth App** form. Open https://github.com/settings/applications/new to reach that form directly.
5. Leave **Enable Device Flow** unchecked, then register the application.
6. Copy its **Client ID** and generate a **Client Secret**.
7. In Supabase, open **Authentication → Sign In / Providers → GitHub**. Enable it, enter those two values privately, and save.

The existing GitHub connection for deploying the repository is separate from customer GitHub sign-in. [Supabase GitHub guide](https://supabase.com/docs/guides/auth/social-login/auth-github)

## 6. Enable Google login

1. Open https://console.cloud.google.com and create/select **Tervixa Canvas**.
2. Open **Google Auth Platform**. Configure **Branding** with your app name and support email.
3. Set the **Audience** to External. During its testing stage, add your own Google email as a test user.
4. In **Data Access**, choose **Add or remove scopes**. Keep the basic login scopes below. Email and profile may already be selected; add `openid` manually if needed, then update and save.
   - `openid`: confirms which Google account is signing in.
   - `https://www.googleapis.com/auth/userinfo.email`: provides the account email.
   - `https://www.googleapis.com/auth/userinfo.profile`: provides the basic name and profile picture.
5. In **Clients**, create an **OAuth client → Web application**.
6. Authorized JavaScript origin: `https://canvas.tervixa.in`.
7. Authorized redirect URI: the Supabase callback shown in step 1.
8. Create the client and enter its ID and Secret in **Supabase → Authentication → Sign In / Providers → Google**. Enable and save.
   Creating the Google Cloud client is one step; Supabase also needs its credentials before Canvas can show an enabled Google login button.
9. Complete Google's publishing/verification requirements before offering it to all customers.

[Supabase Google guide](https://supabase.com/docs/guides/auth/social-login/auth-google)

## Your first checkpoint

Replace the Cloudflare and Resend credentials shared in chat, then save their replacements only in the private destination fields. Complete the Cloudflare connection, verified Resend sender and Google provider settings next; Razorpay remains on hold. You can share a screenshot of a confusing page with secrets hidden. A provider showing as connected is a configuration checkpoint; full payment and login flows still need review before a public customer launch.
