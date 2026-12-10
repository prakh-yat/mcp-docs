# Tally setup for Awwtomation

An API key from your Tally account settings.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://tally.so/settings/api-keys
- Provider docs: https://developers.tally.so/api-reference/api-keys

## What you need

- A Tally account (any plan; creating workspaces and using folders needs Tally Pro)
- Membership of the Tally organization whose forms you want to use

## Get your Tally credentials

### 1. Open API keys in Tally

Sign in to Tally (tally.so), open Settings, then API keys. A key acts as you, in the organization you create it in.

Screen: https://tally.so/settings/api-keys

### 2. Create and copy the key

Select Create API key and copy the key straight away: Tally shows it only once. It starts with tly-. If you lose it, create a new one.

Screen: https://developers.tally.so/api-reference/api-keys

### 3. Paste it into Awwtomation

In Awwtomation, open the Tally connector, paste the key into API key and click Connect. Awwtomation checks the key with Tally straight away. Stored encrypted and used only on our servers.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Tally open Settings, then API keys, and select Create API key. Copy the key straight away: Tally shows it only once. The key acts as you, in the organization you made it in. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Tally, then follow "Connect Tally".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Tally" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Tally as Connected with your name. Ask the AI to list your forms or summarise a form's latest submissions to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Tally did not accept the key: it was deleted, copied incompletely, or the person who made it left the organization.

Fix: Create a new key under Settings, API keys in Tally and reconnect.

### 403 Forbidden

Cause: The key's user cannot reach this resource, or the call needs a paid plan (workspaces and folders need Tally Pro).

Fix: Check that the key's user is still in the organization and has access, or upgrade the plan, then reconnect.

### 404 Not Found

Cause: Tally could not find the user for this key.

Fix: Create a new key under Settings, API keys and paste it again.

### 429 Too Many Requests

Cause: Tally allows 100 requests a minute per key.

Fix: Wait a minute and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/tally/