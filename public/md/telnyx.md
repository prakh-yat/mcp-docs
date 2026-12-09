# Telnyx setup for Awwtomation

An API key from Keys & Credentials in the Telnyx Mission Control Portal.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.telnyx.com/v2
- Credentials screen: https://portal.telnyx.com/#/app/api-keys
- Provider docs: https://developers.telnyx.com/docs/overview

## What you need

- A Telnyx account (verified to Level 1 or 2 for messaging and numbers)

## Get your Telnyx credentials

### 1. Get the api key

In the Telnyx Portal open Account settings → Keys & Credentials → API Keys → Create API Key, and copy it (it is shown once).

Screen: https://developers.telnyx.com/docs/overview

### 2. Paste it into Awwtomation

In Awwtomation, open the Telnyx connector, fill in the field and click Connect. Awwtomation checks the connection with Telnyx straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Telnyx Portal open Account settings → Keys & Credentials → API Keys → Create API Key, and copy it (it is shown once). Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Telnyx, then follow "Connect Telnyx".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Telnyx" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Telnyx as Connected with your account name. Ask the AI a question about your Telnyx data to try it.

## Troubleshooting

### 401 Authentication failed

Cause: The key was deleted or copied incompletely.

Fix: Create a new API key; it is shown once.

### 403 on sending

Cause: The account needs verification or the number has no messaging profile.

Fix: Complete verification and assign the number to a messaging profile.

### 40310 Invalid destination

Cause: The number is not in E.164 format or the destination is blocked.

Fix: Use +country code numbers and check the profile's whitelisted destinations.

### 429 Too Many Requests

Cause: Telnyx rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/telnyx/