# Attio setup for Awwtomation

A access token from your Attio account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://attio.com/help/reference/apps/generating-an-api-key
- Provider docs: https://attio.com/help/reference/apps/generating-an-api-key

## What you need

- A Attio account that can create API credentials

## Get your Attio credentials

### 1. Get the access token

In Attio, open the menu next to your workspace name, then Workspace settings, Developers, New access token. Name it, set its scopes, and copy the token. Only workspace admins can make one.

Screen: https://attio.com/help/reference/apps/generating-an-api-key

### 2. Paste it into Awwtomation

In Awwtomation, open the Attio connector, fill in the field and click Connect. Awwtomation checks the connection with Attio straight away.

## Fields Awwtomation asks for

- Access token (accessToken) [required]: In Attio, open the menu next to your workspace name, then Workspace settings, Developers, New access token. Name it, set its scopes, and copy the token. Only workspace admins can make one.

## Connect in Awwtomation

- Open Marketplace, pick Attio, then follow "Connect Attio".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Attio" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Attio as Connected with your account name. Ask the AI a question about your Attio data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Attio did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Attio and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Attio rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/attio/