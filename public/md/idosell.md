# IdoSell setup for Awwtomation

Your IdoSell panel address and an Admin API key made in the panel.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://idosell.readme.io/docs/access-to-the-api
- Provider docs: https://idosell.readme.io/docs/access-to-the-api

## What you need

- An IdoSell shop (a free demo panel works) and a panel account that may manage API access keys

## Get your IdoSell credentials

### 1. Note your panel address

Sign in to your IdoSell panel and copy the address from your browser, such as client12345.idosell.com. If you reach the panel through your shop's own domain, that address works too. This goes in the Panel address field.

### 2. Create the Admin API key

In the panel open Administration, then API, then Access keys to Admin API, and add a new key. For each area (PIM products, OMS orders, CRM customers, CMS content, SYSTEM settings, WMS warehouse) choose read, or read and write so your AI can make changes. Leave the address limit off. Save and copy the key. This goes in the Admin API key field.

Screen: https://idosell.readme.io/docs/access-to-the-api

### 3. Paste it into Awwtomation

In Awwtomation, open the IdoSell connector, fill in Panel address and Admin API key and click Connect. Awwtomation checks the connection with IdoSell straight away and names your company and shops.

## Fields Awwtomation asks for

- Panel address (panelUrl) [required]: The address you sign in to your IdoSell panel at, such as client12345.idosell.com. Your shop's own panel domain works too.
- Admin API key (apiKey) [required]: Paste your Admin API key

## Connect in Awwtomation

- Open Marketplace, pick IdoSell, then follow "Connect IdoSell".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect IdoSell" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows IdoSell as Connected with your company name and panel address. Ask the AI to list today's new orders to try it.

## Troubleshooting

### 401 Unauthorized

Cause: IdoSell did not accept the key: it was deleted, turned off, copied incompletely, or made in a different panel.

Fix: Copy the key again from Access keys to Admin API, check the panel address, and reconnect.

### 403 Forbidden

Cause: The key has no read access to SYSTEM or OMS, or it is limited to some addresses.

Fix: Edit the key, give it read (and write) access to the areas you need, remove the address limit, and reconnect.

### 404 Not Found

Cause: The panel address is not an IdoSell panel.

Fix: Enter the address you sign in to IdoSell at, such as client12345.idosell.com.

### 429 Too Many Requests

Cause: IdoSell is limiting requests from this key.

Fix: Wait a minute and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/idosell/