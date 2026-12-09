# xAI (Grok) setup for Awwtomation

A api key from your xAI (Grok) account.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://docs.grok.com/developers/quickstart
- Provider docs: https://docs.grok.com/developers/quickstart

## What you need

- A xAI (Grok) account that can create API credentials

## Get your xAI (Grok) credentials

### 1. Get the api key

In the Grok Console (console.x.ai) open API Keys and choose Create API Key. Leave the endpoint and model ACLs open, or pick the ones your AI may use. The key is shown only once. Stored encrypted and used only on our servers.

Screen: https://docs.grok.com/developers/quickstart

### 2. Management key (optional)

Only for billing, usage, API keys, audit logs and collections. A team admin makes it in the Grok Console under Settings, Management Keys (console.x.ai/team/default/settings/management-keys). It is a different key from the API key.

### 3. Team ID (optional)

Leave blank: it is read from your keys. Only set it if the management tools say they need it. It is on the Grok Console under Settings, Team.

### 4. Paste it into Awwtomation

In Awwtomation, open the xAI (Grok) connector, fill in the fields and click Connect. Awwtomation checks the connection with xAI (Grok) straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Grok Console (console.x.ai) open API Keys and choose Create API Key. Leave the endpoint and model ACLs open, or pick the ones your AI may use. The key is shown only once. Stored encrypted and used only on our servers.
- Management key (managementKey): Only for billing, usage, API keys, audit logs and collections. A team admin makes it in the Grok Console under Settings, Management Keys (console.x.ai/team/default/settings/management-keys). It is a different key from the API key.
- Team ID (teamId): Leave blank: it is read from your keys. Only set it if the management tools say they need it. It is on the Grok Console under Settings, Team.

## Connect in Awwtomation

- Open Marketplace, pick xAI (Grok), then follow "Connect xAI (Grok)".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect xAI (Grok)" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows xAI (Grok) as Connected with your account name. Ask the AI a question about your xAI (Grok) data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: xAI (Grok) did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in xAI (Grok) and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: xAI (Grok) rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/xai/