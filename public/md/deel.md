# Deel setup for Awwtomation

You paste one value into Awwtomation: a token you generate in Deel under Developer, Access Tokens. One token belongs to one Deel organization, and Awwtomation works out by itself whether it is a live or a sandbox token, so there is nothing to choose afterwards.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.letsdeel.com/rest
- Credentials screen: https://app.deel.com/settings/developer/tokens
- Provider docs: https://developer.deel.com/api/authentication

## What you need

- A Deel account where you can open More, then Developer, in the menu
- Nothing to apply for: the token works straight away
- To test first, a Deel sandbox: Developer Center, API Sandbox, Create Sandbox. It has its own tokens

## Get your Deel credentials

### 1. Open Access Tokens

Sign in to Deel, open More, then Developer, and choose the Access Tokens tab. The direct link is `app.deel.com/settings/developer/tokens`.

Screen: https://app.deel.com/settings/developer/tokens

### 2. Choose the kind of token

Choose Generate new token, then Organization token. It reaches your whole organization and suits most people. Choose Personal token only if it should reach what one person can reach, or if your AI will create contracts, which Deel recommends a personal token for.

Screen: https://developer.deel.com/api/authentication

### 3. Pick the scopes

Tick the scopes for what your AI should reach. Each area has a read scope and a write scope, such as `contracts:read` and `contracts:write`. For read-only use, tick only the read ones. Deel also lets you choose what sensitive data the token can see.

Screen: https://developer.deel.com/api/authentication

### 4. Copy the token

Choose Generate, then copy the token. Deel shows it once. If you lose it, delete it and generate another.

Screen: https://app.deel.com/settings/developer/tokens

### 5. Connect in Awwtomation

Paste the token into Awwtomation's Deel form and click Connect. Awwtomation tries it on Deel's live service and then its sandbox, and keeps the connection on the one that accepts it.

Screen: https://developer.deel.com/api/authentication

### 6. Check it is connected

The Deel card in Awwtomation reads Connected, with your organization's name. A sandbox connection says (Deel sandbox) after the name. New connections start read-only, so approving, paying, signing and terminating wait until an owner or admin allows write actions in Awwtomation.

## Fields Awwtomation asks for

- Deel token (apiToken) [required]: In Deel open More, then Developer, then Access Tokens, and choose Generate new token. Pick Organization token, tick the scopes for what your AI should reach, then copy the token: Deel shows it once. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Deel", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Deel, then follow "Connect Deel".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Deel" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Deel" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Deel connector as Connected, labelled with your organization's name, after one read of your organization. If the token cannot read the organization, Awwtomation tries your own profile and then a simple list, and connects with what it can see.

## Troubleshooting

### Deel did not accept this token

Cause: The token was copied only in part, was deleted in Deel, or belongs to a sandbox that was reset.

Fix: Generate a new token under More, Developer, Access Tokens, and copy all of it.

### A tool says a scope is missing

Cause: The token was generated without that scope, and scopes cannot be added afterwards.

Fix: Generate a new token with that scope ticked, then reconnect Deel in Awwtomation.

### Creating a contract is refused

Cause: Deel recommends a Personal token for creating contracts, and an Organization token may be refused.

Fix: Generate a Personal token with contracts:read and contracts:write, then reconnect Deel in Awwtomation.

### A tool says it needs a worker's own token

Cause: It acts for one worker, such as their payouts or their resignation, and an organization token is refused.

Fix: The worker can connect their own Personal token. Otherwise do it in Deel.

### Deel is limiting requests

Cause: Deel allows 5 requests a second per organization, shared by every token and every script using it.

Fix: Wait a moment and try again. If your own scripts call Deel, space them out.

### I expected live data and see test data

Cause: The token came from a Deel sandbox. The connection says (Deel sandbox) after the name.

Fix: Generate a token in your live Deel account, disconnect the sandbox connection and connect again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/deel/