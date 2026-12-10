# Skio setup for Awwtomation

An API token from your Skio dashboard.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://dashboard.skio.com
- Provider docs: https://code.skio.com

## What you need

- A Shopify store with Skio installed
- Access to the Skio dashboard for that store

## Get your Skio credentials

### 1. Open the API page

Sign in to the Skio dashboard and go to API & Integrations, then API.

Screen: https://help.skio.com/docs/using-the-skio-api

### 2. Generate the API token

Enter a name for the key, for example Awwtomation, and click Generate API key. Press Copy straight away: Skio shows the key only once. The key reaches only this store's data.

Screen: https://help.skio.com/docs/using-the-skio-api

### 3. Paste it into Awwtomation

In Awwtomation, open the Skio connector, paste the key into the API token field and click Connect. Awwtomation checks the connection with Skio straight away.

## Fields Awwtomation asks for

- API token (apiKey) [required]: In your Skio dashboard: API & Integrations, API. Enter a name, click Generate API key, then Copy. Skio shows it once. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Skio, then follow "Connect Skio".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Skio" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Skio as Connected, with your store's currency and time zone. Ask the AI to list a few of your subscriptions to try it.

## Troubleshooting

### Skio didn't accept this API token (401)

Cause: The token is wrong, was copied with extra text, or was deleted in Skio. A deleted token can keep working for up to 10 minutes, then stops.

Fix: Generate a new token under API & Integrations, API, copy it in full and reconnect.

### Skio accepted the token but refused access (403)

Cause: Skio is no longer installed on the store, or the store's Skio account is not active.

Fix: Check that Skio is installed and active on the store, then generate a new token and reconnect.

### Skio is limiting requests right now (429)

Cause: The store went over Skio's limit of 30,000 requests a minute.

Fix: Wait a minute and connect again.

### Skio is having trouble right now (5xx)

Cause: Skio had a temporary problem on its side.

Fix: Try again later.

---

Source: https://docs.awwtomation.com/docs/integrations/skio/