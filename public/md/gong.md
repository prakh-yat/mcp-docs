# Gong setup for Awwtomation

You paste two values into Awwtomation: an access key and its secret, which a Gong Tech admin makes under Admin center, Settings, Ecosystem, API. A key belongs to the whole company and covers all its workspaces, so there is nothing to choose afterwards.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.gong.io/v2
- Credentials screen: https://app.gong.io/company/api-authentication?currentTab=MY_API_TAB
- Provider docs: https://help.gong.io/docs/receive-access-to-the-api

## What you need

- A Gong account, on any plan
- A Tech admin login: only that role can make API keys
- Nothing to apply for: the key works as soon as it is made
- AI answers and briefs only: enough Gong credits, since those two tools spend them
- Meetings API only: Gong keeps it in limited release, and your Gong contact can turn it on

## Get your Gong credentials

### 1. Open the API page

Sign in to Gong as a Tech admin. In the left sidebar click Admin center, then in the Settings tab click API under Ecosystem. If you do not see it, you are not a Tech admin: ask whoever manages Gong at your company.

Screen: https://app.gong.io/company/api-authentication?currentTab=MY_API_TAB

### 2. Make a key

Click + Get API key and enter `Awwtomation` as the Key name. Leave TTL (days) empty so the key does not expire. Leave Trusted IPs empty unless your company requires it: a key limited to other addresses is refused. Then click Get API key.

Screen: https://help.gong.io/docs/receive-access-to-the-api

### 3. Copy the access key and secret

Gong now shows both values. Copy both before you close this window: the secret cannot be shown again. Then click Done. The key appears in the API keys tab.

Screen: https://help.gong.io/docs/receive-access-to-the-api

### 4. Connect in Awwtomation

Paste the Access key and Access key secret into Awwtomation's Gong form and click Connect. Awwtomation checks them against Gong and shows your workspace. Most companies stop here. If Gong refuses a key you know is right, look on the same API page for your company's base URL, and enter it under More options.

Screen: https://help.gong.io/docs/receive-access-to-the-api

## Fields Awwtomation asks for

- Access key (accessKey) [required]: In Gong: Admin center, Settings, Ecosystem, API, then Get API key. Give it a name and leave the other boxes empty. You need to be a Tech admin.
- Access key secret (accessKeySecret) [required]: Shown beside the access key, only once, so copy it before you close that window. Stored encrypted.
- API base URL (apiBaseUrl): Leave empty for most companies. Use it only if Gong's API page shows your company its own base URL, or the key is refused without it.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Gong", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Gong, then follow "Connect Gong".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Gong" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Gong" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Gong connector as Connected with your workspace's name, or the number of workspaces if you have several.

## Troubleshooting

### Gong did not accept this access key and secret

Cause: A value was copied with something extra or cut short, the key was deleted or reached its TTL, or your company uses its own base URL.

Fix: Gong cannot show a secret again, so make a new key and copy both values. If that still fails, copy your company's base URL from the same API page into More options.

### Gong refused this key (403)

Cause: The key has Trusted IPs, and this connection's address is not on the list.

Fix: Open the key's More actions, then Edit, and clear Trusted IPs, or make a new key without them. Changes can take up to five minutes to apply.

### I do not see API under Ecosystem

Cause: You are not a Tech admin, or your seat does not include it.

Fix: Ask the person who manages Gong at your company to make the key and send you both values, or to connect it themselves.

### A question about an account or deal answers 402

Cause: Your company has run out of Gong credits, which AI answers and briefs spend.

Fix: A Gong admin can check credits in Gong. Finding calls, reading transcripts and pulling stats need no credits and keep working.

### A tool answers 429

Cause: Gong allows 3 calls a second and 10,000 a day across your whole company, including every other integration.

Fix: Wait as the message says and try again. If it lasts all day, the daily limit is used up. Gong can raise it if you ask through help.gong.io.

### A call is missing, or has no transcript

Cause: Private calls are left out of the API, and a recent call may still be processing.

Fix: Check the call in Gong. If it is new, try again later.

### Meeting tools answer 403

Cause: Gong keeps the Meetings API in limited release.

Fix: Ask your Gong contact to turn it on. Nothing else is affected.

---

Source: https://www.docs.awwtomation.com/docs/integrations/gong/