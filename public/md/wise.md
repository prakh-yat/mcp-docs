# Wise setup for Awwtomation

You paste one value into Awwtomation: a Wise API token, made under Your Account, Connect and manage apps, API tokens. Awwtomation works out whether it is live or sandbox, and you then choose which profile the connection uses.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.wise.com
- Credentials screen: https://wise.com/your-account/integrations-and-tools/api-tokens (replace your-account with your Wise account)
- Provider docs: https://docs.wise.com/guides/developer/auth-and-security/personal-api-token

## What you need

- A Wise account you can sign in to. Wise writes its token guide for business accounts, so use one if you have it
- Two-step verification on that account, which Wise asks for when you make the token
- No app or review is needed
- To try it safely first, a free test account at wise-sandbox.com. The two-step code there is always 111111

## Get your Wise credentials

### 1. Open API tokens on Wise

Sign in to [Wise](https://wise.com/your-account/integrations-and-tools/api-tokens) and go to Your Account, Connect and manage apps, API tokens. If you have a business account, switch to it first. To connect a test account instead, do the same at [wise-sandbox.com](https://wise-sandbox.com).

Screen: https://wise.com/your-account/integrations-and-tools/api-tokens (replace your-account with your Wise account)

### 2. Name the token and set its access level

Click Add new token and finish Wise's two-step verification. Name it something like Awwtomation and choose the access level: Full access to create recipients and transfers, or Read only to look at balances, rates and transfers without changing anything.

Screen: https://wise.com/your-account/integrations-and-tools/api-tokens (replace your-account with your Wise account)

### 3. Copy the token

Copy the token straight away. Wise shows it only once, so if you lose it, revoke it and make another.

Screen: https://wise.com/your-account/integrations-and-tools/api-tokens (replace your-account with your Wise account)

### 4. Paste the token into Awwtomation and choose a profile

In Awwtomation, paste the token into API token and connect. Awwtomation checks it, works out whether it is a live or sandbox token, and lists your profiles. Choose the personal or business profile this connection should use. Every call uses that profile, and asking for another is refused.

## Fields Awwtomation asks for

- API token (apiToken) [required]: On wise.com open Your Account, then Connect and manage apps, then API tokens, and click Add new token. Wise asks for two-step verification and shows the token once. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Wise", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Wise, then follow "Connect Wise".
- After sign-in, choose the profiles to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Wise" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Wise" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Wise connection Verified with your profile's name and type, adds sandbox for a test token, and notes whether real money can move. Asking the AI what you hold in each currency returns every balance, and wise_connection_profile always says whether the connection is live or sandbox.

## Troubleshooting

### Wise did not accept this API token

Cause: undefined

Fix: The token was revoked or not copied whole. Wise shows a token once, so make a new one under API tokens and paste that.

### Wise accepted the token but would not list its profiles

Cause: undefined

Fix: Switch to your business account on wise.com, make the token there, and connect again.

### A tool says Wise needs strong customer authentication

Cause: undefined

Fix: Nothing went wrong and nothing was changed. On UK and EEA profiles Wise wants you to approve this yourself: pay the transfer or download the statement on wise.com or in the Wise app.

### A tool says Wise keeps this call to partner sign-ins

Cause: undefined

Fix: Wise reserves that part of its API for partners. Personal tokens cover quotes, recipients, transfers, batch payments, balances and tracking.

### Wise refused a change, with no mention of approval

Cause: undefined

Fix: The token may be read only: check its access level under API tokens, and make a Full access one if needed. Wise also says business accounts with payment approvals on cannot create transfers through the API.

### A record cannot be found

Cause: undefined

Fix: Sandbox and live are separate. An id from one does not exist on the other, so check which one this connection uses with wise_connection_profile.

### A simulate tool is refused

Cause: undefined

Fix: These only run on a sandbox connection. Make a token at wise-sandbox.com and connect it.

---

Source: https://www.docs.awwtomation.com/docs/integrations/wise/