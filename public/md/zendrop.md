# Zendrop setup for Awwtomation

Nothing is typed into Awwtomation. You click Connect, sign in to Zendrop, and press Authorize on Zendrop's consent screen. Awwtomation stores the resulting OAuth token for you.

- Auth: OAuth authorization
- Setup time: 2 min
- API base URL: https://app.zendrop.com/mcp/v1
- Credentials screen: https://account.zendrop.com/login
- Provider docs: https://support.zendrop.com/en/articles/14461568-zendrop-mcp-developer-documentation

## What you need

- A Zendrop account you can sign in to at account.zendrop.com
- At least one store connected in Zendrop (Shopify, Wix, TikTok Shop or ClickFunnels). Without one, the product and order tools have nothing to read
- Pop-up blockers must allow the Zendrop authorization window to open

## Get your Zendrop credentials

### 1. Sign in and confirm a store is connected

Sign in at account.zendrop.com. If Connect Store is still showing in the top left, connect your Shopify, Wix, TikTok Shop or ClickFunnels store first.

Screen: https://account.zendrop.com/login

### 2. Start the connection from Awwtomation

Open the Zendrop connector in Awwtomation and click Connect. There are no fields to fill in.

### 3. Sign in with Zendrop in the popup

In the authorization window click Sign in with Zendrop. Use the account that owns the store.

### 4. Review the scopes and click Authorize

Read the permission list on Zendrop's consent screen, then click Authorize. The window closes and hands the token back to Awwtomation.

### 5. Check the connection in Awwtomation

Confirm the Zendrop card in Awwtomation reads Connected. Ask for your imported products or your trending products to check the token and the store link.

## Callback URL to register

https://app.awwtomation.com/api/providers/zendrop/callback

## Connect in Awwtomation

- Open Marketplace, pick Zendrop, then follow "Connect Zendrop".
- Choose an existing workspace or create one.
- Click "Authorize with Zendrop" and approve at Zendrop. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- catalog:read
- my_products:read
- my_products:write
- orders:read
- orders:write
- order_issues:read
- order_issues:write
- stores:read
- stores:write
- billing:read
- users:read
- reporting:read

## Verify

The Zendrop card in Awwtomation shows Connected with your Zendrop account name, and a request like "show my imported products" returns real catalog rows rather than an authorization error.

## Troubleshooting

### The authorization window never opens

Cause: A pop-up blocker is stopping Zendrop's authorize page.

Fix: Allow pop-ups for Awwtomation in your browser and click Connect again.

### 401 Unauthorized on every tool

Cause: The access token was revoked in Zendrop, or you authorized a different Zendrop account than the one that owns the store.

Fix: Disconnect the connector in Awwtomation and reconnect, signing in with the account that owns the store.

### Product and order tools return empty lists

Cause: No store is connected on the Zendrop side, so nothing is scoped to the token.

Fix: In Zendrop click Connect Store, link your Shopify, Wix or TikTok Shop store, then retry. There is no need to reconnect Awwtomation.

### 429 Too Many Requests during a bulk import

Cause: Zendrop caps writes at 30 per minute and fulfilment actions at 10 per minute.

Fix: Batch the work into smaller chunks or pause between requests. Reads have a much higher 120 per minute ceiling.

---

Source: https://www.docs.awwtomation.com/docs/integrations/zendrop/