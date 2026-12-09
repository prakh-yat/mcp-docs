# Paddle setup for Awwtomation

You paste one value into Awwtomation: a Paddle API key, made under My account, Settings, Authentication. A live key connects your real account and a sandbox key your test account; the key itself says which.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.paddle.com
- Credentials screen: https://vendors.paddle.com/settings/authentication
- Provider docs: https://developer.paddle.com/api-reference/about/authentication

## What you need

- A Paddle Billing account, live or sandbox. Anyone who signed up after 8 August 2023 has Paddle Billing. Paddle Classic is a different product and does not work with this connector
- A dashboard login that can open Authentication under Settings
- No plan, app or review is needed. Paddle has no fee for API access

## Get your Paddle credentials

### 1. Open Authentication in your Paddle settings

Sign in to [Paddle](https://vendors.paddle.com/settings/authentication) and go to My account, Settings, Authentication, then open the API keys tab. To connect your test account instead, do the same at [sandbox-vendors.paddle.com](https://sandbox-vendors.paddle.com/settings/authentication).

Screen: https://vendors.paddle.com/settings/authentication

### 2. Name the key and choose its permissions

Click New API key. Enter a name such as Awwtomation and a description, then select the permissions. Choose what you want the AI to be able to do: every permission for full use, or only those ending in .read for a look-only connection. A tool that needs something else says which permission to add later.

Screen: https://vendors.paddle.com/settings/authentication

### 3. Set the expiry, save and copy the key

Set the expiry date. Keys last 90 days unless you choose otherwise, and a year at most, so pick a later date to reconnect less often. Click Save, then copy the key right away: Paddle shows it only once. A live key starts `pdl_live_apikey_` and a sandbox key `pdl_sdbx_apikey_`.

Screen: https://vendors.paddle.com/settings/authentication

### 4. Paste the key into Awwtomation

In Awwtomation, paste the key into API key and connect. Awwtomation checks it, reads which account and environment it belongs to, and connects. There is nothing else to fill in.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Paddle: My account, Settings, Authentication, API keys, New API key. Name it, choose its permissions and expiry, Save, then copy the key. For sandbox, do the same at sandbox-vendors.paddle.com. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Paddle, then follow "Connect Paddle".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Paddle" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Paddle connection Verified with your account's name, adds (sandbox) for a sandbox key, and records the key's permissions. Asking the AI for net revenue over the last 30 days returns totals in your balance currency, as long as the key has metrics.read.

## Troubleshooting

### Paddle did not accept this API key

Cause: undefined

Fix: The key has expired, was revoked, or was not copied whole. Keys cannot be viewed twice, so make a new one under Authentication and paste that.

### That is a client-side token

Cause: undefined

Fix: Client-side tokens start test_ or live_ and only open checkouts. Open the API keys tab under Authentication and make a key there.

### Paddle Billing is not turned on for this account

Cause: undefined

Fix: This connector works with Paddle Billing. Paddle Classic accounts use a different API and need moving to Paddle Billing first.

### A tool says the key does not have a permission

Cause: undefined

Fix: Open Authentication in Paddle, edit the key and add the permission the message names. You do not need to connect again.

### A checkout link fails because no default payment link is set

Cause: undefined

Fix: Set one under Checkout, Checkout configuration, Default payment link. The address must be on an approved domain, under My account, Settings, Website approval.

### A record cannot be found

Cause: undefined

Fix: Sandbox and live are separate accounts. An id from one does not exist on the other, so check which one this connection uses.

### A connection that worked has stopped

Cause: undefined

Fix: API keys expire, after 90 days unless another date was chosen. Make a new key in Paddle, with a later expiry, and connect again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/paddle/