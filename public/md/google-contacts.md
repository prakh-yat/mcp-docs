# Google Contacts setup for Awwtomation

You end up pasting the OAuth Client ID and Client Secret of a Web application client you register in the Google Cloud console under Google Auth Platform > Clients. When Awwtomation's own Google app is switched on for Google Contacts, you sign in with Google instead and skip these steps.

- Auth: OAuth authorization
- Setup time: 12 min
- API base URL: https://people.googleapis.com
- Credentials screen: https://console.cloud.google.com/auth/clients
- Provider docs: https://developers.google.com/people

## What you need

- A Google account that can create Google Cloud projects, with no billing account required for the People API
- The People API enabled on that project
- The OAuth app moved to In production on the Audience page, because Testing-mode refresh tokens expire after 7 days
- Awwtomation's callback URL copied from the connect form, to paste under Authorized redirect URIs

## Get your Google Contacts credentials

### 1. Enable the People API

Pick or create a project in the top bar, then open APIs & Services > Library. Search for People API and click Enable.

Screen: https://console.cloud.google.com/apis/library/people.googleapis.com

### 2. Fill in the Google Auth Platform branding

Open Google Auth Platform > Branding. On a project that has never been configured, enter App name, User support email, set Audience to External, add a Developer contact email, and click Create.

Screen: https://console.cloud.google.com/auth/branding

### 3. Publish the app

Open Google Auth Platform > Audience. If Publishing status reads Testing, click Publish app and confirm.

Screen: https://console.cloud.google.com/auth/audience

### 4. Create a Web application OAuth client

Open Google Auth Platform > Clients and click Create client. Set Application type to Web application, name it `Awwtomation`, click Add URI under Authorized redirect URIs, paste the callback URL from the Awwtomation connect form, and click Create.

Screen: https://console.cloud.google.com/auth/clients/create

### 5. Copy the Client ID and Client Secret

Copy the Client ID and Client secret from the OAuth client created dialog before closing it.

### 6. Paste both values into Awwtomation and authorize

Enter the OAuth Client ID and OAuth Client Secret in Awwtomation and click connect. Approve the Forms and Drive permissions on Google's consent screen.

## Fields Awwtomation asks for

- OAuth Client ID (clientId) [required]: Google Cloud Console → Google Auth Platform → Clients → Create client → Web application, with the callback URL above under Authorized redirect URIs. On the same project enable the People API (APIs & Services → Library).
- OAuth Client Secret (clientSecret) [required]: Shown when you create the client. Stored encrypted here, used server-side only. In Google Auth Platform → Audience, if the status says "Testing", click "Publish app" first: testing-mode refresh tokens expire after 7 days. Publishing needs no Google review; it adds a one-time "Google hasn't verified this app" screen, where you click Advanced and continue.

## Callback URL to register

https://app.awwtomation.com/api/providers/google/callback

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Google", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Google Contacts, then follow "Connect Google Contacts".
- Choose an existing workspace or create one.
- Click "Authorize with Google" and approve at Google Contacts. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Google Contacts" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- https://www.googleapis.com/auth/contacts
- https://www.googleapis.com/auth/contacts.other.readonly
- https://www.googleapis.com/auth/directory.readonly

## Verify

Awwtomation shows Google Contacts as Connected with your Google account's email, and asking for a contact by name returns their details.

## Troubleshooting

### Error 400: redirect_uri_mismatch

Cause: The Authorized redirect URI in the client does not exactly match the callback Awwtomation sends, usually a missing trailing slash or http instead of https.

Fix: Open the client under Google Auth Platform > Clients and paste the callback URL straight from the Awwtomation connect form. Changes can take a few minutes to propagate.

### Connection works for about a week then returns invalid_grant

Cause: The project is still in Testing, so Google expired the refresh token seven days after consent.

Fix: Go to Google Auth Platform > Audience, click Publish app, then disconnect and reconnect in Awwtomation to mint a fresh refresh token.

### "Google hasn't verified this app" warning on the consent screen

Cause: The client is published but not through Google's verification review, which is expected for an internal-use client.

Fix: Click Advanced, then Go to <app name> (unsafe), and continue. Complete App name, user support email and developer contact under Google Auth Platform > Branding if the screen is blocked instead of warned.

### Client secret is gone

Cause: Google hashes the secret and shows only the last four characters after the creation dialog closes.

Fix: Open the client under Clients, click Add Secret, then update Awwtomation and reconnect.

---

Source: https://docs.awwtomation.com/docs/integrations/google-contacts/