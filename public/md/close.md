# Close setup for Awwtomation

An API key from your Close account, made under Settings, Developer, API Keys.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://app.close.com/settings/developer/api-keys/
- Provider docs: https://developer.close.com/api/overview/api-key-authentication

## What you need

- A Close account whose role can manage its own API keys (most roles can; Restricted Users can only make read-only keys)

## Get your Close credentials

### 1. Open API Keys in Close

Sign in to Close (app.close.com) and open Settings, then Developer, then API Keys. The key will act as you, with your role's permissions, in the organization you are signed in to.

Screen: https://app.close.com/settings/developer/api-keys/

### 2. Create the API key

Click + New API Key and give it a name such as Awwtomation. Choose the access level Read, write, and delete so the AI can create and update records, or Read only for a read-only connection. Create it and copy the key straight away: Close shows it only once.

Screen: https://help.close.com/docs/api-keys-oauth

### 3. Paste it into Awwtomation

In Awwtomation, open the Close connector, paste the key into the API key field and click Connect. Awwtomation checks the key with Close straight away. Stored encrypted and used only on our servers.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Close, open Settings, then Developer, then API Keys, and click + New API Key. Name it, choose its access level, and copy the key. Close shows it only once.

## Connect in Awwtomation

- Open Marketplace, pick Close, then follow "Connect Close".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Close" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Close as Connected with your organization name and email. Ask the AI to list your newest leads to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Close did not accept the key: it was deleted, its user left the organization, or it was copied incompletely.

Fix: Make a new key in Close under Settings, Developer, API Keys, and reconnect.

### 403 Forbidden

Cause: Close accepted the key but refused to show the account, usually because the key's user is no longer active in the organization.

Fix: Check the user is still active in Close, or make a new key and reconnect.

### 400 Bad Request

Cause: The pasted value is not a whole Close API key.

Fix: Copy the whole key again and paste it into the API key field.

### 429 Too Many Requests

Cause: Close is rate-limiting this key or organization.

Fix: Wait a minute and connect again.

### Writes are refused

Cause: The key was made with the Read only access level.

Fix: Make a new key with Read, write, and delete and reconnect, or keep the connection read-only.

---

Source: https://docs.awwtomation.com/docs/integrations/close/