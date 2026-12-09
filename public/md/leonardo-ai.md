# Leonardo.Ai setup for Awwtomation

A api key from your Leonardo.Ai account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.leonardo.ai/docs/getting-started
- Provider docs: https://docs.leonardo.ai/docs/getting-started

## What you need

- A Leonardo.Ai account that can create API credentials

## Get your Leonardo.Ai credentials

### 1. Get the api key

In the Leonardo.Ai web app open API Access in the left menu, then select Create New Key. Name it and copy it right away: it is shown only once. The key looks like a long id with dashes. Stored encrypted and used only on our servers.

Screen: https://docs.leonardo.ai/docs/getting-started

### 2. Paste it into Awwtomation

In Awwtomation, open the Leonardo.Ai connector, fill in the field and click Connect. Awwtomation checks the connection with Leonardo.Ai straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Leonardo.Ai web app open API Access in the left menu, then select Create New Key. Name it and copy it right away: it is shown only once. The key looks like a long id with dashes. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Leonardo.Ai, then follow "Connect Leonardo.Ai".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Leonardo.Ai" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Leonardo.Ai as Connected with your account name. Ask the AI a question about your Leonardo.Ai data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Leonardo.Ai did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Leonardo.Ai and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Leonardo.Ai rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/leonardo-ai/