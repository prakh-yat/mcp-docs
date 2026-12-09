# Fireworks AI setup for Awwtomation

A api key from your Fireworks AI account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.fireworks.ai/api-reference/introduction
- Provider docs: https://docs.fireworks.ai/api-reference/introduction

## What you need

- A Fireworks AI account that can create API credentials

## Get your Fireworks AI credentials

### 1. Get the api key

In the Fireworks dashboard open Settings, API Keys, and select Create API Key. Name it and copy it right away: it is shown only once. Stored encrypted and used only on our servers.

Screen: https://docs.fireworks.ai/api-reference/introduction

### 2. Account ID (optional)

Leave blank and we find it from the key. Only needed if the check cannot list your accounts, or the key reaches several and you want another one. firectl whoami prints it.

### 3. Paste it into Awwtomation

In Awwtomation, open the Fireworks AI connector, fill in the fields and click Connect. Awwtomation checks the connection with Fireworks AI straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Fireworks dashboard open Settings, API Keys, and select Create API Key. Name it and copy it right away: it is shown only once. Stored encrypted and used only on our servers.
- Account ID (accountId): Leave blank and we find it from the key. Only needed if the check cannot list your accounts, or the key reaches several and you want another one. firectl whoami prints it.

## Connect in Awwtomation

- Open Marketplace, pick Fireworks AI, then follow "Connect Fireworks AI".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Fireworks AI" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Fireworks AI as Connected with your account name. Ask the AI a question about your Fireworks AI data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Fireworks AI did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Fireworks AI and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Fireworks AI rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/fireworks-ai/