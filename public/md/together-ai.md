# Together AI setup for Awwtomation

A api key from your Together AI account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.together.ai/docs/api-keys-authentication
- Provider docs: https://docs.together.ai/docs/api-keys-authentication

## What you need

- A Together AI account that can create API credentials

## Get your Together AI credentials

### 1. Get the api key

In the Together AI dashboard open your project, then Settings, API keys, and select Create API Key. Name it and copy it right away: it is shown only once. Stored encrypted and used only on our servers.

Screen: https://docs.together.ai/docs/api-keys-authentication

### 2. Paste it into Awwtomation

In Awwtomation, open the Together AI connector, fill in the field and click Connect. Awwtomation checks the connection with Together AI straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Together AI dashboard open your project, then Settings, API keys, and select Create API Key. Name it and copy it right away: it is shown only once. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Together AI, then follow "Connect Together AI".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Together AI" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Together AI as Connected with your account name. Ask the AI a question about your Together AI data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Together AI did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Together AI and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Together AI rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/together-ai/