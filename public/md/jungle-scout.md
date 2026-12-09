# Jungle Scout setup for Awwtomation

An API key name and key created on the Developer page in Jungle Scout (members.junglescout.com/#/developer).

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://developer.junglescout.com/api
- Credentials screen: https://members.junglescout.com/#/developer
- Provider docs: https://developer.junglescout.com/

## What you need

- A Jungle Scout plan that includes API access
- Access to the account's Developer page

## Get your Jungle Scout credentials

### 1. Open the Developer page

Sign in to Jungle Scout and open the Developer page from your account settings. The direct link is `members.junglescout.com/#/developer`.

Screen: https://members.junglescout.com/#/developer

### 2. Generate a key for Awwtomation

Click Generate API key, name it awwtomation, and copy the key straight away: Jungle Scout shows it only once.

Screen: https://members.junglescout.com/#/developer

### 3. Paste both into Awwtomation

In Awwtomation, open the Jungle Scout connector, enter the Key name exactly as you typed it and paste the API key, then click Connect.

## Fields Awwtomation asks for

- Key name (keyName) [required]: In Jungle Scout open Settings → Developer (members.junglescout.com/#/developer), create an API key and note the name you gave it.
- API key (apiKey) [required]: Jungle Scout shows the key only once, when you create it. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Jungle Scout, then follow "Connect Jungle Scout".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Jungle Scout" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Jungle Scout as Connected. Asking for keywords for an ASIN returns search volumes.

## Troubleshooting

### 401 Unauthorized

Cause: The key name does not match the key, or the key was revoked.

Fix: Type the key name exactly as on the Developer page, or generate a new key.

### 403 for a marketplace

Cause: Your key is not enabled for that marketplace.

Fix: Ask for a marketplace your plan covers, or upgrade the plan.

### 429 Too Many Requests

Cause: More than 300 requests a minute, or the monthly quota is used up.

Fix: Requests over the minute limit are retried; quota resets with your billing cycle.

---

Source: https://docs.awwtomation.com/docs/integrations/jungle-scout/