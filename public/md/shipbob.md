# ShipBob setup for Awwtomation

A Personal Access Token from your ShipBob dashboard.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://web.shipbob.com/app/merchant/#/Integrations/token-management
- Provider docs: https://developer.shipbob.com/2026-07/auth

## What you need

- A ShipBob merchant account, signed in as its main (root) user
- Optional: a ShipBob sandbox account at webstage.shipbob.dev for testing

## Get your ShipBob credentials

### 1. Open API Tokens in ShipBob

Sign in to ShipBob (web.shipbob.com) as the account's main user. Open Integrations, then API Tokens. For a test account, sign in at webstage.shipbob.dev instead.

Screen: https://web.shipbob.com/app/merchant/#/Integrations/token-management

### 2. Generate a token

Select Generate New Token, give it a name such as Awwtomation, and copy the token. It does not expire and reaches the whole account, so keep it private.

Screen: https://developer.shipbob.com/2026-07/auth

### 3. Paste it into Awwtomation

In Awwtomation, open the ShipBob connector, paste the token into Personal Access Token and click Connect. Leave Environment on Automatic: Awwtomation tries production, then the sandbox. Channel id under More options can stay empty; Awwtomation picks the channel that can create orders.

## Fields Awwtomation asks for

- Personal Access Token (apiKey) [required]: In ShipBob (web.shipbob.com) open Integrations, then API Tokens, and select Generate New Token. Name it, create it and copy the token. Sign in as the account's main user to make it. Stored encrypted and used only on our servers.
- Environment (environment): Leave on Automatic: we try your token on production, then on the sandbox. Choose Sandbox for a ShipBob test account.
- Channel id (channelId): Leave empty: we use the token's own channel, which can create orders. Enter a channel id only to create orders under one of your store channels instead.

## Connect in Awwtomation

- Open Marketplace, pick ShipBob, then follow "Connect ShipBob".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect ShipBob" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows ShipBob as Connected with your channel name, and adds (sandbox) for a test account. Ask the AI to list your latest ShipBob orders to try it.

## Troubleshooting

### 401 Unauthorized

Cause: ShipBob did not accept the token: it was deleted, copied incompletely, or made in the other environment.

Fix: Generate a new token under Integrations, API Tokens and reconnect. Set Environment to Sandbox for a webstage.shipbob.dev token.

### 403 Forbidden

Cause: The token cannot read the channel list, usually because it was not made by the account's main user.

Fix: Sign in as the main user, generate a new token and reconnect.

### Channel id not accepted

Cause: The channel id entered under More options is not one this token can use.

Fix: Leave Channel id empty, or copy an id from the channel list in ShipBob.

### 429 Too Many Requests

Cause: ShipBob allows about 150 requests a minute per user and app.

Fix: Wait a minute and retry.

### 410 Gone

Cause: ShipBob retired the version the connector uses.

Fix: Nothing is wrong with your token. Tell the Awwtomation team.

---

Source: https://docs.awwtomation.com/docs/integrations/shipbob/