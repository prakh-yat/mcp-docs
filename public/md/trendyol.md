# Trendyol setup for Awwtomation

Your Seller ID, API Key and API Secret from the Trendyol Seller Panel.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://partner.trendyol.com/account/info?tab=integrationInformation
- Provider docs: https://developers.trendyol.com/docs/2-authorization

## Approval required before this works

You need an approved Trendyol seller account. Only the account's master user can see the Seller ID, API Key and API Secret in the Seller Panel.

- Typical wait: Trendyol publishes no turnaround for new seller applications. For an approved seller, there is no wait.
- Cost: No fee for API access. Trendyol's commissions apply to sales.
- Blocked until approved: The whole connection, since the keys are shown only in the Seller Panel.
- Works meanwhile: Nothing on your own: the API is for approved sellers.

## What you need

- An approved Trendyol seller account
- The master user (admin) login of the Seller Panel (partner.trendyol.com): other users cannot see the integration page

## Get your Trendyol credentials

### 1. Open Entegrasyon Bilgileri in the Seller Panel

Sign in to the Trendyol Seller Panel (partner.trendyol.com) with the master user. Open your account menu, then Hesap Bilgilerim (Account information), then the Entegrasyon Bilgileri (Integration information) tab.

Screen: https://partner.trendyol.com/account/info?tab=integrationInformation

### 2. Copy the three values

Copy Satıcı ID (Seller ID), API Key and API Secret. Use the live values shown in the Seller Panel. Trendyol's stage test environment has different values and only answers IP addresses Trendyol has whitelisted, so Awwtomation connects to the live service only.

Screen: https://developers.trendyol.com/docs/2-authorization

### 3. Paste it into Awwtomation

In Awwtomation, open the Trendyol connector, paste the values into Seller ID, API Key and API Secret and click Connect. Awwtomation checks the connection with Trendyol straight away. The connection starts read-only: an owner or admin can allow write actions later.

## Fields Awwtomation asks for

- Seller ID (sellerId) [required]: Sign in to the Trendyol Seller Panel (partner.trendyol.com) as the master user, open your account menu, then Hesap Bilgilerim (Account information), then the Entegrasyon Bilgileri (Integration information) tab. Copy Satıcı ID (Seller ID).
- API Key (apiKey) [required]: On the same Entegrasyon Bilgileri page, copy API Key. Only the master user (admin) of the seller account can see this page.
- API Secret (apiSecret) [required]: On the same page, copy API Secret. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Trendyol, then follow "Connect Trendyol".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Trendyol" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Trendyol as Connected as Trendyol seller followed by your Seller ID. Ask the AI which packages are waiting to be prepared to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Trendyol did not accept the API Key and API Secret: they were renewed, copied incompletely, or are the stage test values.

Fix: Copy the API Key and API Secret again from Hesap Bilgilerim, Entegrasyon Bilgileri and connect again.

### 403 Forbidden

Cause: The Seller ID does not belong to the same account as the API Key, or the account has no access to the service.

Fix: Copy the Seller ID, API Key and API Secret from the same Entegrasyon Bilgileri page and connect again.

### 404 Not Found

Cause: Trendyol found no seller with this Seller ID.

Fix: Copy Satıcı ID again from Entegrasyon Bilgileri. It is only digits.

### 400 Bad Request

Cause: A value was pasted into the wrong field or with extra text.

Fix: Paste each value whole into its own field and connect again.

### I cannot see Entegrasyon Bilgileri

Cause: Only the master user of the seller account can see the integration page.

Fix: Sign in with the master user, or ask the account owner for the three values.

### 429 Too Many Requests

Cause: Trendyol allows 50 requests per 10 seconds to each service, and less on some, such as about one address request an hour.

Fix: Wait a moment and try again. Large jobs run in steps.

---

Source: https://docs.awwtomation.com/docs/integrations/trendyol/