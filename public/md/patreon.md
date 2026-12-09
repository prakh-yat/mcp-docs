# Patreon setup for Awwtomation

You create a free client on Patreon's Clients & API Keys page and copy four values from it: the Creator's Access Token, the Creator's Refresh Token, the Client ID and the Client Secret. Nobody at Patreon has to approve it. With all four, Awwtomation keeps the token renewed.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://www.patreon.com/api/oauth2/v2
- Credentials screen: https://www.patreon.com/portal/registration/register-clients
- Provider docs: https://docs.patreon.com/#clients-and-api-keys

## What you need

- A Patreon account with a creator page, signed in as the creator
- A verified email address on that Patreon account

## Get your Patreon credentials

### 1. Create a client

Sign in to Patreon as the creator, open Clients & API Keys using the link below and click Create Client. Give it a name such as Awwtomation and fill in the short description. For Redirect URIs paste the Redirect URI shown on Awwtomation's connect form. For Client API Version choose 2. Patreon switched version 1 off, and its tokens will not work here.

Screen: https://www.patreon.com/portal/registration/register-clients

### 2. Copy the four values

Open your new client. The same page lists all four values Awwtomation asks for. Copy each one into its field on Awwtomation's connect form. Keep this client just for Awwtomation: each renewal replaces the tokens shown on this page, so another app using the same client would stop working.

Screen: https://www.patreon.com/portal/registration/register-clients

### 3. Paste them into Awwtomation

Paste the four values into Awwtomation and connect. Awwtomation checks them with Patreon and finds your creator page, and the connection locks to it. You never type a campaign ID. Only the Creator's Access Token is required, but a connection with that alone stops working when the token expires.

## Fields Awwtomation asks for

- Creator's Access Token (accessToken) [required]: On Patreon's Clients & API Keys page, under your client. No client yet? Click Create Client and fill in the short form: choose client API version 2. Stored encrypted.

## Callback URL to register

https://app.awwtomation.com/api/providers/patreon/callback

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Patreon", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Patreon, then follow "Connect Patreon".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Patreon" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Patreon" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Patreon as Verified with your creator page's name as the label. Ask for a page overview: patreon_campaign_overview returns your tiers and latest posts instead of an authentication error.

## Troubleshooting

### "Patreon did not accept this Creator's Access Token"

Cause: The token has expired, was cut short when copied, or came from a version 1 client.

Fix: On the Clients & API Keys page click Refresh Token on a version 2 client, then copy the values again and paste them whole.

### "Patreon no longer accepts this connection's refresh token, or the client's ID and secret"

Cause: The token was refreshed on Patreon's page, or another app used the same client, which replaced the tokens Awwtomation held.

Fix: Copy all four values from the Clients & API Keys page and connect again. Keep this client just for Awwtomation.

### "To keep this connected, fill in all three"

Cause: One or two of the Creator's Refresh Token, Client ID and Client Secret were filled in, but Awwtomation needs all three to renew the token.

Fix: Fill in all three, or leave all three empty and accept that the connection stops when the token expires.

### "This Patreon account has no creator page"

Cause: This login is a patron's. Members, tiers and posts belong to a creator page.

Fix: Create a creator page on Patreon, or connect while signed in as the creator. Your profile and the creators you support can still be read.

### The livestream tools answer with a refusal

Cause: Patreon's Live API is in early access and is opened per partner.

Fix: Check is_eligible_for_live with patreon_get_campaign and ask Patreon for access. Everything else works without it.

---

Source: https://www.docs.awwtomation.com/docs/integrations/patreon/