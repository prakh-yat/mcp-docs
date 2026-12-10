# lemlist setup for Awwtomation

An API key from your lemlist team settings.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://app.lemlist.com/settings/integrations
- Provider docs: https://developer.lemlist.com/api-reference/getting-started/authentication

## What you need

- A lemlist account that belongs to a team

## Get your lemlist credentials

### 1. Open the Integrations settings

Sign in to lemlist (app.lemlist.com), click your profile picture in the bottom left corner and choose Settings, then open the Integrations tab.

Screen: https://app.lemlist.com/settings/integrations

### 2. Generate the API key

Click Generate a new API key and copy it right away: lemlist shows it only once. The key acts as you, with your permissions in the team. lemlist keys have no read-only kind; to block changes, choose read-only access for the connection in Awwtomation. Stored encrypted and used only on our servers.

Screen: https://developer.lemlist.com/api-reference/getting-started/authentication

### 3. Paste it into Awwtomation

In Awwtomation, open the lemlist connector, paste the key into the API key field and click Connect. Awwtomation checks the key with lemlist straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In lemlist, click your profile picture at the bottom left, open Settings, then the Integrations tab, and click Generate a new API key. Copy it right away: lemlist shows it only once.

## Connect in Awwtomation

- Open Marketplace, pick lemlist, then follow "Connect lemlist".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect lemlist" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows lemlist as Connected with your team name. Ask the AI to list your lemlist campaigns to try it.

## Troubleshooting

### 401 Unauthorized

Cause: lemlist did not accept the key: it was regenerated, deleted or copied incompletely.

Fix: Generate a new key in Settings, Integrations and reconnect.

### 400 Bad Request

Cause: lemlist could not read the key or match it to a team, often because part of it was not copied.

Fix: Copy the whole key again from Settings, Integrations and reconnect.

### 403 Forbidden

Cause: The key's user is blocked or no longer a member of the team.

Fix: Ask a current team member to generate a new key, then reconnect.

### 429 Too Many Requests

Cause: lemlist allows 20 requests every 2 seconds per key.

Fix: Wait a minute and connect again.

---

Source: https://docs.awwtomation.com/docs/integrations/lemlist/