# Dreamship setup for Awwtomation

The API key of your Dreamship account, from Settings, then API, in the Dreamship app.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://app.dreamship.com
- Provider docs: https://docs.dreamship.com/reference/authentication

## What you need

- A Dreamship account (app.dreamship.com). Registering is free.
- For real orders: a payment method or balance on the Dreamship account. Test orders need neither.

## Get your Dreamship credentials

### 1. Log in to Dreamship

Log in to the Dreamship app at app.dreamship.com, or register an account there.

Screen: https://app.dreamship.com

### 2. Open the API settings

Open Settings and choose API. This page holds your API key, and also the webhook settings for Dreamship's order and catalog updates.

Screen: https://app.dreamship.com/app/settings/api/

### 3. Copy the API key

Copy the whole API key shown on the page. It can read and place orders for the whole account, so keep it private.

### 4. Paste it into Awwtomation

In Awwtomation, open the Dreamship connector, paste the key into API key and click Connect. Awwtomation checks the key with Dreamship straight away by reading your shops.

### 5. Try it with a test order

Orders sent with test_order set are never billed or fulfilled, but they show on your Dreamship dashboard. Ask your AI to place a test order first. Real orders are printed, shipped and charged to your account once Dreamship accepts them.

## Fields Awwtomation asks for

- API key (apiKey) [required]: Paste your Dreamship API key

## Connect in Awwtomation

- Open Marketplace, pick Dreamship, then follow "Connect Dreamship".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Dreamship" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Dreamship as Connected with your first shop's name, for example Dreamship: My Store, or the last four characters of the key when there are no shops yet. Ask the AI to list your Dreamship orders or catalog categories to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Dreamship did not accept the key: it was copied incompletely, or it was replaced.

Fix: Open Settings, then API, in the Dreamship app, copy the key again and reconnect.

### 403 Forbidden

Cause: Dreamship accepted the key but refused access, usually because the account is suspended or not yet confirmed.

Fix: Check the account in the Dreamship app, copy the key again and reconnect.

### 429 Too Many Requests

Cause: Dreamship allows 60 calls a minute.

Fix: Wait a minute and connect again.

### 5xx error

Cause: Dreamship is having trouble right now.

Fix: Try again later.

---

Source: https://docs.awwtomation.com/docs/integrations/dreamship/