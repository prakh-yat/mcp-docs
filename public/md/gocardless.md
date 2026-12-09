# GoCardless setup for Awwtomation

You paste one value into Awwtomation: a GoCardless access token, made under Developers in your dashboard. A live token connects your real account and a sandbox token your test account; the token itself says which.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.gocardless.com
- Credentials screen: https://manage.gocardless.com/developers
- Provider docs: https://docs.gocardless.com/docs/getting-started/set-up

## What you need

- A GoCardless account, live or sandbox. A sandbox account is free at manage-sandbox.gocardless.com/sign-up
- A dashboard login that can open Developers
- No app or review is needed to connect. On live, GoCardless turns some features on separately, such as refunds and sending money, and each tool says so when it applies

## Get your GoCardless credentials

### 1. Open Developers in your GoCardless dashboard

Sign in to [GoCardless](https://manage.gocardless.com/developers) and open Developers. To connect your test account instead, do the same at [manage-sandbox.gocardless.com](https://manage-sandbox.gocardless.com/developers). The two are separate accounts with separate logins and tokens.

Screen: https://manage.gocardless.com/developers

### 2. Create a read-write access token

Click Create access token. Enter a name such as Awwtomation and choose Read-Write access so every tool works. For a look-only connection choose Read-Only instead; you can also turn off write actions in Awwtomation at any time.

Screen: https://manage.gocardless.com/developers

### 3. Copy the token

Click Copy. GoCardless shows the token only once, so copy it right away. A live token starts `live_` and a sandbox token `sandbox_`. Tokens do not expire; you can revoke one under Developers at any time.

Screen: https://manage.gocardless.com/developers

### 4. Paste the token into Awwtomation

In Awwtomation, paste the token into Access token and connect. Awwtomation checks it, reads which account and environment it belongs to, and connects. There is nothing else to fill in unless you will send money from a payment account on live: see the note on signing below.

## Fields Awwtomation asks for

- Access token (accessToken) [required]: In GoCardless open Developers and choose Create access token. Name it, choose Read-write access, and copy the token: it is shown only once. For test data do the same at manage-sandbox.gocardless.com. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect GoCardless", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick GoCardless, then follow "Connect GoCardless".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect GoCardless" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at GoCardless" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the GoCardless connection Verified with your creditor's name, adds (sandbox) for a sandbox token, and says whether the account is fully verified. Asking the AI how the account stands returns your balances and latest payouts.

## Troubleshooting

### GoCardless did not accept this access token

Cause: undefined

Fix: The token was revoked or was not copied whole. Tokens cannot be viewed twice, so create a new one under Developers and paste that. A sandbox token only works with a sandbox account.

### That looks like a Bank Account Data secret

Cause: undefined

Fix: Bank Account Data is a separate GoCardless product with its own portal. This connector needs an access token from Developers in your GoCardless dashboard.

### A tool says this access token cannot do that

Cause: undefined

Fix: The token is Read-Only, or your plan does not include that endpoint. Create a Read-Write token under Developers and reconnect, or ask GoCardless about the feature.

### Sending money answers that it needs a signing key

Cause: undefined

Fix: Sending money on live needs request signing. Add your public key under Settings, Account settings, API request signing, then reconnect with the signing key ID and the private key under More options.

### A refund says refunds are not available

Cause: undefined

Fix: Refunds are off until you turn them on in your GoCardless dashboard, and the balance must cover the amount.

### A record cannot be found

Cause: undefined

Fix: Sandbox and live are separate accounts, so an id from one does not exist on the other. Check the connection is on the environment you expect.

---

Source: https://www.docs.awwtomation.com/docs/integrations/gocardless/