# Exa setup for Awwtomation

A api key from your Exa account.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://exa.ai/docs/get-started/quickstart
- Provider docs: https://exa.ai/docs/get-started/quickstart

## What you need

- A Exa account that can create API credentials

## Get your Exa credentials

### 1. Get the api key

In the Exa dashboard (dashboard.exa.ai) open API Keys in the left menu and select Create Key. Give it a name, and a budget if you want a spending cap, then copy the key. Stored encrypted and used only on our servers.

Screen: https://exa.ai/docs/get-started/quickstart

### 2. Team Management key (optional)

Only for managing keys and reading credits and usage. Exa turns on Team Management per team: ask support@exa.ai, then paste the service key they enable here. Leave empty to search, read and build Websets.

### 3. Data region (optional)

Leave Global unless your team has an EU key from Exa. EU sends search and page contents to api.eu.exa.ai, which serves auto and lite search only.

### 4. Paste it into Awwtomation

In Awwtomation, open the Exa connector, fill in the fields and click Connect. Awwtomation checks the connection with Exa straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Exa dashboard (dashboard.exa.ai) open API Keys in the left menu and select Create Key. Give it a name, and a budget if you want a spending cap, then copy the key. Stored encrypted and used only on our servers.
- Team Management key (serviceKey): Only for managing keys and reading credits and usage. Exa turns on Team Management per team: ask support@exa.ai, then paste the service key they enable here. Leave empty to search, read and build Websets.
- Data region (region): Leave Global unless your team has an EU key from Exa. EU sends search and page contents to api.eu.exa.ai, which serves auto and lite search only.

## Connect in Awwtomation

- Open Marketplace, pick Exa, then follow "Connect Exa".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Exa" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Exa as Connected with your account name. Ask the AI a question about your Exa data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Exa did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Exa and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Exa rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/exa/