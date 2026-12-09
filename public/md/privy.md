# Privy setup for Awwtomation

You paste one value into Awwtomation: a Privy API token, made in the Privy dashboard under Settings, API Tokens. If the token can reach subaccounts, you then choose which account the connection is for.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.privy.com/v1
- Credentials screen: https://dashboard.privy.com
- Provider docs: https://help.privy.com/docs/api-reference/api-tokens

## Approval required before this works

No one reviews you, but Privy only offers API access on paid accounts. An account without it gets a 403 with the code api_access_required on every call.

- Typical wait: None once the account has API access. If your account is on a paid plan and still gets the refusal, Privy's support team has to turn it on.
- Cost: See privy.com/pricing for current plans.
- Blocked until approved: Everything. Awwtomation's connect check reads the account and is refused until API access is on.
- Works meanwhile: Read Privy's API reference and decide which permissions the token should have, and which subaccounts it should reach, since reach cannot be changed after a token is made.

## What you need

- A Privy account at privy.com on a paid plan: Privy only offers API access on paid accounts. This is the popups, email and SMS platform for online stores, not the wallet company at privy.io
- If you manage subaccounts and want to reach them from the parent account's token, decide which ones before you create the token: this cannot be changed later
- For product and coupon code tools, a Shopify or BigCommerce store connected to Privy

## Get your Privy credentials

### 1. Open API Tokens in your Privy settings

Sign in to the [Privy dashboard](https://dashboard.privy.com), select Settings in the lower left corner, then API Tokens. In a subaccount, this page makes a token for that subaccount only.

Screen: https://dashboard.privy.com

### 2. Create the token

Click Create Token. Enter a name such as Awwtomation, tick the permissions and pick how long it lasts. Tick every permission for full use, or only those ending in _read to keep the token read-only. No expiration means you will not have to reconnect. If your account has subaccounts, choose Parent only, All subaccounts or Selected subaccounts.

Screen: https://dashboard.privy.com

### 3. Copy the token

Copy the token now. Privy shows it only once and you cannot view it again. It starts with privy_.

Screen: https://dashboard.privy.com

### 4. Paste the token into Awwtomation and choose the account

In Awwtomation, paste the token into API token and connect. Awwtomation checks it and lists your Privy account and any subaccounts the token reaches. Choose the account this connection is for; each one goes into its own Awwtomation workspace. The connection is then locked to it.

## Fields Awwtomation asks for

- API token (apiToken) [required]: In the Privy dashboard: Settings, API Tokens, Create Token. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Privy, then follow "Connect Privy".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- After sign-in, choose the accounts to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Privy" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Privy connection Verified with your account's name. Asking the AI how the store did over the last 30 days returns signups, subscribers and attributed revenue, and the privy_check_access tool lists which read permissions the token holds.

## Troubleshooting

### Privy did not accept this API token

Cause: undefined

Fix: The token has expired or been revoked, or was not copied whole. Tokens cannot be viewed twice, so create a new one under Settings, API Tokens and paste that.

### Privy says API access is not on for this account

Cause: undefined

Fix: API access comes with a paid Privy plan. Upgrade, or if you already pay, email support@privy.com and ask them to turn it on.

### A tool is refused for a missing permission

Cause: undefined

Fix: The token was made without it, and the message names which one. Create a new token with it ticked, then connect Privy again in Awwtomation.

### This token can no longer reach that subaccount

Cause: undefined

Fix: A token's reach is fixed when it is made. Create a new token that includes the subaccount and connect again, or make the token inside the subaccount.

### That looks like a key from the Privy wallet product

Cause: undefined

Fix: privy.io is a different company. Sign in at dashboard.privy.com and create an API token there.

### Contact reads say contacts are not ready

Cause: undefined

Fix: Privy has not given this account's contacts API ids yet. Email support@privy.com to have this turned on.

### Product tools say no store is connected

Cause: undefined

Fix: Products, collections and coupon code checks read a connected Shopify or BigCommerce store. Connect the store to Privy first.

### Privy is limiting requests

Cause: undefined

Fix: All tokens on an account share one limit, by default 60 requests a minute and 10,000 a day. Wait a minute and try again, or ask support@privy.com about higher limits.

---

Source: https://www.docs.awwtomation.com/docs/integrations/privy/