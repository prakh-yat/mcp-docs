# Ankorstore setup for Awwtomation

A Client ID and Client Secret from a private app in your Ankorstore brand account, plus the environment (production or sandbox).

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://www.ankorstore.com/account/integrations
- Provider docs: https://ankorstore.github.io/api-docs/

## Approval required before this works

You need an Ankorstore brand account. Ankorstore reviews brands before they can sell on the marketplace. Once approved, you make the API credentials yourself.

- Typical wait: A few days for Ankorstore's brand review. For an approved brand, there is no wait.
- Cost: No fee for API access. Ankorstore's commission applies to orders.
- Blocked until approved: The whole connection, since the API credentials are made inside the brand account.
- Works meanwhile: Apply as a brand, or test with a separate sandbox account.

## What you need

- An Ankorstore brand account (Ankorstore reviews new brands before they can sell)
- Access to Account, Integrations in that brand account

## Get your Ankorstore credentials

### 1. Create a private app

Sign in to your Ankorstore brand account and open Account, then Integrations, and the Private Apps tab. Select Create a new application and give it a name such as Awwtomation. For a test account use the sandbox at www.public.ankorstore-sandbox.com instead: it has its own account and credentials.

Screen: https://www.ankorstore.com/account/integrations

### 2. Copy the Client ID and Client Secret

Ankorstore shows the app's Client ID and Client Secret. Copy both. Awwtomation trades them for short-lived access itself; you never paste a token.

Screen: https://ankorstore.github.io/api-docs/#tag/Ankorstore_Authentication

### 3. Paste it into Awwtomation

In Awwtomation, open the Ankorstore connector, choose the Environment (Production or Sandbox), paste the Client ID and the Client Secret into their fields and click Connect. Awwtomation checks the connection with Ankorstore straight away and shows your brand's name.

## Fields Awwtomation asks for

- Environment (environment): Production is your live brand account. The sandbox is a separate test platform with its own account and credentials.
- Client ID (clientId) [required]: In Ankorstore open Account, then Integrations, and the Private Apps tab. Select Create a new application, give it a name, and copy the Client ID.
- Client Secret (clientSecret) [required]: Shown with the Client ID when the app is created. Stored encrypted and used only on our servers to get short-lived access.

## Connect in Awwtomation

- Open Marketplace, pick Ankorstore, then follow "Connect Ankorstore".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Ankorstore" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Ankorstore as Connected with your brand's name. Ask the AI which new orders are waiting for you to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Ankorstore did not accept the Client ID and Client Secret: the app was deleted, the secret was copied incompletely, or the credentials belong to the other environment.

Fix: Check the app in Account, Integrations, paste both values again, and make sure the Environment matches where the app was created.

### 403 Forbidden or not a brand

Cause: The credentials belong to an account that is not a brand, or the brand is not allowed to use that feature yet.

Fix: Create the app from your brand account. Some features, such as Ankorstore shipping labels, need the brand to be live.

### 429 Too Many Requests

Cause: Ankorstore limits sign-ins to 60 an hour per app and requests to 600 a minute.

Fix: Wait a few minutes and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/ankorstore/