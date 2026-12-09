# Snov.io setup for Awwtomation

Nothing is typed into Awwtomation. You click Authorize with Snov.io, sign in to Snov.io and approve Awwtomation. Awwtomation is already a registered Snov.io client, so there is no API key, developer app or callback URL to set up, and any plan works, including the free Trial. For webhooks, warm-up and the full API on a paid plan, an API User ID and API Secret from Account settings, API tab, go under More options instead.

- Auth: OAuth authorization
- Setup time: 1 min
- API base URL: https://api.snov.io
- Credentials screen: https://app.snov.io/login
- Provider docs: https://snov.io/knowledgebase/how-to-use-snov-io-mcp-with-your-ai-assistant/

## What you need

- A Snov.io account. Any plan works for signing in, including the free Trial. Sign up at app.snov.io/register if you have none
- Pop-up blockers must allow the Snov.io sign-in window to open
- Only if you connect with API keys: a paid Snov.io plan, because the Trial leaves out API and webhook access
- Only if the AI should add prospects, change campaigns or contact people: an owner or admin in Awwtomation to allow write actions

## Get your Snov.io credentials

### 1. Start the connection from Awwtomation

Open the Snov.io connector in Awwtomation and click Authorize with Snov.io. There are no fields to fill in: no API key, no developer app and nothing to register.

### 2. Sign in to Snov.io in the pop-up

The sign-in window opens on app.snov.io. Sign in with the Snov.io account the AI should work in. Snov.io suggests staying signed in to your account in another tab if the window asks you again.

### 3. Approve Awwtomation

Snov.io asks you to approve access for Awwtomation. Approve it and the window closes. Awwtomation then reads the list of tools Snov.io offers your account.

### 4. Or use an API User ID and API Secret

Do this instead of signing in if you need webhooks, warm-up or the full API, which come with paid plans. In Snov.io open Account settings, then the API tab, and copy the API User ID and API Secret. In Awwtomation open More options, fill in both, and click Authorize with Snov.io: the sign-in step is skipped. Regenerate keys on that page stops the old pair working, so use it only if you mean to replace them everywhere.

Screen: https://app.snov.io/account/api

### 5. Check the connection in Awwtomation

The Snov.io card in Awwtomation reads Connected. A connection made by signing in has Snov.io's own tools, listed by `snov_list_tools`. A connection made with API keys has every API endpoint, and the balance shows how many credits are left. Anything that changes data or contacts people waits until an owner or admin allows write actions in Awwtomation.

## Fields Awwtomation asks for

- How you connect (connection): Click Authorize, sign in to Snov.io and approve. There is nothing to copy or paste, and it works on any plan, including the free Trial.
- API User ID (instead of signing in) (clientId): Only if you need webhooks, warm-up or the full API, which come with paid plans: copy it from Account settings, API tab, and the sign-in step is skipped.
- API Secret (clientSecret): From the same page. Stored encrypted, used server-side only. Regenerating keys in Snov.io stops the old pair working.

## Connect in Awwtomation

- Open Marketplace, pick Snov.io, then follow "Connect Snov.io".
- Choose an existing workspace or create one.
- Click "Authorize with Snov.io" and approve at Snov.io. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- mcp

## Verify

The Snov.io card in Awwtomation shows Connected. Asking the AI for the connection profile (`snov_connection_profile`) says how the connection was made and which tools it reaches. On a connection made with API keys, asking how many credits are left (`snov_get_balance`) returns the balance rather than an authorization error.

## Troubleshooting

### The sign-in window never opens

Cause: A pop-up blocker is stopping the Snov.io sign-in window.

Fix: Allow pop-ups for Awwtomation in your browser and click Authorize with Snov.io again.

### "Your Snov.io sign-in has ended..."

Cause: The sign-in ended, or the connection was removed in Snov.io.

Fix: Reconnect Snov.io in Awwtomation: one click on Authorize with Snov.io and a sign-in.

### "Snov.io did not accept this API User ID and API Secret"

Cause: The pair was mistyped, was replaced with Regenerate keys, or the account is on the Trial, which leaves out API access.

Fix: Copy both values again from Account settings, API tab. On the Trial, leave both fields empty and sign in instead.

### A tool says this connection reaches other tools

Cause: A connection is either a sign-in or API keys, and the two reach different tools.

Fix: Call `snov_list_tools` on a signed-in connection, or `snov_search_tools` on one made with keys. To have both, add Snov.io twice.

### A search answers not_enough_credits

Cause: The account ran out of credits partway through a search.

Fix: Check the balance in Snov.io and top up. Searches you already ran are not charged again.

### "Snov.io allows 60 requests a minute"

Cause: Snov.io allows 60 API requests a minute.

Fix: Wait a minute and continue. Large batches go faster when the AI groups people: `snov_find_emails` takes up to 50 at once.

### A webhook stopped sending events

Cause: Webhooks come with premium Snov.io plans, up to 50 per account, and Snov.io turns one off after failing for 38 hours.

Fix: Check the plan, and check the webhook's status with `snov_list_webhooks`. `snov_update_webhook_status` turns one back on.

---

Source: https://www.docs.awwtomation.com/docs/integrations/snov-io/