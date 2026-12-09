# Shippit setup for Awwtomation

Your Shippit API key from Settings, Integrations.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://app.shippit.com/api/3
- Credentials screen: https://app.shippit.com
- Provider docs: https://developer.shippit.com/dev_guide/using_apis/using_apis.html

## What you need

- A Shippit merchant account with carriers enabled and billing details added
- A Shippit user who can open Settings

## Get your Shippit credentials

### 1. Open Settings, then Integrations

In Shippit, open Settings and choose Integrations. Your API key is listed there.

Screen: https://app.shippit.com

### 2. Copy the API key

Copy the API key. Treat it like a password.

Screen: https://app.shippit.com

### 3. Paste it into Awwtomation

In Awwtomation, open the Shippit connector, paste the key into API key and click Connect.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Shippit open Settings → Integrations and copy the API key. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Shippit, then follow "Connect Shippit".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Shippit" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Shippit as Connected with your store name. Asking for a quote to a postcode returns carrier prices.

## Troubleshooting

### 401 Unauthorized

Cause: The API key is wrong or was regenerated.

Fix: Copy the key again from Settings, Integrations.

### 403 Forbidden on the product catalogue

Cause: Catalogue permissions on the API key are off by default.

Fix: Ask Shippit support to enable the product catalogue permissions for your key.

### 422 on create order

Cause: A required field for the chosen courier is missing, such as receiver phone for express.

Fix: Read the details in the error, add the named fields and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/shippit/