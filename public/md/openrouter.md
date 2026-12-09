# OpenRouter setup for Awwtomation

A api key from your OpenRouter account.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://openrouter.ai/docs/api-reference/authentication
- Provider docs: https://openrouter.ai/docs/api-reference/authentication

## What you need

- A OpenRouter account that can create API credentials

## Get your OpenRouter credentials

### 1. Get the api key

On openrouter.ai open Settings, then API Keys, and choose Create. It is shown only once. Stored encrypted and used only on our servers.

Screen: https://openrouter.ai/docs/api-reference/authentication

### 2. Management key (optional)

Only for managing API keys, credits, activity, analytics, workspaces and guardrails. On openrouter.ai open Settings, then Management Keys. Read only is enough to look; changes need read/write.

### 3. Data region (optional)

Leave on Global unless your account uses regional routing. Then model calls go to the regional host, and everything else stays on openrouter.ai.

### 4. Paste it into Awwtomation

In Awwtomation, open the OpenRouter connector, fill in the fields and click Connect. Awwtomation checks the connection with OpenRouter straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: On openrouter.ai open Settings, then API Keys, and choose Create. It is shown only once. Stored encrypted and used only on our servers.
- Management key (managementKey): Only for managing API keys, credits, activity, analytics, workspaces and guardrails. On openrouter.ai open Settings, then Management Keys. Read only is enough to look; changes need read/write.
- Data region (dataRegion): Leave on Global unless your account uses regional routing. Then model calls go to the regional host, and everything else stays on openrouter.ai.

## Connect in Awwtomation

- Open Marketplace, pick OpenRouter, then follow "Connect OpenRouter".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect OpenRouter" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows OpenRouter as Connected with your account name. Ask the AI a question about your OpenRouter data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: OpenRouter did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in OpenRouter and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: OpenRouter rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/openrouter/