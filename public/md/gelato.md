# Gelato setup for Awwtomation

A Gelato API key created in the API portal of the Gelato dashboard.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://order.gelatoapis.com
- Credentials screen: https://dashboard.gelato.com
- Provider docs: https://dashboard.gelato.com/docs/

## What you need

- A Gelato account
- A billing method on the account if the AI will place orders

## Get your Gelato credentials

### 1. Open the API portal

Sign in to the Gelato dashboard and open the API portal, where API keys are created and managed.

Screen: https://dashboard.gelato.com

### 2. Create a key for Awwtomation

Create a new API key, name it Awwtomation and copy it. Treat it like a password.

Screen: https://dashboard.gelato.com

### 3. Paste it into Awwtomation

In Awwtomation, open the Gelato connector, paste the key into API key and click Connect.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Gelato dashboard open the API portal and create or copy an API key. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Gelato, then follow "Connect Gelato".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Gelato" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Gelato as Connected. Asking for the product catalogs lists Gelato's catalogs such as posters and t-shirts.

## Troubleshooting

### 401 Unauthorized

Cause: The key was copied incompletely or revoked.

Fix: Create a new key in the API portal and paste it again.

### Order rejected for a duplicate reference

Cause: orderReferenceId must be unique per order.

Fix: Use a new reference, such as your store's order number.

---

Source: https://docs.awwtomation.com/docs/integrations/gelato/