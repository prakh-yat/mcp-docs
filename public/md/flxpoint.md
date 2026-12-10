# Flxpoint setup for Awwtomation

An API token from your Flxpoint account: a Source or Channel token made in the app, or an Account token for the whole account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://app.flxpoint.com
- Provider docs: https://www.apihelpcenter.flxpoint.com/docs/getting-started/authentication

## Approval required before this works

Flxpoint has no free plan: API access comes with a paid Flxpoint subscription. Tokens are made inside your Flxpoint account.

- Typical wait: None if your company already uses Flxpoint. Otherwise it is a conversation with Flxpoint sales.
- Cost: Part of your Flxpoint subscription. Check flxpoint.com/pricing for the current plans.
- Blocked until approved: Every call. Without a Flxpoint account there is nowhere to make an API token.
- Works meanwhile: If your company has Flxpoint, ask an admin to make an Account API token for you.

## What you need

- A paid Flxpoint plan (there is no free plan, and API access comes with the paid plans)
- A Flxpoint user who can configure sources or channels

## Get your Flxpoint credentials

### 1. Pick the token type

Flxpoint has three kinds of API token. An Account token reaches the whole account: orders, sources, channels, products, listings, routing and settings. A Source token reaches one source (a supplier or warehouse): its inventory, fulfillment requests, shipments and invoices. A Channel token reaches one channel (a store or marketplace): its listings, orders, shipments and returns. Use an Account token if you have one.

Screen: https://www.apihelpcenter.flxpoint.com/docs/getting-started/authentication

### 2. Get the API token

In Flxpoint (app.flxpoint.com) open View All Sources and open the source. On Basic Info find API Access, select Grant Access if there is no token yet, and copy the token. For a channel do the same under View All Channels, then Sales Channels (B2C) or Reseller Channels (B2B). Flxpoint does not publish where Account tokens are issued: ask Flxpoint support if you do not have one. Regenerating a token stops the old one at once.

Screen: https://help.flxpoint.com/kb/api-edi-developer/api-authentication

### 3. Paste it into Awwtomation

In Awwtomation, open the Flxpoint connector, paste the token into API token and click Connect. Awwtomation checks the token with Flxpoint straight away and shows which kind it is.

## Fields Awwtomation asks for

- API token (apiKey) [required]: In Flxpoint (app.flxpoint.com) open View All Sources, open the source, and on Basic Info find API Access; select Grant Access if there is no token yet, then copy it. For a channel do the same under View All Channels. An Account token reaches the whole account; ask Flxpoint support if you do not have one. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Flxpoint, then follow "Connect Flxpoint".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Flxpoint" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Flxpoint as Connected with your company name for an Account token, or as a source or channel token ending in the token's last four characters. Ask the AI to list your recent Flxpoint orders or fulfillment requests to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Flxpoint did not accept the token: it was regenerated, copied incompletely, or the account's plan does not include API access.

Fix: Copy the token again from API Access on the source or channel's Basic Info screen, check the Flxpoint plan, and reconnect.

### 403 Forbidden

Cause: Flxpoint accepted the token but refused the checks, usually because the plan does not include API access.

Fix: Make sure the account is on a paid Flxpoint plan, then reconnect with a fresh token.

### Connected, but some tools answer 401 or 403

Cause: Each Flxpoint resource accepts only some token types. A Source token cannot read orders or listings, and a Channel token cannot read inventory or fulfillment requests.

Fix: Connect an Account token to reach everything, or add a second connection with the other token type.

### 429 Too Many Requests

Cause: Flxpoint allows 2 requests a second per token.

Fix: Wait a moment and retry. Awwtomation waits for the time Flxpoint asks.

---

Source: https://docs.awwtomation.com/docs/integrations/flxpoint/