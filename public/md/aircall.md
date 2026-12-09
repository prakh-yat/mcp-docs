# Aircall setup for Awwtomation

An Aircall API ID and API token from the API Keys section of Company Settings in the Aircall dashboard (admins only).

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.aircall.io
- Credentials screen: https://dashboard.aircall.io
- Provider docs: https://developer.aircall.io/api-references/

## What you need

- An Aircall account
- An Aircall admin, who is the only role that can create API keys

## Get your Aircall credentials

### 1. Open Company Settings, then API Keys

In the Aircall dashboard, open your Company Settings page and find the API Keys section.

Screen: https://dashboard.aircall.io

### 2. Add a key and copy both values

Click Add a new API key, then copy the API ID and the API token. The token is shown only once.

Screen: https://dashboard.aircall.io

### 3. Paste both into Awwtomation

In Awwtomation, open the Aircall connector, fill in API ID and API token, then click Connect.

## Fields Awwtomation asks for

- API ID (apiId) [required]: In the Aircall dashboard open your Company Settings, find API Keys and click Add a new API key. Copy the API ID.
- API token (apiToken) [required]: The API token shown with it, only once. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Aircall, then follow "Connect Aircall".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Aircall" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Aircall as Connected with your company name. Asking for today's calls lists them.

## Troubleshooting

### 401 Unauthorized

Cause: The API ID and token do not match, or the key was deleted.

Fix: Add a new API key and copy both values straight away.

### 429 Too Many Requests

Cause: Aircall allows 120 requests a minute per company.

Fix: Requests over the limit are retried; ask for fewer pages at once.

---

Source: https://docs.awwtomation.com/docs/integrations/aircall/