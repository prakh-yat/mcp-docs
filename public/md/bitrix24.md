# Bitrix24 setup for Awwtomation

An inbound webhook URL from Developer resources, Other, Inbound webhook in Bitrix24, with the permissions you tick.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://<portal>.bitrix24.com/rest/<user>/<secret>
- Credentials screen: https://www.bitrix24.com/apps/
- Provider docs: https://apidocs.bitrix24.com/local-integrations/local-webhooks.html

## What you need

- A Bitrix24 user allowed to create webhooks (usually an administrator)

## Get your Bitrix24 credentials

### 1. Get the inbound webhook url

In Bitrix24 open Developer resources → Other → Inbound webhook. Tick the permissions to allow (e.g. CRM, Tasks, Calendar, Users, Drive), save, and copy the webhook URL. It is a secret:

Screen: https://apidocs.bitrix24.com/local-integrations/local-webhooks.html

### 2. Paste it into Awwtomation

In Awwtomation, open the Bitrix24 connector, fill in the field and click Connect. Awwtomation checks the connection with Bitrix24 straight away.

## Fields Awwtomation asks for

- Inbound webhook URL (webhookUrl) [required]: In Bitrix24 open Developer resources → Other → Inbound webhook. Tick the permissions to allow (e.g. CRM, Tasks, Calendar, Users, Drive), save, and copy the webhook URL. It is a secret: stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Bitrix24, then follow "Connect Bitrix24".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Bitrix24" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Bitrix24 as Connected with your account name. Ask the AI a question about your Bitrix24 data to try it.

## Troubleshooting

### INVALID_CREDENTIALS or NO_AUTH_FOUND

Cause: The webhook was deleted or its user deactivated.

Fix: Create a new inbound webhook and paste its URL.

### insufficient_scope

Cause: The webhook lacks the permission for that area.

Fix: Edit the webhook, tick the permission and save.

### QUERY_LIMIT_EXCEEDED

Cause: Too many requests a second.

Fix: Wait a moment and retry.

### 401 Unauthorized

Cause: Bitrix24 did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Bitrix24 and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

---

Source: https://docs.awwtomation.com/docs/integrations/bitrix24/