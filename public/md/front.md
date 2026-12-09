# Front setup for Awwtomation

You paste one value into Awwtomation: a Front API token, which a company admin makes in Front under Settings, Company, Developers, API Tokens.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api2.frontapp.com
- Credentials screen: https://app.frontapp.com/settings
- Provider docs: https://dev.frontapp.com/docs/create-and-revoke-api-tokens

## What you need

- A Front company admin to make the token (only admins can make API tokens)
- Front on the web (app.frontapp.com)

## Get your Front credentials

### 1. Sign in to Front as a company admin

Open [app.frontapp.com](https://app.frontapp.com) and sign in. You must be an admin to make an API token. If you are not, ask an admin to do these steps and send you the token privately.

Screen: https://app.frontapp.com

### 2. Open Settings, Company, Developers, API Tokens

Open Settings, choose Company from the dropdown, then click Developers and open the API Tokens tab. Click Create API token.

Screen: https://app.frontapp.com/settings

### 3. Name the token and choose what it reaches

Give it a name you will recognise, such as Awwtomation. Under features choose Access resources. Under namespaces choose Global resources and Shared resources with All shared workspaces, which covers most teams. Add Private resources only if the AI should reach teammates' personal inboxes: each teammate then turns on API access in their own settings. Under permissions choose Read, Write, Delete and Send, or only Read if the AI should never change anything. Send is what lets it send messages. Click Create.

Screen: https://app.frontapp.com/settings

### 4. Copy the token straight away

Copy the token as soon as it appears. Front shows it once: if you lose it, make a new one. It is one long line that starts with eyJ. Keep it private. It belongs to the company, so other admins can see that it exists, and any admin can delete it.

Screen: https://app.frontapp.com/settings

### 5. Paste the token into Awwtomation

In Awwtomation, paste the token into API token and connect. Awwtomation asks Front which company it belongs to, stores it encrypted and locks the connection to that company. New connections start read-only until an owner or admin allows write actions.

## Fields Awwtomation asks for

- API token (apiToken) [required]: In Front open Settings, then Company, then Developers, then API Tokens, and click Create API token. Choose Access resources, then the inboxes and data it should reach (Global and All shared workspaces cover most teams), then Read, Write, Delete and Send. Copy the token straight away: Front shows it once. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Front", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Front, then follow "Connect Front".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Front" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Front" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Front connection Verified under your company's name. Asking the AI to list your inboxes and tags returns them with their ids.

## Troubleshooting

### "Front did not accept this API token. A company admin can make one in Front under Settings, Company, Developers, API Tokens. Copy the whole token when it is created and paste it here."

Cause: The token was copied incompletely, has extra text around it, or was deleted in Front.

Fix: Front shows a token only once, so make a new one under **Settings**, **Company**, **Developers**, **API Tokens** and paste it into Awwtomation.

### "That does not look like a Front API token."

Cause: Something other than the token was pasted, such as a link or a password.

Fix: Paste only the token, the long line that starts with **eyJ**. Awwtomation never needs your Front password.

### A tool answers 403 and names a permission such as messages:send

Cause: The token does not have that permission or namespace. A token's permissions are fixed when it is made.

Fix: Make a new token with the permission turned on (**Send** to send messages, **Delete** to delete) and the namespace that holds the data, and paste it in Awwtomation.

### A teammate's private inbox does not show up

Cause: Private resources need the Private namespace on the token, and that teammate must turn on API access in their own Front settings.

Fix: Make a token that includes **Private resources** and ask the teammate to turn on API access.

### A tool answers 429

Cause: Front limits API requests per company by plan, and has tighter limits for analytics, search and repeated changes to one conversation. Other tools your company uses share the limit.

Fix: Wait a minute and try again. The message says which limit was reached.

---

Source: https://www.docs.awwtomation.com/docs/integrations/front/