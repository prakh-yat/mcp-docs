# Royal Mail Click & Drop setup for Awwtomation

The Auth Key of a Click & Drop API integration in Royal Mail Click & Drop.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://business.parcel.royalmail.com/
- Provider docs: https://api.parcel.royalmail.com/

## What you need

- A Royal Mail Click & Drop account where you can add integrations
- For labels and manifests through Awwtomation: a Royal Mail Online Business Account (OBA). Other accounts can import and read orders and print labels in Click & Drop

## Get your Royal Mail Click & Drop credentials

### 1. Open Integrations

Sign in to Click & Drop and open Settings, then Integrations.

Screen: https://business.parcel.royalmail.com/

### 2. Add a Click & Drop API integration

Click Add a new integration and choose Click & Drop API. Give it a name, such as Awwtomation, and save it.

Screen: https://help.parcel.royalmail.com/hc/en-gb/articles/360011462338

### 3. Copy the Auth Key

Open the integration you just made in the Integrations list. Click & Drop shows its Auth Key. Copy it. If you ever delete the integration and add a new one, it gets a new key and you reconnect with that.

### 4. Paste it into Awwtomation

In Awwtomation, open the Royal Mail Click & Drop connector, paste the key into the Auth Key field and click Connect. Awwtomation checks the key with Royal Mail straight away. The connection starts read-only: allow write actions only when you want your AI to create orders or labels, because labels commit real postage on your Royal Mail account.

## Fields Awwtomation asks for

- Auth Key (apiKey) [required]: In Click & Drop open Settings, then Integrations, and click Add a new integration. Choose Click & Drop API, give it a name and save. Open the integration you made and copy its Auth Key. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Royal Mail Click & Drop, then follow "Connect Royal Mail Click & Drop".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Royal Mail Click & Drop" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Royal Mail Click & Drop as Connected with your shipping account name. Ask the AI to list your recent Click & Drop orders to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Royal Mail did not accept the Auth Key: it was copied only in part, or the integration was deleted.

Fix: In Click & Drop open Settings, Integrations, your Click & Drop API integration, copy the Auth Key again and reconnect. If the integration is gone, add a new one.

### 403 Forbidden when connecting

Cause: Royal Mail answers 403 when the key does not match an integration on the account.

Fix: Copy the Auth Key again from the Click & Drop API integration, on its own, and reconnect.

### 403 Forbidden on labels or manifests

Cause: Royal Mail allows labels and manifests through the API only for Online Business Account (OBA) customers.

Fix: Print labels and manifest in Click & Drop itself, or ask Royal Mail about an OBA. Orders, services and customs keep working.

### 403 Forbidden on orders with full details or deleting orders

Cause: Those calls are reserved for ChannelShipper accounts.

Fix: Use the order list and order lookup tools instead, and cancel orders in Click & Drop.

### 429 Too Many Requests

Cause: Royal Mail is limiting requests from this key.

Fix: Wait a minute and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/royal-mail/