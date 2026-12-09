# Starshipit setup for Awwtomation

Your Starshipit API Key and Subscription Key, both generated under Settings, API.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.starshipit.com/api
- Credentials screen: https://app.starshipit.com
- Provider docs: https://api-docs.starshipit.com/

## What you need

- A Starshipit account with at least one courier enabled, so rates and labels have a carrier to use
- A Starshipit user who can open Settings

## Get your Starshipit credentials

### 1. Open Settings, then API

In Starshipit, open Settings and choose API.

Screen: https://app.starshipit.com

### 2. Generate and copy both keys

If either key is empty, click Generate. Copy the API Key and the Subscription Key. Generating a new key stops the old one working.

Screen: https://app.starshipit.com

### 3. Paste both into Awwtomation

In Awwtomation, open the Starshipit connector, paste the API Key and the Subscription Key, then click Connect.

## Fields Awwtomation asks for

- API Key (apiKey) [required]: In Starshipit open Settings → API and copy the API Key (generate one if none is shown).
- Subscription Key (subscriptionKey) [required]: On the same page, copy the Subscription Key. Both are stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Starshipit, then follow "Connect Starshipit".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Starshipit" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Starshipit as Connected. Asking for unshipped orders returns your recent orders.

## Troubleshooting

### 401 Unauthorized

Cause: One of the two keys is wrong, or a key was regenerated after you copied it.

Fix: Copy both again from Settings, API.

### 429 Too Many Requests

Cause: Starshipit's Developer subscription allows 2 requests a second.

Fix: Requests over the limit are retried. Ask Starshipit about the Production subscription for heavier use.

### No rates come back

Cause: No courier is enabled in Starshipit, or none serves the destination.

Fix: Enable a courier under Settings, Couriers, then ask again.

---

Source: https://docs.awwtomation.com/docs/integrations/starshipit/