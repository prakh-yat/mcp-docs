# fal.ai setup for Awwtomation

A api key from your fal.ai account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://fal.ai/docs/documentation/model-apis/authentication/key-based
- Provider docs: https://fal.ai/docs/documentation/model-apis/authentication/key-based

## What you need

- A fal.ai account that can create API credentials

## Get your fal.ai credentials

### 1. Get the api key

On fal.ai open Dashboard, Keys (fal.ai/dashboard/keys) and choose Add key. The API preset runs models and reads history and assets. Pick FULL or READONLY if your AI should also read billing and spend. Copy the whole key, both parts and the colon; it is shown only once. Stored encrypted and used only on our servers.

Screen: https://fal.ai/docs/documentation/model-apis/authentication/key-based

### 2. Paste it into Awwtomation

In Awwtomation, open the fal.ai connector, fill in the field and click Connect. Awwtomation checks the connection with fal.ai straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: On fal.ai open Dashboard, Keys (fal.ai/dashboard/keys) and choose Add key. The API preset runs models and reads history and assets. Pick FULL or READONLY if your AI should also read billing and spend. Copy the whole key, both parts and the colon; it is shown only once. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick fal.ai, then follow "Connect fal.ai".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect fal.ai" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows fal.ai as Connected with your account name. Ask the AI a question about your fal.ai data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: fal.ai did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in fal.ai and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: fal.ai rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/fal/