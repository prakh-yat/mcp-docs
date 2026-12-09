# Salesloft setup for Awwtomation

You paste one value into Awwtomation: a Salesloft API key, made under Your Applications, API Keys in your Salesloft account.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.salesloft.com/v2
- Credentials screen: https://accounts.salesloft.com/api_keys/new
- Provider docs: https://developers.salesloft.com/docs/platform/api-basics/api-key-authentication/

## What you need

- A Salesloft account. Salesloft's guides say a user with the Admin role should make the key, so ask an Admin if you do not see API Keys
- Knowing which areas your AI should reach, because you choose the key's scopes when you make it

## Get your Salesloft credentials

### 1. Sign in to your Salesloft account

Open [accounts.salesloft.com](https://accounts.salesloft.com) and sign in with the account the AI should work as. A key can read and do what its scopes allow, so an Admin's key suits a whole team.

Screen: https://accounts.salesloft.com

### 2. Start a new API key

Open Your Applications, then API Keys, then click Create New. The link above opens the new key page directly. Some accounts show the same page under Settings, Integrations, API.

Screen: https://accounts.salesloft.com/api_keys/new

### 3. Name the key and tick its scopes

Enter a name such as Awwtomation, then tick the scopes. For every tool to work, tick the groups Buyers and companies, CRM, Sales activity, Team administration and Workflows. For a key that can never change anything, tick only the scopes ending in :read. Save stays off until at least one scope is ticked. Privileged scopes, such as email_contents:read for email bodies, sit behind Show.

Screen: https://accounts.salesloft.com/api_keys/new

### 4. Copy the key

The next screen shows the key. Copy it now: it starts with ak_ or v2_ak_, followed by a long string of letters and numbers. Treat it like a password.

### 5. Paste the key into Awwtomation

In Awwtomation, paste the key into API key and connect. Awwtomation checks it by asking Salesloft who it belongs to, stores it encrypted and locks the connection to your team. New connections start read-only until an owner or admin allows write actions.

## Fields Awwtomation asks for

- API key (apiKey) [required]: Open the key page, give the key a name, tick the scopes your AI should have, click Save, then copy the key it shows. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Salesloft", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Salesloft, then follow "Connect Salesloft".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Salesloft" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Salesloft" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Salesloft connection Verified under your team's name. Asking the AI what you have to do in Salesloft today returns your overdue and due tasks, cadence steps and meetings.

## Troubleshooting

### "Salesloft did not accept this API key."

Cause: The key was copied incompletely, has extra text around it, or was deleted from the API Keys list.

Fix: Check the key under **Your Applications**, **API Keys**. If you no longer have its value, click **Create New** and paste the new key.

### "That does not look like a Salesloft API key."

Cause: Something other than the key was pasted, such as a link or a password.

Fix: Paste only the key value, which starts with **ak_** or **v2_ak_**. Awwtomation never needs your Salesloft password.

### API Keys is not in your account

Cause: Salesloft's guides say an Admin generates keys, and your role may not show the page.

Fix: Ask a Salesloft Admin to make the key, or to give you access.

### A tool answers that Salesloft refused the request and names a scope

Cause: The key was made without that scope, or your Salesloft role does not allow the action.

Fix: Edit the key under **Your Applications**, **API Keys**, tick the scope and try again. If it is already ticked, ask an Admin about your role.

### Emails come back without a body or subject

Cause: The key lacks the privileged **email_contents:read** scope.

Fix: Edit the key, click **Show** to see the privileged scopes, and tick **email_contents:read**.

### "Your Salesloft team has used its requests for this minute."

Cause: The limit of 600 a minute is shared by everything your team runs on the Salesloft API.

Fix: Wait a minute and try again. If it keeps happening, check which other tools your team has connected to the API.

---

Source: https://www.docs.awwtomation.com/docs/integrations/salesloft/