# Clockify setup for Awwtomation

You paste one value into Awwtomation: a Clockify API key, made under Profile settings, Preferences, Advanced, Manage API keys. If your login belongs to several workspaces, you then choose which one the connection is for.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.clockify.me/api/v1
- Credentials screen: https://app.clockify.me/manage-api-keys
- Provider docs: https://docs.clockify.me/

## What you need

- A Clockify account on any plan, the free one included. Every user can make an API key
- To manage webhooks, a workspace owner or admin role
- If your workspace has its own subdomain, sign in on that subdomain when you make the key: Clockify gives that workspace its own key

## Get your Clockify credentials

### 1. Open Preferences in your profile settings

Sign in to [Clockify](https://app.clockify.me), click your profile picture at the top right and choose Profile settings, then open Preferences and the Advanced tab. If your workspace has its own subdomain, sign in there first.

Screen: https://app.clockify.me

### 2. Generate a new key

Click Manage API keys, then Generate new at the top right. The link above opens that page directly.

Screen: https://app.clockify.me/manage-api-keys

### 3. Name the key and copy it

Enter a name such as Awwtomation, click Generate, then Copy. Do this now: Clockify shows the key only once, and you cannot view it again after closing the window.

Screen: https://app.clockify.me/manage-api-keys

### 4. Paste the key into Awwtomation and choose the workspace

In Awwtomation, paste the key into API key and connect. Awwtomation checks it, finds your data region and lists the Clockify workspaces your login belongs to; choose the workspace this connection is for (each one goes into its own Awwtomation workspace). The connection is then locked to it.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Clockify: Profile settings, Preferences, Advanced, Manage API keys, Generate new. Give it a name, choose Generate, then Copy. If your workspace has its own subdomain, sign in there first. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Clockify, then follow "Connect Clockify".
- After sign-in, choose the workspaces to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Clockify" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Clockify connection Verified with your workspace's name and records your name, email, the workspace's plan and its data region. Asking the AI how many hours were logged this week returns totals by project.

## Troubleshooting

### Clockify did not accept this API key

Cause: undefined

Fix: The key was deleted, or was not copied whole. Keys cannot be viewed twice, so generate a new one under Manage API keys and paste that.

### Clockify refused this API key for that workspace

Cause: undefined

Fix: The workspace has its own subdomain and needs its own key. Sign in on the subdomain, then generate the key there.

### Clockify is limiting requests

Cause: undefined

Fix: The free plan allows 30 API requests an hour per workspace. Wait for the hour to pass, or move the workspace to a paid plan, which allows 20 a second.

### A report says the date range is too long

Cause: undefined

Fix: On the free plan a report covers at most 31 days. Ask for a shorter range, or for several ranges one after another.

### A time entry is refused for a missing field

Cause: undefined

Fix: Your workspace can require a project, task, tag, description or custom field. Ask the AI to include it, or change the rule in the workspace settings.

### The audit log report fails on a regional workspace

Cause: undefined

Fix: Clockify documents the audit log on one global address only, so it may not reach a workspace in a regional data center. The other reports do.

---

Source: https://www.docs.awwtomation.com/docs/integrations/clockify/