# Sendcloud setup for Awwtomation

The Public key and Secret key of a Sendcloud API integration.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://app.sendcloud.com/v2/settings/integrations/manage
- Provider docs: https://sendcloud.dev/docs/getting-started/authentication

## What you need

- A Sendcloud account where you can add integrations
- A sender address set up in Sendcloud before you create labels

## Get your Sendcloud credentials

### 1. Open Integrations

Sign in to the Sendcloud panel (app.sendcloud.com) and open Settings, then Integrations.

Screen: https://app.sendcloud.com/v2/settings/integrations/manage

### 2. Create a Sendcloud API integration

Find Sendcloud API in the list and click Connect. Give the integration a name, such as Awwtomation, and tick Service Points if you want service point carriers. Leave Use OAuth2 authentication as it is: Awwtomation works either way. Click Save.

Screen: https://sendcloud.dev/docs/getting-started/how-to-create-your-api-keys

### 3. Copy the Public key and Secret key

Sendcloud shows a Public key and a Secret key for the new integration. Copy both. The Secret key is shown only once: if you lose it, create a new Sendcloud API integration. Stored encrypted and used only on our servers.

### 4. Paste it into Awwtomation

In Awwtomation, open the Sendcloud connector, paste the Public key and the Secret key into their fields and click Connect. Awwtomation checks the keys with Sendcloud straight away.

## Fields Awwtomation asks for

- Public key (publicKey) [required]: In the Sendcloud panel open Settings, then Integrations (app.sendcloud.com/v2/settings/integrations/manage). Find Sendcloud API, click Connect, give it a name and Save: the Public key and Secret key appear. Tick Service Points there too if you want service point carriers.
- Secret key (secretKey) [required]: Shown next to the Public key when the integration is created. Sendcloud shows it only once: if it is lost, create a new Sendcloud API integration. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Sendcloud, then follow "Connect Sendcloud".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Sendcloud" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Sendcloud as Connected with your organization name. Ask the AI to list your recent shipments to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Sendcloud did not accept the keys: they were mistyped, swapped, or the integration was deleted.

Fix: Copy both keys again from Settings, Integrations, Sendcloud API, or create a new Sendcloud API integration, and reconnect.

### 403 Forbidden on returns, pickups or support

Cause: Returns, the return portal, pickups, support claims and some carriers depend on the Sendcloud plan and on carrier setup.

Fix: Check the plan and the carrier settings in Sendcloud. Everything else keeps working.

### Service point carriers return 403

Cause: The Service Points option is off for the integration.

Fix: In Settings, Integrations, open the Sendcloud API integration and tick Service Points.

### 402 Payment Required when creating a label

Cause: Sendcloud needs a payment method on the account before it buys labels.

Fix: Add a payment method in the Sendcloud panel under Settings, Billing.

### 429 Too Many Requests

Cause: Sendcloud allows about 1,000 reads and 100 writes per minute.

Fix: Wait a minute and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/sendcloud/