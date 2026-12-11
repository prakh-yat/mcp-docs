# Mirakl setup for Awwtomation

Your marketplace's Mirakl address and the shop API key from its seller back office.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://developer.mirakl.com/content/product/mmp/rest/seller/openapi3
- Provider docs: https://developer.mirakl.com/content/product/mmp/rest/seller/openapi3

## Approval required before this works

You need to be an accepted seller on a marketplace that runs on Mirakl, such as Best Buy, Carrefour, Decathlon or Fnac Darty. Each marketplace operator accepts its own sellers. Once you have a seller back office login, you make the shop API key yourself.

- Typical wait: Each marketplace sets its own seller onboarding time, and Mirakl publishes none. For a seller who already has a login, there is no wait.
- Cost: No fee for API access. Each marketplace sets its own selling terms and commissions.
- Blocked until approved: The whole connection, since the shop API key is made inside that marketplace's seller back office.
- Works meanwhile: Nothing on your own: the Seller API is for accepted sellers of each marketplace.

## What you need

- An approved seller shop on a marketplace that runs on Mirakl (for example Best Buy, Lowe's, Carrefour or Decathlon)
- A sign-in to that marketplace's Mirakl seller back office

## Get your Mirakl credentials

### 1. Find the marketplace address

Sign in to the marketplace's seller back office, the Mirakl site where you manage your shop, orders and offers. Copy the address from your browser up to the first slash, like https://yourmarketplace-prod.mirakl.net. Some marketplaces use their own domain; the marketplace's seller guide names it.

### 2. Copy the shop API key

In the back office open the menu under your name, then My user settings, then API key. Copy the key, or generate one if there is none. Generating a new key stops the old one, so update any other tool that uses it.

Screen: https://developer.mirakl.com/content/product/mmp/rest/seller/openapi3

### 3. Shop ID, only for several shops

If your user manages more than one shop on this marketplace, note the ID of the shop to use by default. Leave the field empty otherwise; the AI can still name another shop on each call.

### 4. Paste it into Awwtomation

In Awwtomation, open the Mirakl connector, enter the marketplace address and the API key (and the Shop ID if you need it), then click Connect. Awwtomation reads your shop's account to check the connection.

## Fields Awwtomation asks for

- Marketplace Mirakl address (baseUrl) [required]: The address of the marketplace's Mirakl back office, where you sign in to manage your shop, like https://yourmarketplace-prod.mirakl.net. The marketplace's seller guide lists it.
- Shop API key (apiKey) [required]: Paste your shop API key
- Shop ID (shopId): Only if your key reaches several shops: the shop to use by default. Leave empty to use the key's default shop.

## Connect in Awwtomation

- Open Marketplace, pick Mirakl, then follow "Connect Mirakl".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Mirakl" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Mirakl as Connected with your shop name and the marketplace address. Ask the AI which orders are waiting for acceptance to try it.

## Troubleshooting

### The marketplace did not accept this API key

Cause: The key was regenerated, copied incompletely, or belongs to another marketplace.

Fix: Copy the key again from My user settings, API key in this marketplace's back office and reconnect.

### Did not answer like a Mirakl marketplace

Cause: The address is the marketplace's public store, not its Mirakl back office.

Fix: Use the address of the seller back office you sign in to, like https://yourmarketplace-prod.mirakl.net.

### Refused to show that shop

Cause: The Shop ID does not belong to this key's user.

Fix: Check the Shop ID in the back office, or leave it empty to use the key's default shop.

### 429 Too Many Requests

Cause: Mirakl limits how often each call can be made per shop.

Fix: Wait the time Mirakl gives, then retry. For many changes use the price and stock imports.

---

Source: https://docs.awwtomation.com/docs/integrations/mirakl/