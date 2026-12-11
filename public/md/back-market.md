# Back Market setup for Awwtomation

An API token from your Back Market Back Office (Options, Integrations).

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://www.backmarket.fr/bo-seller/onboarding/options/integrations
- Provider docs: https://api.backmarket.dev/

## Approval required before this works

You need an approved Back Market seller account. The API token is made in the Back Office, and Back Market allows one direct API integration per seller account at a time.

- Typical wait: Back Market publishes no turnaround for new seller applications. For an approved seller, there is no wait.
- Cost: No fee for API access. Back Market's commissions apply to sales.
- Blocked until approved: The whole connection, since the token is made inside the Back Office.
- Works meanwhile: Nothing on your own: the API is for approved sellers.

## What you need

- A seller account that Back Market has approved, with access to the Back Office
- No other tool currently relying on a direct API connection to the same seller account, or readiness to reconnect it: Back Market allows one direct API integration per seller account at a time

## Get your Back Market credentials

### 1. Open Integrations in the Back Office

Sign in to the Back Market Back Office and open Options, then Integrations. Europe uses backmarket.fr, the United States backmarket.com, and Japan and Australia backmarket.co.jp.

Screen: https://www.backmarket.fr/bo-seller/onboarding/options/integrations

### 2. Create the API token

Select Add a new integration, choose the direct API connection option (some accounts show it as Other integration) and confirm. Copy the token that appears. Back Market allows one direct API integration per seller account at a time, so creating a new token can stop another tool's token working.

### 3. Paste it into Awwtomation

In Awwtomation, open the Back Market connector, paste the token into API token and leave Marketplace on Automatic (or choose Europe, United States or Asia Pacific). Under advanced settings, Default market picks the country whose prices and currency are used. Click Connect. Awwtomation checks the token straight away by reading one listing, and finds the platform it belongs to.

## Fields Awwtomation asks for

- API token (token) [required]: In the Back Market Back Office open Options, then Integrations, and select Add a new integration. Choose a direct API connection, confirm, and copy the token. Back Market allows one direct API integration at a time, so a new token can end the one another tool uses. Stored encrypted and used only on our servers.
- Marketplace (platform): Leave on Automatic: we find the platform your token belongs to. Europe is backmarket.fr, United States backmarket.com, Asia Pacific backmarket.co.jp.
- Default market (market): The market whose prices, currency and language calls use. Automatic picks France in Europe, the United States, or Japan. Your AI can always name another market of the same platform.

## Connect in Awwtomation

- Open Marketplace, pick Back Market, then follow "Connect Back Market".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Back Market" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Back Market as Connected with your seller number and platform, for example Back Market: seller 12345 (Europe). Ask the AI to list your listings that are out of stock to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Back Market did not accept the token: it was copied incompletely, belongs to another platform than the one chosen, or was replaced when a new direct API integration was created for the account.

Fix: Copy the current token from Options, Integrations, set Marketplace to Automatic and reconnect. If another tool created a newer integration, decide which tool keeps the connection.

### 403 Forbidden

Cause: Either Back Market's firewall (Cloudflare) blocked the request, or the seller account is not approved or active.

Fix: Wait a minute and connect again. If it keeps happening, check the account's status in the Back Office or contact Back Market seller support.

### 429 Too Many Requests

Cause: Back Market blocks a seller for about 10 seconds after some 200 requests in 10 seconds.

Fix: Wait a minute and try again.

### 500 or 503 errors

Cause: Back Market is having trouble on its side.

Fix: Try again later.

---

Source: https://docs.awwtomation.com/docs/integrations/back-market/