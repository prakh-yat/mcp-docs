# Wistia setup for Awwtomation

You paste one value into Awwtomation: an API token the Wistia account owner creates in Account Settings, on the API tab. It takes a minute, costs nothing and needs no approval from Wistia.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.wistia.com/modern (X-Wistia-Api-Version 2026-09)
- Credentials screen: https://account.wistia.com/account/api
- Provider docs: https://docs.wistia.com/docs/making-api-requests

## What you need

- A Wistia account. The API comes with the account; no add-on is needed
- The Account Owner's login: only the owner sees the API tab and can create tokens. Anyone else asks the owner to make one
- A minute to copy the token when it is created. Wistia shows a token only once

## Get your Wistia credentials

### 1. Open the API tab in Account Settings

Sign in to Wistia as the Account Owner, open Account Settings from the account menu and choose the API tab, or go straight to account.wistia.com/account/api. The page lists the tokens the account already has, with a New token button at the top.

Screen: https://account.wistia.com/account/api

### 2. Create a token for Awwtomation

Click New token, give it a nickname such as Awwtomation, and tick its permissions. Read, update & delete anything lets the AI manage your videos, folders, captions, channels and webinars as well as read stats. For read-only use, tick Read all data instead. Then click Create token.

Screen: https://account.wistia.com/account/api

### 3. Copy the token

Wistia shows the new token once. Copy it now: after you leave or refresh the page it can no longer be copied, and you would need to make another one. Keep it private, because anyone who has it can use your account within its permissions.

Screen: https://account.wistia.com/account/api

### 4. Paste the token into Awwtomation

In Awwtomation open Marketplace, find Wistia, click Connect and paste the token into API token. Awwtomation checks it against your account, names the connection after your Wistia account and stores the token encrypted.

## Fields Awwtomation asks for

- API token (apiToken) [required]: In Wistia open Account Settings, then the API tab (account.wistia.com/account/api), click New token, give it a name, tick the permissions and create it. Copy it right away: Wistia shows a token only once. Only the Account Owner sees the API tab. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Wistia", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Wistia, then follow "Connect Wistia".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Wistia" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Wistia" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation reads your account and the token's own permissions, shows the connection under your Wistia account name, and notes when the token is read-only. Asking the AI to list your five newest videos confirms it works.

## Troubleshooting

### "Wistia did not accept this API token. Copy it again from Account Settings, API (account.wistia.com/account/api). A token is shown only once, so create a new one if you no longer have it."

Cause: Part of the token was missed when copying, or the token was deleted in Wistia.

Fix: Create a new token on the API tab, copy the whole value straight away and paste it into Awwtomation.

### "This token cannot read the Wistia account. Give it the Read all data permission (or Read, update & delete anything) in Account Settings, API, then connect again."

Cause: The token was created with only the Upload media permission.

Fix: Open the ... menu beside the token, choose to edit it, tick Read all data or Read, update & delete anything, save, then connect again.

### There is no API tab in Account Settings

Cause: You are not the Account Owner. Wistia shows that tab to the owner only.

Fix: Ask the Account Owner to create the token and share it with you, or to connect Wistia in Awwtomation themselves.

### A tool answers that the token lacks a permission

Cause: The token is read-only or covers only part of the account (media or stats).

Fix: Edit the token's permissions on the API tab (no new token needed). The answer names the permission the tool needs.

### "Wistia is limiting requests for this account right now"

Cause: More than 600 API requests in a minute across everything that uses the account's tokens.

Fix: Wait a minute and try again. Other apps using the same Wistia account share the limit.

---

Source: https://www.docs.awwtomation.com/docs/integrations/wistia/