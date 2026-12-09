# Ideogram setup for Awwtomation

A api key from your Ideogram account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://developer.ideogram.ai/v2/ideogram-api/authentication
- Provider docs: https://developer.ideogram.ai/v2/ideogram-api/authentication

## What you need

- A Ideogram account that can create API credentials

## Get your Ideogram credentials

### 1. Get the api key

In the Ideogram app open your avatar, then Settings, API (or go to ideogram.ai/platform). Choose Create key, name it, and copy it right away: it is shown only once. Add credits under Wallet & Billing first, or calls will be refused. Stored encrypted and used only on our servers.

Screen: https://developer.ideogram.ai/v2/ideogram-api/authentication

### 2. Paste it into Awwtomation

In Awwtomation, open the Ideogram connector, fill in the field and click Connect. Awwtomation checks the connection with Ideogram straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Ideogram app open your avatar, then Settings, API (or go to ideogram.ai/platform). Choose Create key, name it, and copy it right away: it is shown only once. Add credits under Wallet & Billing first, or calls will be refused. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Ideogram, then follow "Connect Ideogram".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Ideogram" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Ideogram as Connected with your account name. Ask the AI a question about your Ideogram data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Ideogram did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Ideogram and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Ideogram rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/ideogram/