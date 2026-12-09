# Matomo setup for Awwtomation

Your Matomo address and a personal auth token from Administration, Personal, Security, Auth tokens.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://<your-matomo>/index.php
- Credentials screen: https://matomo.org/faq/general/faq_114/
- Provider docs: https://matomo.org/faq/general/faq_114/

## What you need

- A Matomo user with at least view access to a website

## Get your Matomo credentials

### 1. Get the matomo address

The address you open Matomo at, e.g. https://yourcompany.matomo.cloud or https://analytics.example.com.

Screen: https://matomo.org/faq/general/faq_114/

### 2. Get the auth token

In Matomo open Administration (cog) → Personal → Security → Auth tokens → Create new token, confirm your password, and copy it.

### 3. Paste it into Awwtomation

In Awwtomation, open the Matomo connector, fill in the fields and click Connect. Awwtomation checks the connection with Matomo straight away.

## Fields Awwtomation asks for

- Matomo address (url) [required]: The address you open Matomo at, e.g. https://yourcompany.matomo.cloud or https://analytics.example.com.
- Auth token (token) [required]: In Matomo open Administration (cog) → Personal → Security → Auth tokens → Create new token, confirm your password, and copy it. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Matomo, then follow "Connect Matomo".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Matomo" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Matomo as Connected with your account name. Ask the AI a question about your Matomo data to try it.

## Troubleshooting

### Your token_auth is invalid

Cause: The token was deleted or copied incompletely.

Fix: Create a new auth token.

### You can't access this resource

Cause: The user has no access to that site.

Fix: Give the user view (or write) access in Administration, Websites, Manage.

### 401 Unauthorized

Cause: Matomo did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Matomo and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Matomo rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/matomo/