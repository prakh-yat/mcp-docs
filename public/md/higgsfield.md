# Higgsfield setup for Awwtomation

A api key id from your Higgsfield account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.higgsfield.ai/docs/authentication
- Provider docs: https://docs.higgsfield.ai/docs/authentication

## What you need

- A Higgsfield account that can create API credentials

## Get your Higgsfield credentials

### 1. Get the api key id

In the Higgsfield Console (console.higgsfield.ai) open API keys and create a key. Paste its key ID here, or the whole key_id:key_secret pair and leave the next field empty. Stored encrypted and used only on our servers.

Screen: https://docs.higgsfield.ai/docs/authentication

### 2. API key secret (optional)

The secret shown once when the key is created, under API keys in the Higgsfield Console. Leave empty if you pasted key_id:key_secret above. If the secret is lost, create a new key.

### 3. Paste it into Awwtomation

In Awwtomation, open the Higgsfield connector, fill in the fields and click Connect. Awwtomation checks the connection with Higgsfield straight away.

## Fields Awwtomation asks for

- API key ID (apiKey) [required]: In the Higgsfield Console (console.higgsfield.ai) open API keys and create a key. Paste its key ID here, or the whole key_id:key_secret pair and leave the next field empty. Stored encrypted and used only on our servers.
- API key secret (apiSecret): The secret shown once when the key is created, under API keys in the Higgsfield Console. Leave empty if you pasted key_id:key_secret above. If the secret is lost, create a new key.

## Connect in Awwtomation

- Open Marketplace, pick Higgsfield, then follow "Connect Higgsfield".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Higgsfield" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Higgsfield as Connected with your account name. Ask the AI a question about your Higgsfield data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Higgsfield did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Higgsfield and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Higgsfield rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/higgsfield/