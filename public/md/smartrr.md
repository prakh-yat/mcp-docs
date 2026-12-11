# Smartrr setup for Awwtomation

An access token (API key) from the Smartrr admin in your Shopify store.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://help.smartrr.com/en/collections/19818742-for-developers
- Provider docs: https://help.smartrr.com/en/collections/19818742-for-developers

## What you need

- Smartrr installed on your Shopify store
- Access to the Smartrr admin with permission to create API keys

## Get your Smartrr credentials

### 1. Open the API Keys tab

In your Shopify admin open the Smartrr app. In the left menu, under Configuration, select Integrations, then open the API Keys tab and select Create Key.

Screen: https://help.smartrr.com/en/collections/19818742-for-developers

### 2. Create the access token

Enter a Token Nickname and an Application Nickname, for example Awwtomation. Set the permissions: Read and Write on Subscriptions, Customers and Webhooks lets the AI make changes; Read alone is enough for a read-only connection. Press Create and copy the key.

### 3. Paste it into Awwtomation

In Awwtomation, open the Smartrr connector, paste the key into Access token and click Connect. Awwtomation checks the connection with Smartrr straight away and shows your store's name.

## Fields Awwtomation asks for

- Access token (accessToken) [required]: In the Smartrr admin: Integrations (under Configuration), then the API Keys tab, Create Key. Name it Awwtomation, set the permissions (Read and Write on Subscriptions, Customers and Webhooks for full use), press Create and copy the key. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Smartrr, then follow "Connect Smartrr".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Smartrr" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Smartrr as Connected with your store name and Shopify domain. Ask the AI to list your active subscriptions to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Smartrr did not accept the access token: it was deleted or copied incompletely. Smartrr can also answer an unknown token with a server error, which Awwtomation reports the same way.

Fix: Create a new key in the Smartrr admin under Integrations, API Keys and reconnect.

### 403 Forbidden

Cause: The key does not have permission for the area the request touches, for example Subscriptions, Customers or Webhooks.

Fix: Edit the key's permissions in Integrations, API Keys (set the areas you need to Read and Write), or create a new key, then reconnect.

### 404 Not Found

Cause: Smartrr could not find a store for this key.

Fix: Create a new key from the store you want to connect and reconnect.

### 429 Too Many Requests

Cause: Smartrr is limiting requests for the store.

Fix: Wait a minute and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/smartrr/