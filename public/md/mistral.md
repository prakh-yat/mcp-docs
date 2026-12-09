# Mistral AI setup for Awwtomation

A api key from your Mistral AI account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.mistral.ai/admin/identity-access/api-keys
- Provider docs: https://docs.mistral.ai/admin/identity-access/api-keys

## What you need

- A Mistral AI account that can create API credentials

## Get your Mistral AI credentials

### 1. Get the api key

In Mistral Studio (console.mistral.ai) open API keys and create a key for the Workspace your AI should use. Copy it right away, it is shown only once. Stored encrypted and used only on our servers.

Screen: https://docs.mistral.ai/admin/identity-access/api-keys

### 2. Admin key (optional)

Only for the admin tools: users, workspaces, spending limits, audit logs and API keys. An Organization Admin creates it in the Mistral Admin panel. Leave blank otherwise.

### 3. Paste it into Awwtomation

In Awwtomation, open the Mistral AI connector, fill in the fields and click Connect. Awwtomation checks the connection with Mistral AI straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Mistral Studio (console.mistral.ai) open API keys and create a key for the Workspace your AI should use. Copy it right away, it is shown only once. Stored encrypted and used only on our servers.
- Admin key (adminKey): Only for the admin tools: users, workspaces, spending limits, audit logs and API keys. An Organization Admin creates it in the Mistral Admin panel. Leave blank otherwise.

## Connect in Awwtomation

- Open Marketplace, pick Mistral AI, then follow "Connect Mistral AI".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Mistral AI" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Mistral AI as Connected with your account name. Ask the AI a question about your Mistral AI data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Mistral AI did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Mistral AI and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Mistral AI rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/mistral/