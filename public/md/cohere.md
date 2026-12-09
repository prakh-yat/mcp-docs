# Cohere setup for Awwtomation

A api key from your Cohere account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.cohere.com/v2/docs/rate-limits
- Provider docs: https://docs.cohere.com/v2/docs/rate-limits

## What you need

- A Cohere account that can create API credentials

## Get your Cohere credentials

### 1. Get the api key

Sign in to the Cohere dashboard (dashboard.cohere.com) and open API keys. Copy your trial key, or create a production key for real work, and paste it here. Stored encrypted and used only on our servers.

Screen: https://docs.cohere.com/v2/docs/rate-limits

### 2. Paste it into Awwtomation

In Awwtomation, open the Cohere connector, fill in the field and click Connect. Awwtomation checks the connection with Cohere straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: Sign in to the Cohere dashboard (dashboard.cohere.com) and open API keys. Copy your trial key, or create a production key for real work, and paste it here. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Cohere, then follow "Connect Cohere".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Cohere" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Cohere as Connected with your account name. Ask the AI a question about your Cohere data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Cohere did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Cohere and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Cohere rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/cohere/