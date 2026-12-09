# Keepa setup for Awwtomation

Your private Keepa API access key from keepa.com, under API. It needs a paid Keepa API subscription.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.keepa.com
- Credentials screen: https://keepa.com/#!api
- Provider docs: https://keepa.com/#!api

## What you need

- A keepa.com account
- An active Keepa API subscription (sold by tokens per minute)

## Get your Keepa credentials

### 1. Open the API page on keepa.com

Sign in at keepa.com and choose API in the top menu.

Screen: https://keepa.com/#!api

### 2. Copy your private API access key

Copy the private API access key. Treat it like a password: anyone with it spends your tokens.

Screen: https://keepa.com/#!api

### 3. Paste it into Awwtomation

In Awwtomation, open the Keepa connector, paste the key into API access key and click Connect.

## Fields Awwtomation asks for

- API access key (apiKey) [required]: Sign in at keepa.com, open API in the top menu and copy your private API access key. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Keepa, then follow "Connect Keepa".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Keepa" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Keepa as Connected. Asking for your token balance returns tokens left and the refill rate.

## Troubleshooting

### 400 or 402 on every call

Cause: The key is wrong or the API subscription has lapsed.

Fix: Check the subscription on keepa.com under API and copy the key again.

### 429 Too Many Requests

Cause: The token balance ran out.

Fix: Wait for tokens to refill, or ask for less data (history=0, fewer ASINs).

---

Source: https://docs.awwtomation.com/docs/integrations/keepa/