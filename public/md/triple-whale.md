# Triple Whale setup for Awwtomation

An API key from Triple Whale (Data, APIs) and the Shop ID it should read.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://app.triplewhale.com/api-keys
- Provider docs: https://triplewhale.readme.io/reference/creating-and-managing-triple-whale-api-keys

## Approval required before this works

Triple Whale includes API access on its paid plans. On a paid plan you make the key yourself under Data, APIs; nothing is reviewed.

- Typical wait: None on a paid plan. If the API page is missing, Triple Whale Customer Success turns it on.
- Cost: Included in the paid Triple Whale plan.
- Blocked until approved: On a free account there is no API page, so no key can be made.
- Works meanwhile: Ask the shop's Triple Whale admin to generate a key under Data, APIs, and note the shop's Shop ID.

## What you need

- A Triple Whale account with access to the shop you want to connect
- Permission to generate API keys (if you cannot, Triple Whale Customer Success can turn it on)

## Get your Triple Whale credentials

### 1. Copy your Shop ID

Open Triple Whale and look at the address bar. Copy the value after ?shop-id=, which for a Shopify store is its myshopify.com address, like example.myshopify.com. You can also paste the whole address into the Shop ID field.

Screen: https://app.triplewhale.com

### 2. Generate an API key

In Triple Whale open Data, then APIs, and select Generate API Key. Add a Name, set an Expiration (keys expire after 90 days unless you choose Never or another date), and select the scopes: Summary Page: Read and Pixel Attribution: Read for reports, Customer PII: Read to see customer details in SQL results, and the Write scopes (Orders, Products, Customers, Subscriptions, Ads, Email/SMS, PPS, Compliance) for any data you want to send in. Select Generate API Key and copy the key from the popup. It is shown once.

Screen: https://app.triplewhale.com/api-keys

### 3. Paste it into Awwtomation

In Awwtomation, open the Triple Whale connector, paste the key into API key and the shop into Shop ID, and click Connect. Awwtomation checks the key and that it can open the shop straight away. The connection starts read-only.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Triple Whale open Data, then APIs (app.triplewhale.com/api-keys), and select Generate API Key. Name it, pick an expiration (keys expire after 90 days unless you choose otherwise), and tick the scopes: Summary Page: Read and Pixel Attribution: Read for reports, Customer PII: Read to see customer details in SQL, and the Write scopes of the data you want to send in. Generate it and copy the key; it is shown once. Stored encrypted and used only on our servers.
- Shop ID (shop) [required]: The shop-id in your Triple Whale address bar: open Triple Whale and copy the value after ?shop-id= (for a Shopify store, its myshopify.com address). You can also paste the whole address. The person who made the key must be able to open this shop.

## Connect in Awwtomation

- Open Marketplace, pick Triple Whale, then follow "Connect Triple Whale".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Triple Whale" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Triple Whale as Connected with your shop name, like Triple Whale: example.myshopify.com. Ask the AI for last week's revenue and ad spend to try it.

## Troubleshooting

### 401 Unauthorized

Cause: The key was mistyped, revoked, rotated or expired, or it lacks the scope a tool needs (for example Summary Page: Read).

Fix: In Data, APIs edit the key to add the scope, or generate a new key and reconnect.

### 403 Forbidden

Cause: The Shop ID is missing or malformed, or the person who made the key cannot open that shop.

Fix: Copy the shop-id from the Triple Whale address bar again, and make the key with a user who can open that shop.

### 500 Internal Server Error

Cause: Usually a Shop ID that is not a shop on the account.

Fix: Check the Shop ID matches the one in the address bar, then reconnect.

### Customer details show as blocked

Cause: The key does not have the Customer PII: Read scope.

Fix: Edit the key in Data, APIs to add Customer PII: Read.

### 429 Too Many Requests

Cause: Triple Whale rate-limited the key.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/triple-whale/