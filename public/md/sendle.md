# Sendle setup for Awwtomation

Your Sendle ID and API key from Settings, API in the Sendle dashboard.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.sendle.com/api
- Credentials screen: https://app.sendle.com/dashboard
- Provider docs: https://developers.sendle.com/reference

## What you need

- A Sendle account in Australia, the US or Canada
- A payment method on the account, so booked orders can be charged

## Get your Sendle credentials

### 1. Open Settings, then API

In the Sendle dashboard, open Settings and choose the API tab. Accept the API licensing and usage terms and click Enable API access to see your Sendle ID and API key.

Screen: https://app.sendle.com/dashboard

### 2. Copy the Sendle ID and API key

Copy both values. Generating a new key retires the old one.

Screen: https://app.sendle.com/dashboard

### 3. Paste both into Awwtomation

In Awwtomation, open the Sendle connector, fill in Sendle ID and API key, then click Connect.

## Fields Awwtomation asks for

- Sendle ID (sendleId) [required]: In the Sendle dashboard open Settings → API, accept the API terms and click Enable API access. Your Sendle ID is shown with the API key.
- API key (apiKey) [required]: On the same API tab, copy the API key. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Sendle, then follow "Connect Sendle".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Sendle" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Sendle as Connected with your Sendle ID. Asking for a quote to a postcode returns Sendle's products and prices.

## Troubleshooting

### 401 Unauthorized

Cause: The Sendle ID and API key do not match, or the key was regenerated.

Fix: Copy both again from Settings, API.

### Order rejected for payment

Cause: The account has no payment method or credit for booking.

Fix: Add a payment method in the Sendle dashboard, then book again.

---

Source: https://docs.awwtomation.com/docs/integrations/sendle/