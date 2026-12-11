# Ordoro setup for Awwtomation

An API key's Client ID and Client Secret from your Ordoro account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://app.ordoro.com/
- Provider docs: https://support.ordoro.com/how-to-create-an-api-key-for-ordoro/

## Approval required before this works

API access needs Ordoro Shipping Premium, or an Inventory or Dropshipping Advanced or Premium plan. On lower plans there is no API Keys page.

- Typical wait: None once the account is on an eligible plan.
- Cost: Set by your Ordoro plan.
- Blocked until approved: The whole connection, since the API key is made on the API Keys page.
- Works meanwhile: Check your plan under Account Settings in Ordoro.

## What you need

- An Ordoro account on a plan with API access: Shipping Premium, or an Inventory or Dropshipping Advanced or Premium plan
- An Ordoro user that can open Account Settings

## Get your Ordoro credentials

### 1. Open API Keys in Ordoro

Sign in to Ordoro (app.ordoro.com). Open the menu under your company name in the top right, choose Account Settings, then API Keys. If there is no API Keys page, your plan does not include API access yet.

Screen: https://support.ordoro.com/how-to-create-an-api-key-for-ordoro/

### 2. Create an API key

Click Add an API Key, give it a name such as Awwtomation, and click Create New API Key. Then click Edit next to the new key to see its Client ID and Client Secret. Treat the Client Secret like a password.

### 3. Paste it into Awwtomation

In Awwtomation, open the Ordoro connector, paste the key's Client ID into Client ID and its Client Secret into Client Secret, and click Connect. Awwtomation checks the key with Ordoro straight away.

## Fields Awwtomation asks for

- Client ID (clientId) [required]: In Ordoro open the menu under your company name, then Account Settings, API Keys. Select Add an API Key, give it a name and select Create New API Key, then Edit next to it to see the Client ID and Client Secret. Copy the Client ID here.
- Client Secret (clientSecret) [required]: From the same API key in Ordoro (Account Settings, API Keys, Edit). Treat it like a password. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Ordoro, then follow "Connect Ordoro".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Ordoro" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Ordoro as Connected with your company name. Ask the AI which Ordoro orders are awaiting fulfillment to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Ordoro did not accept the Client ID and Client Secret: the key was deleted, or one of the values was copied incompletely or swapped.

Fix: Open Account Settings, API Keys in Ordoro, click Edit next to the key, copy both values again (or make a new key) and reconnect.

### 402 or 403 Forbidden

Cause: The Ordoro plan does not include API access.

Fix: API access comes with Shipping Premium and the Inventory or Dropshipping Advanced and Premium plans. Change the plan in Ordoro or ask support@ordoro.com, then reconnect.

### 429 Too Many Requests

Cause: Ordoro allows about 500 requests a minute per account and this account went over it.

Fix: Wait a minute and connect again.

---

Source: https://docs.awwtomation.com/docs/integrations/ordoro/