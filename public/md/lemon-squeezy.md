# Lemon Squeezy setup for Awwtomation

You paste one value into Awwtomation: an API key made under Settings, API in your Lemon Squeezy dashboard. Awwtomation then lists the stores the key reaches and you pick the one this connection is for.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.lemonsqueezy.com/v1
- Credentials screen: https://app.lemonsqueezy.com/settings/api
- Provider docs: https://docs.lemonsqueezy.com/api

## What you need

- A Lemon Squeezy account with at least one store
- For your real sales, a key made with Test Mode switched off. A key made in test mode sees test data only
- No OAuth app, redirect URL or review is needed: the key is the whole setup

## Get your Lemon Squeezy credentials

### 1. Sign in and check Test Mode

Sign in at app.lemonsqueezy.com. At the bottom of the sidebar, under your store's name, is the Test Mode switch. A key made while it is on sees only test orders, subscriptions and customers; turn it off first if the AI should work with your real sales. If you run several stores, any one can be open: Awwtomation lists every store the key reaches.

Screen: https://app.lemonsqueezy.com

### 2. Open Settings, then API

In the sidebar open Settings, then API. The page lists your API keys. Click the + button on the right of API keys to make a new one.

Screen: https://app.lemonsqueezy.com/settings/api

### 3. Name the key and copy it

Type a name you will recognise, such as Awwtomation (names cannot be changed later), and submit. Lemon Squeezy shows the new key, a long string that starts with `eyJ`, in a window. Copy it with the copy button before you close the window: it is never shown again.

Screen: https://app.lemonsqueezy.com/settings/api

### 4. Paste the key into Awwtomation and pick the store

In Awwtomation, paste the key into API key and connect. Awwtomation checks it, then lists every store it reaches. Choose the store for this workspace; to connect another store too, put it in a workspace of its own.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Lemon Squeezy open Settings, then API, click the plus button, name the key Awwtomation and copy it. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Lemon Squeezy, then follow "Connect Lemon Squeezy".
- After sign-in, choose the stores to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Lemon Squeezy" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Lemon Squeezy connection Verified with the store's name, and adds (test mode) for a test key. Asking the AI for last month's sales, or for the newest orders, returns them from that store.

## Troubleshooting

### "Lemon Squeezy did not accept this API key. Keys expire after a year and can be deleted: make a new one in Lemon Squeezy, Settings > API, and paste the whole key."

Cause: The key was copied only in part, was deleted, or is more than a year old.

Fix: Make a new key under **Settings**, **API**, copy the whole key from the window and paste it again.

### "This API key does not reach any store yet."

Cause: The account has no store set up yet.

Fix: Finish creating a store in Lemon Squeezy, then connect again.

### "This API key no longer reaches the store this connection was made for."

Cause: The key was replaced or the store was removed from the account.

Fix: Make a key that covers the store and reconnect.

### The AI finds no orders or subscriptions you know exist

Cause: The key was made in test mode, so it sees test data only.

Fix: Switch Test Mode off, make a new key and reconnect with it.

### "Pass product_id to list variants"

Cause: Variants, prices, files, order items and similar records carry no store, so on a store-bound connection they are listed per parent record.

Fix: Let the AI find the parent first, for example list_products with include=variants, which returns every variant at once.

### A subscription change has no effect

Cause: Subscriptions paid with PayPal cannot be changed through the API.

Fix: Send the customer the update link from the subscription (urls.customer_portal_update_subscription) so they make the change in the customer portal.

### Tools fail with 429

Cause: The key made more than 300 requests in a minute (60 a minute for license key checks).

Fix: Wait a minute and retry. Awwtomation already retries a throttled request once it is allowed.

---

Source: https://www.docs.awwtomation.com/docs/integrations/lemon-squeezy/