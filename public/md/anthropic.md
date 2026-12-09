# Anthropic (Claude) setup for Awwtomation

A api key from your Anthropic (Claude) account.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://platform.claude.com/docs/en/manage-claude/api-keys
- Provider docs: https://platform.claude.com/docs/en/manage-claude/api-keys

## What you need

- A Anthropic (Claude) account that can create API credentials

## Get your Anthropic (Claude) credentials

### 1. Get the api key

In the Claude Console open Settings, API keys (platform.claude.com/keys/api-keys) and choose Create key. It is shown only once. Stored encrypted and used only on our servers.

Screen: https://platform.claude.com/docs/en/manage-claude/api-keys

### 2. Admin API key (optional)

Only for members, workspaces, API keys, usage and cost. An organization admin makes it in the Claude Console under Settings, Admin keys (platform.claude.com/keys/admin-keys). On Claude Enterprise, use admin.claude.com, Identity and access, API keys.

### 3. Workspace ID (optional)

Leave blank for a normal workspace key. Only a key scoped to the whole organization needs it: copy the ID from the Claude Console under Settings, Workspaces.

### 4. Paste it into Awwtomation

In Awwtomation, open the Anthropic (Claude) connector, fill in the fields and click Connect. Awwtomation checks the connection with Anthropic (Claude) straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Claude Console open Settings, API keys (platform.claude.com/keys/api-keys) and choose Create key. It is shown only once. Stored encrypted and used only on our servers.
- Admin API key (adminKey): Only for members, workspaces, API keys, usage and cost. An organization admin makes it in the Claude Console under Settings, Admin keys (platform.claude.com/keys/admin-keys). On Claude Enterprise, use admin.claude.com, Identity and access, API keys.
- Workspace ID (workspaceId): Leave blank for a normal workspace key. Only a key scoped to the whole organization needs it: copy the ID from the Claude Console under Settings, Workspaces.

## Connect in Awwtomation

- Open Marketplace, pick Anthropic (Claude), then follow "Connect Anthropic (Claude)".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Anthropic (Claude)" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Anthropic (Claude) as Connected with your account name. Ask the AI a question about your Anthropic (Claude) data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Anthropic (Claude) did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Anthropic (Claude) and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Anthropic (Claude) rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/anthropic/