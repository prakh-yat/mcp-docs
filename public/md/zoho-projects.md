# Zoho Projects setup for Awwtomation

You paste the Client ID and Client secret of a Server-based Application you register in the Zoho API Console, then sign in with Zoho and pick the Zoho Projects portal to connect. When Awwtomation's own Zoho app is switched on, you just sign in.

- Auth: OAuth authorization
- Setup time: 6 min
- API base URL: https://projects.zoho.com/api/v3
- Credentials screen: https://api-console.zoho.com/
- Provider docs: https://projects.zoho.com/api-docs

## What you need

- A Zoho Projects portal on any plan, the free one included.
- A Zoho Projects user whose profile can see what the AI should work with. An admin reaches everything.
- Knowing which Zoho data center your account lives in: the domain you sign in at, such as zoho.com, zoho.eu, zoho.in or zoho.com.au.
- Awwtomation's callback URL from the connect form: https://app.awwtomation.com/api/providers/zoho-projects/callback

## Get your Zoho Projects credentials

### 1. Open the API Console for your data center

Sign in at api-console.zoho.com as the Zoho user whose Zoho Projects access the AI should have. If your Zoho account lives in another data center, use that data center's console instead, for example api-console.zoho.eu, api-console.zoho.in or api-console.zoho.com.au. Click Get Started on your first visit, or Add Client if you already have clients.

Screen: https://api-console.zoho.com/

### 2. Choose Server-based Applications

Pick Server-based Applications and click Create Now. Awwtomation signs you in through a redirect, so the other client types, Self Client included, cannot complete the connection.

Screen: https://api-console.zoho.com/

### 3. Name the client and add Awwtomation's redirect URI

Enter a Client Name such as `Awwtomation` and any Homepage URL, for example `https://app.awwtomation.com`. Paste `https://app.awwtomation.com/api/providers/zoho-projects/callback` into Authorized Redirect URI, then click Create.

Screen: https://api-console.zoho.com/

### 4. Copy the Client ID and Client Secret

Open the Client Secret tab and copy Client ID (it starts with `1000.`) and Client Secret. You only need the Settings tab if people in other data centers will sign in through this client: there you can turn on Multi-DC and tick their data centers.

Screen: https://api-console.zoho.com/

### 5. Paste both values into Awwtomation, sign in and pick the portal

In Awwtomation, paste the values into Client ID and Client secret. Only if you created the client outside zoho.com, open More options and type that data center into Zoho data center, for example `EU`, `IN` or `AU`. Click Sign in with Zoho and accept the permissions. If you have several Zoho Projects portals, Zoho asks you to choose one on its consent screen: choose the one you want here, because the sign-in only works for that one. Awwtomation then lists the portal: pick it and the workspace it belongs in.

## Fields Awwtomation asks for

- Client ID (clientId) [required]: The "Client ID" on your app's Client Secret tab.
- Client secret (clientSecret) [required]: The "Client Secret" on the same tab. Stored encrypted and used only on the server.
- Zoho data center (dataCenter): Leave empty for zoho.com

## Callback URL to register

https://app.awwtomation.com/api/providers/zoho-projects/callback

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Zoho", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Zoho Projects, then follow "Connect Zoho Projects".
- After sign-in, choose the portals to connect and a workspace for each; each becomes its own connection.
- Click "Sign in with Zoho" and approve at Zoho Projects. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Zoho Projects" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- ZohoFiles.files.READ
- ZohoProjects.bugs.READ
- ZohoProjects.bulk.READ
- ZohoProjects.clients.READ
- ZohoProjects.custom_fields.READ
- ZohoProjects.documents.READ
- ZohoProjects.events.READ
- ZohoProjects.extensions.READ
- ZohoProjects.forums.READ
- ZohoProjects.integrations.READ
- ZohoProjects.leave.READ
- ZohoProjects.milestones.READ
- ZohoProjects.portals.READ
- ZohoProjects.projectgroups.READ
- ZohoProjects.projects.READ
- ZohoProjects.skillset.READ
- ZohoProjects.status.READ
- ZohoProjects.tags.READ
- ZohoProjects.tasklists.READ
- ZohoProjects.tasks.READ
- ZohoProjects.teams.READ
- ZohoProjects.timesheets.READ
- ZohoProjects.users.READ
- ZohoSearch.securesearch.READ
- WorkDrive.files.ALL
- WorkDrive.workspace.ALL
- Workdrive.team.ALL
- ZohoProjects.bugs.CREATE
- ZohoProjects.bugs.DELETE
- ZohoProjects.bugs.UPDATE
- ZohoProjects.clients.CREATE
- ZohoProjects.clients.DELETE
- ZohoProjects.clients.UPDATE
- ZohoProjects.custom_fields.CREATE
- ZohoProjects.custom_fields.DELETE
- ZohoProjects.custom_fields.UPDATE
- ZohoProjects.custom_functions.custom
- ZohoProjects.documents.CREATE
- ZohoProjects.documents.DELETE
- ZohoProjects.documents.UPDATE
- ZohoProjects.events.CREATE
- ZohoProjects.events.DELETE
- ZohoProjects.events.UPDATE
- ZohoProjects.extensions.CREATE
- ZohoProjects.extensions.DELETE
- ZohoProjects.extensions.UPDATE
- ZohoProjects.forums.CREATE
- ZohoProjects.forums.DELETE
- ZohoProjects.forums.UPDATE
- ZohoProjects.leave.CREATE
- ZohoProjects.leave.DELETE
- ZohoProjects.leave.UPDATE
- ZohoProjects.milestones.CREATE
- ZohoProjects.milestones.DELETE
- ZohoProjects.milestones.UPDATE
- ZohoProjects.portals.CREATE
- ZohoProjects.portals.DELETE
- ZohoProjects.portals.UPDATE
- ZohoProjects.projectgroups.CREATE
- ZohoProjects.projectgroups.DELETE
- ZohoProjects.projectgroups.UPDATE
- ZohoProjects.projects.CREATE
- ZohoProjects.projects.DELETE
- ZohoProjects.projects.UPDATE
- ZohoProjects.skillset.CREATE
- ZohoProjects.skillset.DELETE
- ZohoProjects.skillset.UPDATE
- ZohoProjects.status.CREATE
- ZohoProjects.tags.CREATE
- ZohoProjects.tags.DELETE
- ZohoProjects.tags.UPDATE
- ZohoProjects.tasklists.CREATE
- ZohoProjects.tasklists.DELETE
- ZohoProjects.tasklists.UPDATE
- ZohoProjects.tasks.CREATE
- ZohoProjects.tasks.DELETE
- ZohoProjects.tasks.UPDATE
- ZohoProjects.teams.CREATE
- ZohoProjects.teams.DELETE
- ZohoProjects.teams.UPDATE
- ZohoProjects.timesheets.CREATE
- ZohoProjects.timesheets.DELETE
- ZohoProjects.timesheets.UPDATE
- ZohoProjects.users.CREATE
- ZohoProjects.users.DELETE
- ZohoProjects.users.UPDATE

## Verify

Awwtomation shows Zoho Projects as Connected under your portal's name, and asking for your open tasks lists them.

## Troubleshooting

### "Zoho did not accept the Client ID and Client secret for the United States data center"

Cause: The client was created in another data center's console, such as api-console.zoho.eu, while **Zoho data center** was left empty, or one of the values was mistyped.

Fix: Type that data center (EU, IN, AU, JP, CA, SA, UK, AE, SG or CN) into **Zoho data center** under **More options**, or turn on Multi-DC on the client's **Settings** tab. Recopy both values from the **Client Secret** tab.

### "Zoho rejected the redirect URI"

Cause: The client's **Authorized Redirect URI** does not exactly match Awwtomation's callback.

Fix: Open the client in the API Console, correct **Authorized Redirect URI** on the **Client Details** tab to `https://app.awwtomation.com/api/providers/zoho-projects/callback`, save, and connect again.

### "The Zoho sign-in expired before it could be completed"

Cause: Zoho's authorization codes last two minutes, and the consent screen was left open too long.

Fix: Click **Sign in with Zoho** again and accept the consent screen without waiting.

### "This Zoho account has no Zoho Projects portal"

Cause: You signed in with a Zoho account that has no Zoho Projects portal in that data center.

Fix: Sign in with the Zoho account you use for Zoho Projects.

### "This Zoho sign-in no longer reaches the chosen Zoho Projects portal"

Cause: Your user was removed from the portal, or the portal was closed.

Fix: Connect again and pick a portal you still belong to.

### "Zoho Projects refused to list your portals"

Cause: A permission was unticked on Zoho's consent screen, or the account does not use Zoho Projects.

Fix: Connect again and accept every permission on the consent screen.

### A working connection stops with "Zoho no longer accepts this connection's authorization"

Cause: The refresh token was revoked, the password changed, or more than 20 connections were made for the same Zoho user, which makes Zoho retire the oldest.

Fix: Disconnect and reconnect Zoho Projects.

### A tool says this portal has used its API credits for today

Cause: Zoho Projects counts API credits per portal per day, by edition and number of users, and resets them at midnight in its data center's time zone. Reading one record costs 1 credit and a list costs 3 or more, rising the deeper it reaches.

Fix: Wait for the reset, filter lists rather than paging deep, or ask your Zoho Projects super admin to buy more credits. **Setup, Developer Space, APIs** shows what has been used.

### 429 Too Many Requests

Cause: Zoho allows each API 200 calls per 2 minutes.

Fix: Wait for the time Zoho names, and use per_page up to 200 instead of many small pages.

---

Source: https://docs.awwtomation.com/docs/integrations/zoho-projects/