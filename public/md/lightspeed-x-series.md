# Lightspeed Retail X-Series setup for Awwtomation

Your store address and a personal token you create in Lightspeed under Setup, then Personal tokens.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://{domain_prefix}.retail.lightspeed.app/api/2026-10
- Credentials screen: https://secure.retail.lightspeed.app
- Provider docs: https://x-series-api.lightspeedhq.com/docs/authorization

## What you need

- A Lightspeed Retail (X-Series) store on a plan that includes personal tokens (Plus and above)
- An admin user in that store, since only admins can create personal tokens

## Get your Lightspeed Retail X-Series credentials

### 1. Open Setup, then Personal tokens

Sign in to your store as an admin. Open Setup and choose Personal tokens.

Screen: https://secure.retail.lightspeed.app

### 2. Add a token and copy it

Click Add personal token, name it Awwtomation, pick an expiry date and save. Copy the token straight away: it is shown once.

### 3. Paste the store address and token into Awwtomation

In Awwtomation, open the Lightspeed Retail X-Series connector. Paste the address you sign in at (for example `acmestore.retail.lightspeed.app`) into Store address and the token into Personal token, then click Connect.

## Fields Awwtomation asks for

- Store address (domainPrefix) [required]: The address you sign in to Lightspeed at, or just its first part (mystore).
- Personal token (personalToken) [required]: In Lightspeed open Setup → Personal tokens, add a token with a name and expiry date, and copy it (shown once). Admin users only; personal tokens are on Plus plans and above. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Lightspeed Retail X-Series, then follow "Connect Lightspeed Retail X-Series".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Lightspeed Retail X-Series" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Lightspeed Retail X-Series as Connected with your store name. Asking for today's sales lists them.

## Troubleshooting

### 401 Unauthorized

Cause: The token expired, was deleted, or belongs to another store.

Fix: Create a new token under Setup, Personal tokens, and reconnect with the same store's address.

### No store answers at that address

Cause: The store address is mistyped.

Fix: Copy the address from your browser while signed in to Lightspeed, for example acmestore.retail.lightspeed.app.

### No Personal tokens page under Setup

Cause: Your plan does not include personal tokens, or you are not an admin.

Fix: Sign in as an admin, or ask Lightspeed about a plan that includes them.

---

Source: https://docs.awwtomation.com/docs/integrations/lightspeed-x-series/