# Brex setup for Awwtomation

You end up pasting one API token that you make in your Brex dashboard. It starts with bxt_, and Brex shows it only once.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.brex.com
- Credentials screen: https://dashboard.brex.com/settings/developer
- Provider docs: https://developer.brex.com/guides/authentication

## What you need

- A Brex account where you are an account admin or card admin: only they can make an API token
- Your company accepting Brex's developer terms, which the Developer page asks for the first time
- Custom fields are in beta: an admin turns them on in Settings, Beta features. Accounting records are in alpha, by invitation from Brex

## Get your Brex credentials

### 1. Open the Developer page

Sign in to Brex as an account admin or card admin and go to Settings, then Developer. If your company has not accepted Brex's developer terms yet, read and accept them here. Then click Create Token.

Screen: https://dashboard.brex.com/settings/developer

### 2. Name it and pick its scopes

Under Token name type `Awwtomation`. Under Scopes, each area has a choice of None, Read only or Write. Pick Write for what the AI should change, Read only for what it should only see, and None for the rest. Leave card numbers at None: Awwtomation never uses them. Scopes cannot be changed later.

Screen: https://dashboard.brex.com/settings/developer

### 3. Allow access

Brex lists what you picked. Check it and click Allow Access.

Screen: https://dashboard.brex.com/settings/developer

### 4. Copy the token

Copy the token that starts with `bxt_`. This is the only time Brex shows it. If you lose it, make a new one.

Screen: https://dashboard.brex.com/settings/developer

### 5. Connect in Awwtomation

Paste the token into Awwtomation's Brex form and click Connect Brex. Awwtomation checks it with Brex and shows your company's name.

Screen: https://developer.brex.com/guides/authentication

## Fields Awwtomation asks for

- Brex API token (token) [required]: In Brex, go to Settings, then Developer, and click Create Token. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Brex", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Brex, then follow "Connect Brex".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Brex" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Brex" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Brex connector as Connected with your company's name, and says it is your live account, because Brex has no sandbox for customers. If your token cannot read the company it shows your email instead and says which scope to add next time.

## Troubleshooting

### Brex did not accept that token

Cause: The token was cut short or copied with something extra, it was revoked, its owner is no longer active, or it went 90 days without a call.

Fix: Make a new token under Settings, Developer, copy all of it, and connect again.

### A tool says it needs one of these Brex scopes

Cause: The token was made without that scope, and a token's scopes cannot change.

Fix: Make a new token with that area set to Read only or Write, then reconnect Brex in Awwtomation with it.

### Cash accounts or vendors answer that they need Brex business accounts, an admin, a bookkeeper or an AP clerk

Cause: Brex business accounts are not on for your company, or the token's owner cannot see them. Brex reports this as a 401, the same as a dead token.

Fix: Ask the account owner to turn on Brex business accounts, or make the token as someone with that access.

### Custom fields or accounting records answer 403 even with the scope

Cause: Custom fields are in beta and accounting records in alpha at Brex.

Fix: For custom fields, an admin goes to Settings, Beta features. For accounting records, email developer-support@brex.com.

### Brex's own tools say the server refused

Cause: Brex's own server needs a beta turned on, and an admin's token.

Fix: A Brex admin goes to Settings, Beta features, and selects Brex in AI assistants.

### A transaction I can see in Brex is not in the answer

Cause: Brex's API only returns settled transactions, and new ones can take a day to appear.

Fix: Check again once it has settled.

### A transfer stays pending approval

Cause: It was sent with approval_type MANUAL, or your Brex policy holds it for a cash admin.

Fix: Approve it in Brex, then check it with brex_get_transfer.

---

Source: https://www.docs.awwtomation.com/docs/integrations/brex/