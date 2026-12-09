# Wrike setup for Awwtomation

You paste one value into Awwtomation: a permanent access token, made in Wrike under your profile picture, Apps & Integrations, API.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://www.wrike.com/api/v4
- Credentials screen: https://www.wrike.com/appconsole.htm?#/api
- Provider docs: https://developers.wrike.com/docs/oauth-20-authorization

## What you need

- A Wrike account on any plan, the free one included
- Access to Apps & Integrations in Wrike. The account owner always has it; if you cannot see it, ask the owner to allow API access for you
- Your Wrike password: Wrike asks for it before it shows the token

## Get your Wrike credentials

### 1. Sign in to Wrike

Open [wrike.com](https://www.wrike.com) and sign in as the person whose work the AI should reach. The token acts as you, so the AI sees exactly what you can see. If you belong to several Wrike accounts, switch to the right one first: a token reaches only the account it was made in.

Screen: https://www.wrike.com

### 2. Open Apps & Integrations, then the API tab

Click your profile picture and choose Apps & Integrations, then open the API tab. The link above goes straight there. In the EU data center, sign in first and the same menu takes you to your account's address.

Screen: https://www.wrike.com/appconsole.htm?#/api

### 3. Create an app

Click Create new app, give it any name, such as `Awwtomation`, and save. You can skip the description and the redirect URLs: a permanent token does not use them. If you already have an app you can open that one instead.

Screen: https://www.wrike.com/appconsole.htm?#/api

### 4. Create the permanent access token

In the app, find Permanent access token and click Create token (some accounts show Get token). Enter your Wrike password when asked. Wrike shows the token only once, so copy all of it now.

Screen: https://www.wrike.com/appconsole.htm?#/api

### 5. Paste the token into Awwtomation

In Awwtomation, paste the token into Permanent access token and connect. Awwtomation tries it on Wrike's data centers, remembers the one that answers, stores the token encrypted and locks the connection to that account. New connections start read-only until an owner or admin allows write actions.

## Fields Awwtomation asks for

- Permanent access token (permanentToken) [required]: In Wrike click your profile picture, then Apps & Integrations, then the API tab. Create an app (any name works) or open one, find Permanent access token and click Create token. Copy it right away: Wrike shows it only once. It works on every Wrike plan and acts as you. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Wrike", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Wrike, then follow "Connect Wrike".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Wrike" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Wrike" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Wrike connection Verified under your Wrike account's name and notes your data center if it is outside the main one. Asking the AI what is assigned to you returns your open tasks, overdue first.

## Troubleshooting

### "Wrike did not accept this token."

Cause: The token was copied incompletely or has been revoked, or the person reset their password, which ends every token.

Fix: Open **Apps & Integrations**, **API**, your app, and create a new token under **Permanent access token**. Copy all of it and paste it into Awwtomation.

### "That does not look like a Wrike permanent access token."

Cause: Something other than the token was pasted, such as a link, the app's Client ID or Secret key, or an email address.

Fix: Paste the long value from **Permanent access token**, not the app's Client ID or Secret key.

### You cannot see Apps & Integrations, or cannot create an app

Cause: Your role in Wrike does not include API permissions.

Fix: Ask your account owner to allow it, or to make the app and token. The owner always has this permission.

### A tool answers not_allowed

Cause: Your Wrike plan or licence does not include that feature, for example custom fields, approvals or BI Export.

Fix: Nothing to fix in Awwtomation. Use a plan that includes the feature, or ask the AI to do it another way.

### A tool answers access_forbidden, or an item cannot be found

Cause: The item is not shared with the person who made the token, or the tool needs an account admin.

Fix: Share the item with that person in Wrike, or connect with a token made by an admin.

---

Source: https://www.docs.awwtomation.com/docs/integrations/wrike/