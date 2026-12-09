# Campaign Monitor setup for Awwtomation

You paste your Campaign Monitor account API key, then pick the client (brand) each Awwtomation workspace works with. One client's own API key also works if you add its Client ID.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.createsend.com/api/v3.3
- Credentials screen: https://YOUR-ACCOUNT.createsend.com/login (replace YOUR-ACCOUNT with your Campaign Monitor account)
- Provider docs: https://help.campaignmonitor.com/s/article/api-keys

## What you need

- A Campaign Monitor user with full access. Campaign Monitor only shows the API keys page to full-access users.
- A verified email address on that login. The API key stays hidden until the address is verified.
- At least one client in the account. Awwtomation pins every connection to one client and stops with an error on an account that has none.
- Only if you use a client's own API key instead of the account key: that client's Client ID, listed on the same API keys page

## Get your Campaign Monitor credentials

### 1. Open Account settings

Sign in to Campaign Monitor. Click your profile picture in the top right corner and choose Account settings.

Screen: https://YOUR-ACCOUNT.createsend.com/login (replace YOUR-ACCOUNT with your Campaign Monitor account)

### 2. Open API keys and reveal the key

Select API keys. Click Show API key, or Generate API key if the account has never had one. The same page lists each client's Client ID.

Screen: https://YOUR-ACCOUNT.createsend.com/login (replace YOUR-ACCOUNT with your Campaign Monitor account)

### 3. Copy the account API key

Copy the revealed key in full. Leave the Client IDs alone unless you are connecting with a single client's own API key.

Screen: https://YOUR-ACCOUNT.createsend.com/login (replace YOUR-ACCOUNT with your Campaign Monitor account)

### 4. Paste the key into Awwtomation and pick the client

In Awwtomation, paste the key into Campaign Monitor API key and leave Client ID (only for a client API key) blank. Click Connect Campaign Monitor, choose the client for each Awwtomation workspace, and confirm. If you pasted one client's own API key instead, fill in that client's ID in Client ID (only for a client API key) before connecting.

## Fields Awwtomation asks for

- Campaign Monitor API key (apiKey) [required]: Your account API key
- Client ID (only for a client API key) (clientId): Leave this blank when you paste the account API key: you'll choose the client next. Fill it in only if you paste one client's own API key; the Client ID is listed on the same API keys page.

## Connect in Awwtomation

- Open Marketplace, pick Campaign Monitor, then follow "Connect Campaign Monitor".
- After sign-in, choose the clients to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Campaign Monitor" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the connection as Verified under the client's company name, and asking the AI to list your lists returns that client's real subscriber lists. The connection profile also shows the client's time zone, which Campaign Monitor uses for campaign send dates.

## Troubleshooting

### 401 `{"Code":100,"Message":"Invalid API Key"}`

Cause: The key was copied incompletely, or it is an old key more than 24 hours after a new one was generated.

Fix: Click Show API key again, copy the current value in full, and reconnect.

### Campaign Monitor didn't accept that API key

Cause: You pasted one client's own API key and left the Client ID blank. A client key cannot list clients, so Awwtomation had nothing to pick from.

Fix: Either paste the account API key, or keep the client key and fill in that client's ID in Client ID (only for a client API key).

### There is no Show API key or Generate API key button

Cause: Your user does not have full access, or the email address on your login is not verified yet.

Fix: Verify your email address, or ask an account administrator with full access to copy the key for you.

### This Campaign Monitor account has no clients yet

Cause: Awwtomation connects one client per workspace and the account has none.

Fix: Create a client in Campaign Monitor, then connect again.

### Client isn't reachable with this API key any more

Cause: The pinned client was deleted, or the key changed so it no longer reaches that client (Campaign Monitor error 102, invalid ClientID).

Fix: Reconnect Campaign Monitor in Awwtomation and choose a client from the fresh list.

### Integrations broke a day after you generated a new key

Cause: After Generate a new API key, the previous key keeps working for 24 hours and then stops.

Fix: Reconnect Awwtomation with the new key within that window, along with every other integration that used the old one.

### 429 `{"Code": 429, "Message": "Rate limit exceeded"}` on transactional tools

Cause: Campaign Monitor rate-limits the transactional endpoints. The X-RateLimit-Reset header says how many seconds remain.

Fix: Wait for the reset and retry, and send transactional email in fewer, larger batches (up to 25 recipients per call).

---

Source: https://www.docs.awwtomation.com/docs/integrations/campaignmonitor/