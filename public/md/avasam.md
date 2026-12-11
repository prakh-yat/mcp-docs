# Avasam setup for Awwtomation

A consumer key and a secret key from your Avasam seller account.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://app.avasam.com/seller/login/
- Provider docs: https://help.avasam.com/docs/seller-api

## What you need

- An Avasam seller account (the free plan works; each plan caps the orders you can place a month)
- Access to Settings, User Management in Avasam

## Get your Avasam credentials

### 1. Open the API keys

Sign in to Avasam (app.avasam.com) as a seller. Open Settings, select User Management, then select the API keys button in the top right corner of the screen.

Screen: https://help.avasam.com/docs/seller-api#creating-an-api-key-to-use-the-avasam-api

### 2. Generate the keys

If you have no key yet, select Generate key; Avasam returns you to the user list. Select the eye icons to reveal the consumer key and the secret key. To check what the key may do, select the API key user's name and look at its access rights: the default rights cover products and orders. Select Save if you change anything.

### 3. Paste it into Awwtomation

In Awwtomation, open the Avasam connector, paste the consumer key into Consumer key and the secret key into Secret key, and click Connect. Awwtomation signs in to Avasam and reads one of your sourced products straight away. The keys are stored encrypted and used only on our servers.

## Fields Awwtomation asks for

- Consumer key (consumerKey) [required]: Shown under API Keys in Avasam
- Secret key (secretKey) [required]: Shown next to the consumer key; select its eye icon to reveal it. Stored encrypted and used only on our servers to get short-lived access.

## Connect in Awwtomation

- Open Marketplace, pick Avasam, then follow "Connect Avasam".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Avasam" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Avasam as Connected with your seller account and the number of products you have sourced. Ask the AI to list your recent Avasam orders to try it.

## Troubleshooting

### Avasam did not accept the consumer key and secret key

Cause: The key was deleted or regenerated, or one of the values was copied incompletely. Avasam answers wrong keys with an error message rather than a 401.

Fix: In Avasam open Settings, User Management, API keys, reveal both keys with the eye icons, and paste each into its own field again.

### 403 Forbidden

Cause: The keys work, but the API key user's access rights do not include products or orders.

Fix: In Settings, User Management, select the API key user, turn on the rights for products and orders, save, and connect again.

### 429 Too Many Requests

Cause: Avasam limits each account to about 200 calls a minute.

Fix: Wait a minute and try again.

### Avasam is having trouble right now (error 5xx)

Cause: Avasam's servers had an error.

Fix: Try again later. If an order was being placed, check your Avasam orders before trying again.

---

Source: https://docs.awwtomation.com/docs/integrations/avasam/