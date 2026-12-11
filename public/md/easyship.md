# Easyship setup for Awwtomation

An API access token from an Easyship API integration (version 2024-09). Production tokens start with prod_ and sandbox tokens with sand_.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://app.easyship.com/connect
- Provider docs: https://developers.easyship.com/reference/scopes

## What you need

- An Easyship account (app.easyship.com). Every plan includes the API; on the Free plan rate, address validation, tax and duty, HS code and outside tracking calls are billed per call.

## Get your Easyship credentials

### 1. Create an API integration

Sign in to Easyship (app.easyship.com). In the sidebar open Connect, click New Integration, then API Integration at the bottom of the page. Give it a name, choose the API version 2024-09, and click Connect.

Screen: https://developers.easyship.com/reference/scopes

### 2. Choose the scopes

Open the new API integration under Connect. Under the API Access Token, click Edit and tick the scopes your AI should use, for example shipments, rates, labels, trackings, pickups and addresses, each with read and, if it may change things, write. Click Save.

Screen: https://developers.easyship.com/reference/scopes

### 3. Copy the token

Copy the API Access Token. A production token starts with prod_ and buys real labels; a sandbox token starts with sand_ and only makes sample labels, so it is a safe way to try things first.

Screen: https://developers.easyship.com/docs/sandbox

### 4. Paste it into Awwtomation

In Awwtomation, open the Easyship connector, paste the token into API access token and click Connect. Awwtomation checks it with Easyship straight away and shows whether it is a production or sandbox connection.

## Fields Awwtomation asks for

- API access token (apiToken) [required]: In the Easyship dashboard (app.easyship.com) open Connect, click New Integration, then API Integration at the bottom. Name it, pick version 2024-09, tick the scopes you want and click Connect, then copy the API Access Token. A sand_ token connects to the sandbox, where labels are free samples.

## Connect in Awwtomation

- Open Marketplace, pick Easyship, then follow "Connect Easyship".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Easyship" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Easyship as Connected, with the company name and (production) or (sandbox). Ask the AI to list your recent Easyship shipments to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Easyship did not accept the token: it was copied incompletely, regenerated, or the API integration was deleted.

Fix: Open Connect in Easyship, select the API integration, copy the API Access Token again and reconnect.

### 403 Forbidden

Cause: The token works but lacks the scope this call needs, for example public.shipment:write or public.rate:read.

Fix: Open the API integration under Connect, click Edit next to the scopes, tick the missing scope and save. No reconnect is needed.

### 402 Payment Required

Cause: The account balance is too low to buy the label, or the plan limit was reached.

Fix: Add credit or a payment method in Easyship, or upgrade the plan, then try again.

### 429 Too Many Requests

Cause: Easyship allows 60 calls a minute in production and 6 a minute in the sandbox.

Fix: Wait a minute and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/easyship/