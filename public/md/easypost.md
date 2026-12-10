# EasyPost setup for Awwtomation

An API key from your EasyPost account: a test key (free, pretend labels) or a production key (real postage).

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://app.easypost.com/account/settings?tab=api-keys
- Provider docs: https://docs.easypost.com/docs/authentication

## What you need

- An EasyPost account (app.easypost.com)
- A ship-from address and a wallet or payment method in EasyPost, which it asks for before it shows production keys

## Get your EasyPost credentials

### 1. Open your API keys

Sign in to EasyPost at app.easypost.com. Open Account Settings, then the API Keys tab.

Screen: https://app.easypost.com/account/settings?tab=api-keys

### 2. Pick a test or production key

Copy your Test key to try things for free: labels, pickups and insurance made with it are not real. Copy your Production key to buy real postage, which is charged to your EasyPost account. To make a new key, select Add Additional API Key and choose Test or Production. Test keys start with EZTK and production keys with EZAK.

Screen: https://docs.easypost.com/docs/authentication

### 3. Paste it into Awwtomation

In Awwtomation, open the EasyPost connector, paste the key into API key and click Connect. Awwtomation checks the connection with EasyPost straight away. The account name shows (test mode) or (production) so you can see which key is connected.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In EasyPost (app.easypost.com) open Account Settings, then the API Keys tab. Copy your Test key to try things for free, or your Production key to buy real labels. Select Add Additional API Key to make a new one. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick EasyPost, then follow "Connect EasyPost".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect EasyPost" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows EasyPost as Connected with your account name and (test mode) or (production). Ask the AI for your recent shipments to try it.

## Troubleshooting

### 401 Unauthorized

Cause: EasyPost did not accept the key: it was disabled, deleted or copied incompletely.

Fix: Copy a key again from Account Settings, API Keys in EasyPost and reconnect.

### 402 Payment Required

Cause: The EasyPost account has no payment method or not enough money in its wallet.

Fix: Add a payment method or funds under Billing in EasyPost, then connect again.

### 403 Forbidden

Cause: EasyPost accepted the key but refused access, for example because the key is disabled.

Fix: Check the key is enabled under Account Settings, API Keys, or use another key.

### 429 Too Many Requests

Cause: EasyPost is limiting requests from the account.

Fix: Wait a minute and connect again.

### Account, carrier or billing tools are refused

Cause: A test key is connected. EasyPost serves users, API keys, carrier accounts and billing to production keys only.

Fix: Reconnect with a production key to use those tools.

---

Source: https://docs.awwtomation.com/docs/integrations/easypost/