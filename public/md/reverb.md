# Reverb setup for Awwtomation

A personal access token from your Reverb account (My Profile, API & Integrations).

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://reverb.com/my/api_settings
- Provider docs: https://www.reverb-api.com/docs/authentication

## What you need

- A Reverb account, with a shop for the seller tools (listings, orders, payouts)
- Being signed in to reverb.com in your browser

## Get your Reverb credentials

### 1. Open API & Integrations

Sign in to reverb.com, open the user menu and choose My Profile, then the API & Integrations tab.

Screen: https://reverb.com/my/api_settings

### 2. Generate a token with every scope

Select Generate New Token and give it a name such as Awwtomation. Tick every scope: public, read_feedback, write_feedback, read_listings, write_listings, read_lists, write_lists, read_messages, write_messages, read_offers, write_offers, read_orders, write_orders, read_profile, write_profile, read_reviews, write_reviews and read_payouts. Each tool needs its own scope, so a token without one makes that tool fail. For a read-only connection, tick public and the read_ scopes only. Copy the token. Reverb tokens do not expire; delete the token on the same page to revoke it.

### 3. Paste it into Awwtomation

In Awwtomation, open the Reverb connector and paste the token into Personal access token. Leave Environment (under More options) on Live unless the token comes from sandbox.reverb.com. Click Connect. Awwtomation checks the token straight away by reading your account and shop.

## Fields Awwtomation asks for

- Personal access token (token) [required]: The token from API & Integrations
- Environment (environment): Leave on Live. Choose Sandbox only for a token made on sandbox.reverb.com, Reverb's test site.

## Connect in Awwtomation

- Open Marketplace, pick Reverb, then follow "Connect Reverb".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Reverb" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Reverb as Connected with your shop name, for example Reverb: The Gear Barn. Ask the AI which of your orders are waiting to be shipped to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Reverb did not accept the token: it was copied incompletely, deleted, or made on the sandbox while Environment is set to Live (or the other way round).

Fix: Generate a new token under My Profile, API & Integrations, check the Environment choice and reconnect.

### 403 Forbidden

Cause: The token lacks the scope a tool needs (read_profile for connecting, write_orders for shipping, read_payouts for payouts, and so on), or the feature is not turned on for the shop (Direct Offers, Price Guide).

Fix: Generate a new token with every scope ticked and reconnect. For Direct Offers, ask Reverb to enable them for the shop.

### 406 Not Acceptable

Cause: The item's state does not allow the action, for example deleting a listing that is not a draft.

Fix: End a live listing instead of deleting it, or check the order's status first.

### 429 Too Many Requests

Cause: Reverb allows about 2,000 reads and 600 writes a minute.

Fix: Wait a minute and try again.

### 500 or 503 errors

Cause: Reverb is having trouble on its side.

Fix: Try again later.

---

Source: https://docs.awwtomation.com/docs/integrations/reverb/