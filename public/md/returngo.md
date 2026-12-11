# ReturnGO setup for Awwtomation

The API key from your ReturnGO dashboard and your shop address (for example mystore.myshopify.com).

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://app.returngo.ai/dashboard/settings/integrations/api
- Provider docs: https://support.returngo.ai/returngo-api-overview

## Approval required before this works

ReturnGO's API comes with the Pro plan or Enterprise. The Premium plan has no API access.

- Typical wait: None once the shop is on an eligible plan.
- Cost: Set by your ReturnGO plan; Pro starts at about $297 a month.
- Blocked until approved: The whole connection, since the API key is made in the ReturnGO dashboard.
- Works meanwhile: Check your plan in the ReturnGO dashboard.

## What you need

- A ReturnGO account on the Pro plan or above (API access is not part of the Premium plan)
- Access to the ReturnGO dashboard as the store owner or an admin

## Get your ReturnGO credentials

### 1. Copy the API key

Sign in to the ReturnGO dashboard and open Settings, then API. Copy the API key, or create one if the page has none. Each store owner has one key, and it works for every store that owner has in ReturnGO.

Screen: https://app.returngo.ai/dashboard/settings/integrations/api

### 2. Copy your shop address

At the top of the ReturnGO dashboard, click the copy icon next to your store name. This copies the shop address, for example mystore.myshopify.com, even though it is not shown on screen. If your shop has more than one portal (for example a warranty portal), note the portal name shown there too.

### 3. Paste it into Awwtomation

In Awwtomation, open the ReturnGO connector. Paste the key into API key and the address into Shop. Only for a second portal: open More options and fill in Portal name. Click Connect. Awwtomation checks the key against your shop straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the ReturnGO dashboard open Settings, then API, and copy the API key (create one if there is none). Each store owner has one key, and it works for all of that owner's stores. API access comes with the Pro plan and above. Stored encrypted and used only on our servers.
- Shop (shopName) [required]: At the top of the ReturnGO dashboard, click the copy icon next to your store name: that copies the shop address. Paste it here. A Shopify store handle or admin link works too.
- Portal name (portal): Only for shops with more than one ReturnGO portal (for example a returns portal and a warranty portal). Leave blank to use the first portal. The portal name is shown next to the store name at the top of the dashboard.

## Connect in Awwtomation

- Open Marketplace, pick ReturnGO, then follow "Connect ReturnGO".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect ReturnGO" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows ReturnGO as Connected with your shop address. Ask the AI to list your newest pending returns to try it.

## Troubleshooting

### 401 Unauthorized, or a message that ReturnGO did not accept the API key

Cause: The key is missing, was copied incompletely, or was replaced by a new one.

Fix: Copy the key again from Settings, then API in the ReturnGO dashboard and reconnect.

### 403 Forbidden: ReturnGO accepted the key but not for this shop

Cause: The shop address is mistyped, or it belongs to a different ReturnGO owner than the key.

Fix: Click the copy icon next to your store name at the top of the dashboard, paste that address into Shop, and use the key of the account that owns the store.

### No API page in Settings

Cause: API access comes with the Pro plan and above.

Fix: Upgrade the ReturnGO plan or ask ReturnGO support, then create the key.

### 429 Too Many Requests

Cause: ReturnGO allows 5 calls a second and 2000 calls a day per key by default.

Fix: Wait a minute and try again. ReturnGO support can raise the limit.

---

Source: https://docs.awwtomation.com/docs/integrations/returngo/