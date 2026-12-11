# Xentral setup for Awwtomation

Your Xentral address and a personal access token made in your Xentral instance.

- Auth: API credentials
- Setup time: 4 min
- Credentials screen: https://developer.xentral.com/reference/authentication
- Provider docs: https://developer.xentral.com/reference/authentication

## What you need

- A Xentral instance (cloud on xentral.biz or your own domain)
- Admin rights in Xentral: only admins can create personal access tokens

## Get your Xentral credentials

### 1. Copy your Xentral address

Open Xentral in your browser and copy the address at the top, for example https://yourcompany.xentral.biz. Only the start of it is needed; your instance name alone (yourcompany) works too. If your Xentral runs on your own domain, copy that address.

### 2. Create a personal access token

In Xentral select your user icon at the top right, then Account settings. Open Developer Settings, then Personal Access Tokens, and select Create token. Give it a name (for example Awwtomation, at most 50 characters), pick a duration (30, 60, 90 or 180 days) and choose the scopes: Admin read for a read-only connection, or Admin to let your AI create and change records. Select Create.

Screen: https://developer.xentral.com/reference/authentication

### 3. Copy the token

Xentral shows the token only once. Copy it straight away. It stops working at the end of the duration you chose; Xentral emails a reminder 14 and 3 days before. Stored encrypted and used only on our servers.

### 4. Paste it into Awwtomation

In Awwtomation, open the Xentral connector, enter your address in Xentral address, paste the token into Personal access token and click Connect. Awwtomation checks the connection with Xentral straight away by reading your projects.

## Fields Awwtomation asks for

- Xentral address (instanceUrl) [required]: The address in your browser when you use Xentral, like https://yourcompany.xentral.biz. Your instance name alone (yourcompany) works too. A custom domain is fine.
- Personal access token (apiToken) [required]: In Xentral select your user icon (top right), then Account settings, Developer Settings, Personal Access Tokens, and Create token. Name it (for example Awwtomation), pick a duration (up to 180 days) and the scopes: Admin read for read-only, or Admin to let your AI make changes. Select Create and copy the token; Xentral shows it only once. Making tokens needs admin rights. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Xentral, then follow "Connect Xentral".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Xentral" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Xentral as Connected with your instance address. Ask the AI to list your newest sales orders to try it. Connections start read-only; allow write actions only if you want the AI to create or change orders, stock or invoices in your live ERP.

## Troubleshooting

### 401 Unauthorized

Cause: Xentral did not accept the token: it was copied incompletely, it expired (tokens last at most 180 days) or it was deleted.

Fix: Create a new token under Account settings, Developer Settings, Personal Access Tokens and reconnect.

### 403 Forbidden

Cause: The token's scopes do not allow the call, or the Xentral module behind it is not active.

Fix: Give the token the Admin read scope (or Admin for write actions). Creating and editing tokens needs admin rights.

### 404 Not Found

Cause: The address is not a Xentral instance, or it has a typo.

Fix: Enter the address you open Xentral at, like https://yourcompany.xentral.biz, with nothing after it.

### Could not reach the address

Cause: The address is private, has no HTTPS, or is not open to the internet.

Fix: Use the public HTTPS address of your Xentral instance.

### 429 Too Many Requests

Cause: Xentral allows 100 requests a minute per instance.

Fix: Wait a minute and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/xentral/