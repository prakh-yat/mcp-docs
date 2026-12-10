# Kaufland setup for Awwtomation

A Client Key and Secret Key from your Kaufland Seller Portal.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://sellerportal.kaufland.de/settings/api
- Provider docs: https://sellerapi.kaufland.com/?page=rest-api

## Approval required before this works

You need to be a seller on Kaufland's marketplace. Only accepted sellers get a Seller Portal login, where the Client Key and Secret Key are made. Once you have a login, making the keys needs no further approval.

- Typical wait: Kaufland publishes no turnaround for new seller registrations. For a seller who already has a login, there is no wait.
- Cost: No fee for API access. Ask Kaufland about the terms for selling on its marketplace.
- Blocked until approved: The whole connection, since the keys are made inside the Seller Portal.
- Works meanwhile: Nothing on your own: the Seller API is for registered sellers.

## What you need

- A Kaufland seller account with access to the Seller Portal (sellerportal.kaufland.de)
- At least one storefront set up, such as Kaufland.de

## Get your Kaufland credentials

### 1. Open the API settings in the Seller Portal

Sign in to the Kaufland Seller Portal (sellerportal.kaufland.de). Open Settings, then Shop settings, then API.

Screen: https://sellerportal.kaufland.de/settings/api

### 2. Generate the keys

Select Generate new API keys. If the portal asks which software interface you use, pick the option for your own or other software. Copy the Client Key (32 characters) and the Secret Key (64 characters). Copy the Secret Key before you leave the page: Kaufland does not show it again. Generating a new pair can stop an older pair working in other tools.

Screen: https://sellerapi.kaufland.com/?page=rest-api

### 3. Paste it into Awwtomation

In Awwtomation, open the Kaufland connector, paste the keys into Client Key and Secret Key and click Connect. Leave Default storefront under More options on Automatic: Awwtomation uses DE when you sell there, else your first storefront. Your AI can always name another storefront in a request.

## Fields Awwtomation asks for

- Client Key (clientKey) [required]: In the Kaufland Seller Portal open Settings, then Shop settings, then API, and select Generate new API keys. If it asks which software you use, pick the option for your own or other software. Copy the Client Key.
- Secret Key (secretKey) [required]: Shown with the Client Key. Copy it before you leave the page: Kaufland does not show it again. Stored encrypted and used only on our servers to sign requests.
- Default storefront (storefront): Leave on Automatic: we use DE when you sell there, else your first storefront. Your AI can always name another storefront in a request.

## Connect in Awwtomation

- Open Marketplace, pick Kaufland, then follow "Connect Kaufland".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Kaufland" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Kaufland as Connected with your default warehouse name and your storefronts, such as Kaufland: Lager Berlin (DE, AT). Ask the AI which order units are waiting to be shipped to try it.

## Troubleshooting

### 401 Unauthorized: Client Key not recognised

Cause: Kaufland has no account for this Client Key: it was copied incompletely or replaced by a newer pair.

Fix: Copy the Client Key again from Settings, Shop settings, API, or generate a new pair and paste both keys.

### 401 Unauthorized: the Secret Key does not belong to the Client Key

Cause: The Secret Key was copied from another pair, copied incompletely, or the pair was regenerated.

Fix: Paste the Secret Key generated together with this Client Key. If it is lost, generate a new pair and paste both.

### Kaufland refused the request time

Cause: The clock on Awwtomation's server is off. This is unlikely and has nothing to do with your keys.

Fix: Try again in a minute. Tell the Awwtomation team if it keeps happening.

### 403 Forbidden: account no longer active

Cause: Kaufland has deactivated the seller account.

Fix: Contact your Kaufland seller manager, then connect again.

### This seller has no storefront of that country

Cause: The Default storefront chosen under More options is not set up for this seller.

Fix: Choose Automatic, or one of the storefronts the message lists.

### 429 Too Many Requests

Cause: Kaufland allows about 111 requests a second per seller, shared with every other tool using the account.

Fix: Wait a minute and retry.

### 500 or 503 from Kaufland

Cause: Kaufland is having trouble on its side.

Fix: Try again later.

---

Source: https://docs.awwtomation.com/docs/integrations/kaufland/