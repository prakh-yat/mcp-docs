# Twitch setup for Awwtomation

A client id and client secret from your Twitch account.

- Auth: OAuth authorization
- Setup time: 5 min
- Credentials screen: https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/
- Provider docs: https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/

## What you need

- A Twitch account that can create API credentials

## Get your Twitch credentials

### 1. Get the client id

At dev.twitch.tv/console (turn on two-factor authentication first) open Applications and click Register Your Application. Give it a name, add the OAuth Redirect URL shown here, pick a Category, set Client Type to Confidential, and click Create. Then click Manage to see the Client ID.

Screen: https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/

### 2. Get the client secret

On the application's Manage page click New Secret and copy it straight away; Twitch shows it once. Stored encrypted and used only on our server.

### 3. Extension secret (optional)

Only for extension developers. Lets the extension backend tools (extension configuration, extension chat and PubSub messages, extension secrets) run. In the Developer Console open Extensions, your extension, Extension Settings, and copy a secret under Extension Secrets.

### 4. Extension Client ID (optional)

Only with an Extension secret. The extension's Client ID, used when a tool does not name the extension itself.

### 5. Paste it into Awwtomation

In Awwtomation, open the Twitch connector, fill in the fields and click Connect. Awwtomation checks the connection with Twitch straight away.

## Fields Awwtomation asks for

- Client ID (clientId) [required]: At dev.twitch.tv/console (turn on two-factor authentication first) open Applications and click Register Your Application. Give it a name, add the OAuth Redirect URL shown here, pick a Category, set Client Type to Confidential, and click Create. Then click Manage to see the Client ID.
- Client Secret (clientSecret) [required]: On the application's Manage page click New Secret and copy it straight away; Twitch shows it once. Stored encrypted and used only on our server.
- Extension secret (extensionSecret): Only for extension developers. Lets the extension backend tools (extension configuration, extension chat and PubSub messages, extension secrets) run. In the Developer Console open Extensions, your extension, Extension Settings, and copy a secret under Extension Secrets.
- Extension Client ID (extensionClientId): Only with an Extension secret. The extension's Client ID, used when a tool does not name the extension itself.

## Callback URL to register

https://app.awwtomation.com/api/providers/twitch/callback

## Connect in Awwtomation

- Open Marketplace, pick Twitch, then follow "Connect Twitch".
- Choose an existing workspace or create one.
- Click "Sign in with Twitch" and approve at Twitch. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Twitch as Connected with your account name. Ask the AI a question about your Twitch data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Twitch did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Twitch and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Twitch rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/twitch/