# Agorapulse setup for Awwtomation

Nothing has to be typed into Awwtomation. You click Sign in with Agorapulse, sign in, allow access and choose your workspace. There is no developer app or callback URL to set up. Under More options you can use an API key instead, which needs the Custom plan.

- Auth: OAuth authorization
- Setup time: 1 min
- API base URL: https://api.agorapulse.com
- Credentials screen: https://app.agorapulse.com
- Provider docs: https://support.agorapulse.com/en/articles/12960496-chatgpt-claude-integration-explained

## What you need

- An Agorapulse account. Agorapulse says signing in is open to all its users except those on the Legacy plan
- At least one workspace in Agorapulse, with the social profiles you care about connected to it
- Pop-up blockers must allow the Agorapulse sign-in window to open
- Only if the AI should reply or save drafts: an owner or admin in Awwtomation to allow write actions
- Only for an API key: the Custom plan

## Get your Agorapulse credentials

### 1. Start the connection from Awwtomation

Open the Agorapulse connector in Awwtomation and click Sign in with Agorapulse. There are no fields to fill in: no API key, no developer app and nothing to register.

### 2. Sign in and allow access

If you are not signed in to Agorapulse in this browser, Agorapulse asks you to log in first. Then it shows what Awwtomation is asking for. Review it and click Authorize.

### 3. Choose your workspace

Back in Awwtomation, pick the workspace this connection is for. If you manage several, each one you pick becomes its own connection, and each connection refuses requests for any other workspace.

### 4. Back in Awwtomation

New connections are read-only: your AI can read your inbox, listening and reports, and nothing can be changed. An owner or admin in Awwtomation can allow write actions when you want it to reply or save drafts. A reply goes out for real unless an approval workflow in Agorapulse holds it. Drafts are not published: someone reviews and schedules them in Agorapulse.

### 5. Or make an API key

Optional, instead of signing in, for file uploads, options for each network on a draft, Pinterest boards, competitor reports and metric sets. On the Custom plan, click your avatar at the bottom left of Agorapulse, open Personal settings, then API Keys, and click Create new API keys. Give it a name and click Create.

Screen: https://support.agorapulse.com/en/articles/12417183-how-to-connect-to-agorapulse-s-open-api

### 6. Copy the key into Awwtomation

Click Copy, because the key cannot be seen again once you leave the screen, then click Done. In Awwtomation, open More options on the Agorapulse form, paste it into API key and connect. A key has the access of the person who made it, so use an organization owner or manager's key if you want every profile.

## Fields Awwtomation asks for

- How you connect (connectionType): Click Sign in, sign in to Agorapulse and allow access. Then choose your workspace. There is nothing to copy or paste.
- API key (instead of signing in) (apiKey): Adds file uploads, draft options for each network, competitor reports and metric sets. Needs the Custom plan. In Agorapulse, click your avatar, open Personal settings, then API Keys, and create one. Copy it straight away: it is shown once. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Agorapulse, then follow "Connect Agorapulse".
- After sign-in, choose the Agorapulse workspaces to connect and a workspace for each; each becomes its own connection.
- Click "Sign in with Agorapulse" and approve at Agorapulse. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- read

## Verify

The Agorapulse card in Awwtomation shows Connected with your workspace's name. Asking the AI for the connection profile (`agorapulse_connection_profile`) shows the workspace, the tools available and which of them change data.

## Troubleshooting

### The sign-in window never opens

Cause: A pop-up blocker is stopping the Agorapulse sign-in window.

Fix: Allow pop-ups for Awwtomation in your browser and click Sign in with Agorapulse again.

### Authorizing fails, or Agorapulse signs you in to the wrong account

Cause: Agorapulse's help suggests an old session in the browser, or the wrong account being signed in.

Fix: Check which account you are logged in to, clear the browser's cache and cookies for Agorapulse, and try again.

### Awwtomation says Agorapulse offered no tools

Cause: Agorapulse does not offer this sign-in on the Legacy plan, or the subscription is not active.

Fix: Check your plan and subscription in Agorapulse. If they are fine, try again in a few minutes.

### Awwtomation lists Your Agorapulse account and no workspaces

Cause: Awwtomation could not read your workspace list at that moment. The connection still works, and your AI names the workspace on each call.

Fix: Pick it to carry on, or connect again a little later to choose one workspace.

### Awwtomation says Agorapulse did not accept the API key

Cause: The key was copied in part, or it was deleted.

Fix: Make a new key under Personal settings, API Keys, copy it straight away and connect again.

### Awwtomation says the key is real but Agorapulse refused it

Cause: Agorapulse says API access comes with the Custom plan.

Fix: Connect by signing in, or ask Agorapulse about moving to the Custom plan at support@agorapulse.com.

### Some profiles are missing, or the AI gets Permission Denied

Cause: The connection can do only what its Agorapulse user can do.

Fix: Ask an organization owner or manager to widen your access, or to connect with their own account.

### The AI says a reply is waiting for approval

Cause: An approval workflow in Agorapulse holds that reply, and it has not gone out.

Fix: Ask a manager to approve it in Agorapulse. Do not send it again.

### The AI says it cannot publish or schedule a post

Cause: Agorapulse's tools save drafts only.

Fix: Open the draft in Agorapulse, review it and schedule it there.

### The AI says this connection is bound to another workspace

Cause: Each connection works on one workspace.

Fix: Connect the other workspace too, then ask your AI to use that connection.

### The AI reports a limit on requests

Cause: Agorapulse allows 500 requests every 30 minutes on a key and up to 1,000 every 30 minutes when signed in.

Fix: Wait a few minutes and try again, with a narrower question.

---

Source: https://www.docs.awwtomation.com/docs/integrations/agorapulse/