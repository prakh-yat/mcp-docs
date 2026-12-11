# VTEX setup for Awwtomation

Your VTEX account name plus an App Key and its App Token, generated in the VTEX Admin.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://help.vtex.com/en/docs/tutorials/generated-keys
- Provider docs: https://developers.vtex.com/docs/guides/api-authentication-using-application-keys

## What you need

- A VTEX store and an Admin user who can manage API keys and roles (usually the account owner or an admin)
- A role that holds the License Manager resources your AI should use, such as Catalog, Orders, Logistics and Pricing (or the Owner role for everything)

## Get your VTEX credentials

### 1. Find your account name

Your account name is the first part of your VTEX Admin address: mystore in https://mystore.myvtex.com/admin. Pasting the whole admin address also works.

### 2. Generate an App Key

In the VTEX Admin click your profile avatar (the first letter of your email), then Account Settings, API Keys. On the Generated tab click + Generate Key, enter a name in Key identification, select the roles your AI should have, and click Generate. The App Key starts with vtexappkey-.

Screen: https://help.vtex.com/en/docs/tutorials/generated-keys

### 3. Copy the App Token

VTEX shows a single-access link (share.vtex.com/credentials/...) valid for 24 hours. Click Copy, open the link in your browser, then click Copy again to copy the App Token. It is shown only once, so paste it straight into Awwtomation or save it somewhere safe.

Screen: https://help.vtex.com/en/docs/tutorials/generated-keys

### 4. Paste it into Awwtomation

In Awwtomation, open the VTEX connector, fill in Account name, App Key and App Token and click Connect. Leave Environment (under More options) on vtexcommercestable unless VTEX asked you to use vtexcommercebeta. Awwtomation checks the keys with VTEX straight away. Stored encrypted and used only on our servers.

## Fields Awwtomation asks for

- Account name (accountName) [required]: The name in your VTEX admin address: mystore in https://mystore.myvtex.com/admin. Pasting the admin address works too.
- App Key (appKey) [required]: In the VTEX Admin click your profile avatar, then Account Settings, API Keys. On the Generated tab click Generate Key, name it, pick the roles your AI should have, and click Generate. The App Key starts with vtexappkey-.
- App Token (appToken) [required]: VTEX gives a single-access link (share.vtex.com/credentials/...) when the key is generated. Open it, click Copy and paste the token here: it is shown only once. Stored encrypted and used only on our servers.
- Environment (environment): Leave on vtexcommercestable. Pick vtexcommercebeta only if VTEX asked you to test against the beta environment.

## Connect in Awwtomation

- Open Marketplace, pick VTEX, then follow "Connect VTEX".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect VTEX" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows VTEX as Connected with your store name and account name. Ask the AI to list your latest orders to try it.

## Troubleshooting

### 401 Unauthorized

Cause: VTEX did not accept the App Key and App Token: the key was deleted or deactivated, its token was renewed, or one of the values was copied incompletely.

Fix: In Account Settings, API Keys check the key is Active, or generate a new key (or renew its token) and reconnect with both values.

### 403 Forbidden

Cause: The key works but none of its roles holds the License Manager resource the request needs.

Fix: In Account Settings, Roles add the resource (for example Brands under Catalog, or View order under OMS) to a role, give that role to the key under Account Settings, API Keys, Edit, and reconnect.

### 404 Not Found

Cause: No VTEX store answers on that account name and environment, or the module (Intelligent Search, B2B, Reviews, Subscriptions) is not installed on the account.

Fix: Check the account name in your admin address and leave Environment on vtexcommercestable, then reconnect.

### 429 Too Many Requests

Cause: VTEX rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/vtex/