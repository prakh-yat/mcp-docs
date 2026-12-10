# Datadog setup for Awwtomation

An API key and an application key from Datadog's Organization Settings.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.datadoghq.com/account_management/api-app-keys/
- Provider docs: https://docs.datadoghq.com/account_management/api-app-keys/

## What you need

- A Datadog account in the organization your AI should see
- A role that can create API keys and application keys (Datadog Admin or Standard by default)

## Get your Datadog credentials

### 1. Make an API key

Sign in to Datadog. Open your account menu at the bottom left, choose Organization Settings, then the API Keys tab. Click New Key, name it Awwtomation and click Create API Key. Click the new key and copy its value. This goes in the API key field.

Screen: https://docs.datadoghq.com/account_management/api-app-keys/

### 2. Make an application key

In Organization Settings, open Application Keys and click New Key. Name it Awwtomation and create it. Copy the key straight away: Datadog may show it only once. It acts as you, with your role's permissions. For a read-only connection, make it as a user with the Datadog Read Only role, or limit its scopes to the read permissions. This goes in the Application key field.

Screen: https://docs.datadoghq.com/account_management/api-app-keys/

### 3. Paste both keys into Awwtomation

In Awwtomation, open the Datadog connector, paste the two keys and click Connect. Leave Datadog site under More options on Automatic: Awwtomation tries every Datadog site and keeps the one that accepts the API key. Awwtomation checks both keys with Datadog straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Datadog open Organization Settings (your account menu at the bottom left), then API Keys. Click New Key, name it, then click the key and copy its value. Stored encrypted and used only on our servers.
- Application key (appKey) [required]: In Organization Settings open Application Keys and click New Key. Copy the key right away: Datadog may show it only once. It acts as you, with your role's permissions.
- Datadog site (site): Leave on Automatic: Awwtomation tries every Datadog site and keeps the one that accepts the API key. The site is in the address you open Datadog at, for example app.datadoghq.eu is EU1.

## Connect in Awwtomation

- Open Marketplace, pick Datadog, then follow "Connect Datadog".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Datadog" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Datadog as Connected with your organization's name, the site (for example EU1) and the user the application key acts as. Ask the AI which monitors are alerting to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Datadog did not accept the API key on any site: it was revoked, copied incompletely, it is a client token (starts with pub) rather than an API key, or the Datadog site chosen under More options is not yours. A key made a moment ago can also take a short while to work.

Fix: Copy the API key again from Organization Settings, API Keys, leave Datadog site on Automatic and reconnect.

### 403 Forbidden

Cause: Datadog accepted the API key but refused the application key, or a tool needs a permission the key's user (or the key's scopes) does not have. Some newer Datadog features also answer 403 until they are enabled for the organization.

Fix: Make a new application key in Organization Settings, Application Keys, in the same organization as the API key, as a user whose role has the permissions you need, then reconnect.

### 429 Too Many Requests

Cause: Datadog's rate limit for that endpoint was reached.

Fix: Wait for the time in the X-RateLimit-Reset header, often under a minute, and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/datadog/