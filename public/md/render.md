# Render setup for Awwtomation

An API key from Account settings, API Keys in the Render Dashboard.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.render.com/v1
- Credentials screen: https://dashboard.render.com/u/settings#api-keys
- Provider docs: https://render.com/docs/api

## What you need

- A Render account in at least one workspace

## Get your Render credentials

### 1. Get the api key

In the Render Dashboard open Account settings → API Keys → Create API Key, and copy it.

Screen: https://render.com/docs/api

### 2. Paste it into Awwtomation

In Awwtomation, open the Render connector, fill in the field and click Connect. Awwtomation checks the connection with Render straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Render Dashboard open Account settings → API Keys → Create API Key, and copy it. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Render, then follow "Connect Render".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Render" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Render as Connected with your account name. Ask the AI a question about your Render data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: The key was revoked.

Fix: Create a new key under Account settings, API Keys.

### 404 on a service

Cause: The service is in a workspace the key owner is not a member of.

Fix: Use list_owners to see reachable workspaces.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Render rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/render/