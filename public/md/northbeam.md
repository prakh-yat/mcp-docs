# Northbeam setup for Awwtomation

An API key and the Data Client ID from your Northbeam account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://dashboard.northbeam.io/settings/api-keys
- Provider docs: https://docs.northbeam.io/reference

## Approval required before this works

You need a paid Northbeam account. Northbeam has no free plan or self-serve trial, so access starts with its sales team. With an account, Northbeam reviews nothing: you make the API key yourself.

- Typical wait: None if your company already uses Northbeam and you can open Settings, API Keys. Otherwise it is a sales conversation with Northbeam.
- Cost: Set in your contract with Northbeam. API access has no separate charge.
- Blocked until approved: Without a Northbeam account there is nowhere to make an API key or find the Data Client ID.
- Works meanwhile: If your company has Northbeam, ask a teammate who can open Settings, API Keys to make a key and copy the Data Client ID.

## What you need

- A paid Northbeam account
- Access to Settings, API Keys in the Northbeam dashboard

## Get your Northbeam credentials

### 1. Open API Keys in Northbeam

Sign in to the Northbeam dashboard (dashboard.northbeam.io) and open Settings, then API Keys.

Screen: https://dashboard.northbeam.io/settings/api-keys

### 2. Create a key

Click Create new API key. Northbeam shows two values: the API key (sent as Authorization) and the Data Client ID (sent as Data-Client-ID). Copy both. Northbeam suggests separate keys for reporting and for sending orders, so make one just for Awwtomation.

Screen: https://docs.northbeam.io/docs/orders-api

### 3. Paste it into Awwtomation

In Awwtomation, open the Northbeam connector, paste the key into API key and the client id into Data Client ID, and click Connect. Awwtomation checks the connection with Northbeam straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Northbeam (dashboard.northbeam.io) open Settings, then API Keys, and choose Create new API key. Copy the key. Stored encrypted and used only on our servers.
- Data Client ID (dataClientId) [required]: Shown on the same API Keys page in Northbeam. It names your Northbeam account and goes with every call.

## Connect in Awwtomation

- Open Marketplace, pick Northbeam, then follow "Connect Northbeam".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Northbeam" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Northbeam as Connected, named after the end of your Data Client ID. Ask the AI to list your attribution models to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Northbeam did not accept the API key or the Data Client ID: one was copied incompletely, or the key was deleted.

Fix: Create a new key under Settings, API Keys and paste both values again, each in its own field.

### 403 Forbidden

Cause: The key and the Data Client ID come from different accounts, or API access is not turned on for the account.

Fix: Copy both values from the same row on the API Keys page, or ask your Northbeam contact to turn on API access.

### 404 Not Found

Cause: Northbeam could not find an account for this Data Client ID.

Fix: Check the Data Client ID on the API Keys page and paste it again.

### 422 Unprocessable Entity

Cause: A value is malformed, or none of the requested attribution models is enabled on the account.

Fix: Paste the values again. For reports, pick models from the list Northbeam returns.

### 429 Too Many Requests

Cause: Northbeam limits exports to 60 a minute and order uploads to 30 MB a minute per key.

Fix: Wait a minute and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/northbeam/