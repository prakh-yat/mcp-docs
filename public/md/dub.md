# Dub setup for Awwtomation

A api key from your Dub account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://dub.co/docs/api-reference/authentication
- Provider docs: https://dub.co/docs/api-reference/authentication

## What you need

- A Dub account that can create API credentials

## Get your Dub credentials

### 1. Get the api key

In Dub (app.dub.co) open your workspace, then Settings, API Keys, and select Create. Choose All permissions (or Read only for a read-only connection), create it and copy the key, which starts with dub_. It is shown once. Stored encrypted and used only on our servers.

Screen: https://dub.co/docs/api-reference/authentication

### 2. Paste it into Awwtomation

In Awwtomation, open the Dub connector, fill in the field and click Connect. Awwtomation checks the connection with Dub straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Dub (app.dub.co) open your workspace, then Settings, API Keys, and select Create. Choose All permissions (or Read only for a read-only connection), create it and copy the key, which starts with dub_. It is shown once. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Dub, then follow "Connect Dub".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Dub" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Dub as Connected with your account name. Ask the AI a question about your Dub data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Dub did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Dub and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Dub rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/dub/