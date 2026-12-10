# Spreadconnect setup for Awwtomation

The API key of a Spreadconnect API integration, from the Spreadconnect app.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://login.spreadconnect.app
- Provider docs: https://api.spreadconnect.app/docs#tag/Authentication

## What you need

- A Spreadconnect account (login.spreadconnect.app). Registering is free.
- For testing without real orders: a separate Spreadconnect staging account (login.spreadconnect-staging.app)

## Get your Spreadconnect credentials

### 1. Log in to Spreadconnect

Log in to the Spreadconnect app at login.spreadconnect.app, or register an account there. Spreadconnect suggests adding a payment method only when you are ready for real orders, so test orders are never printed by mistake.

Screen: https://login.spreadconnect.app

### 2. Create an API integration

Open Integrations in the left-hand menu (Connect Integration) and select Connect under Spreadconnect API. Spreadconnect sets up the integration and takes you to its Dashboard. If you already have an API integration, open that one instead.

Screen: https://api.spreadconnect.app/docs#tag/Authentication

### 3. Copy the API key

The API key is shown on the integration's Dashboard, and also on its Integration Settings page. Copy the whole key. It belongs to this one integration: articles, orders, stock and webhooks are all scoped to it. Keep it private.

### 4. Optional: use a staging account to test

Spreadconnect's staging environment is a separate test system where orders are never produced or shipped. Your usual login does not work there: register at login.spreadconnect-staging.app, create an API integration the same way, and copy its key. In Awwtomation, set Environment to Staging under the advanced settings.

Screen: https://login.spreadconnect-staging.app/register

### 5. Paste it into Awwtomation

In Awwtomation, open the Spreadconnect connector and paste the key into API key. Leave Environment on Production for your live account, or choose Staging for a staging key, then click Connect. Awwtomation checks the key with Spreadconnect straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: Paste your Spreadconnect API key
- Environment (environment): 

## Connect in Awwtomation

- Open Marketplace, pick Spreadconnect, then follow "Connect Spreadconnect".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Spreadconnect" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Spreadconnect as Connected with your integration's name, for example Spreadconnect: My Shop, with (staging) at the end for a staging account. Ask the AI to list your Spreadconnect articles to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Spreadconnect did not accept the key: it was copied incompletely, the integration was removed, or the key was changed.

Fix: Open the integration's Dashboard or Integration Settings in the Spreadconnect app, copy the key again and reconnect.

### This is a Spreadconnect staging key (or: This is a live Spreadconnect key)

Cause: The key belongs to the other environment. Staging and production are separate accounts with separate keys.

Fix: Set Environment to match the key (Staging for a key from login.spreadconnect-staging.app, Production otherwise) and connect again.

### 403 Forbidden

Cause: Spreadconnect accepted the key but refused access, usually because the integration is no longer active.

Fix: Check the integration in the Spreadconnect app, copy its key again and reconnect.

### 404 Not Found

Cause: Spreadconnect could not find the integration for this key.

Fix: Copy the key again from Integration Settings and reconnect.

### 429 Too Many Requests

Cause: Spreadconnect allows 60 calls a minute for each integration.

Fix: Wait a minute and connect again.

### 5xx error

Cause: Spreadconnect is having trouble right now.

Fix: Try again later.

---

Source: https://docs.awwtomation.com/docs/integrations/spreadconnect/