# DeepSeek setup for Awwtomation

A api key from your DeepSeek account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://api-docs.deepseek.com/
- Provider docs: https://api-docs.deepseek.com/

## What you need

- A DeepSeek account that can create API credentials

## Get your DeepSeek credentials

### 1. Get the api key

On the DeepSeek Platform (platform.deepseek.com) open API keys, choose Create new API key, give it a name and copy it right away. It is shown only once. Stored encrypted and used only on our servers.

Screen: https://api-docs.deepseek.com/

### 2. Paste it into Awwtomation

In Awwtomation, open the DeepSeek connector, fill in the field and click Connect. Awwtomation checks the connection with DeepSeek straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: On the DeepSeek Platform (platform.deepseek.com) open API keys, choose Create new API key, give it a name and copy it right away. It is shown only once. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick DeepSeek, then follow "Connect DeepSeek".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect DeepSeek" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows DeepSeek as Connected with your account name. Ask the AI a question about your DeepSeek data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: DeepSeek did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in DeepSeek and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: DeepSeek rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/deepseek/