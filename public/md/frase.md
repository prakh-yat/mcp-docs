# Frase setup for Awwtomation

Nothing is typed into Awwtomation. You click Authorize with Frase, sign in to Frase and approve Awwtomation on the screen Frase shows. Awwtomation is already a registered Frase client, so there is no API key, developer app or callback URL to set up. If you prefer a key, one from Settings, API Keys in Frase can be pasted under More options instead.

- Auth: OAuth authorization
- Setup time: 1 min
- API base URL: https://next.frase.io/api/v1
- Credentials screen: https://next.frase.io/settings/api-keys
- Provider docs: https://next.frase.io/api/docs

## What you need

- A Frase account. Frase says API keys and AI connections work on every plan, including its free trial. Start one at signin-next.frase.io/sign-up if you have none
- Pop-up blockers must allow the Frase sign-in window to open
- Only if the AI should write, publish or spend credits: an owner or admin in Awwtomation to allow write actions

## Get your Frase credentials

### 1. Start the connection from Awwtomation

Open the Frase connector in Awwtomation and click Authorize with Frase. There are no fields to fill in: no API key, no developer app and nothing to register.

### 2. Sign in to Frase in the pop-up

The sign-in window opens on next.frase.io. Sign in with the Frase account the AI should work in, with your email, single sign-on or the other options Frase offers.

Screen: https://next.frase.io/sign-in

### 3. Approve Awwtomation

Frase shows a screen that says what you are approving, naming Awwtomation. Approve it, and the window closes by itself.

### 4. Check the connection

The Frase card in Awwtomation reads Connected, with your organization's name and plan. Every Frase endpoint is a tool. `frase_site_overview` is a good first call, and `frase_research_and_brief` and `frase_generate_article` do the long jobs in one call. Writing, publishing and anything that spends credits wait until an owner or admin allows write actions in Awwtomation.

### 5. Optional: use an API key instead

Only if you prefer a key to signing in. In Frase, open Settings, then API Keys, and create a key. Back in Awwtomation, open More options on the Frase connector and paste it into Frase API key (instead of signing in). It starts with sk_live_ or sk_test_. A key can carry fewer permissions than a sign-in, so a call it lacks a permission for names the scope it needs.

Screen: https://next.frase.io/settings/api-keys

## Fields Awwtomation asks for

- How you connect (connectionType): Click Authorize, sign in to Frase and approve. There is nothing to copy or paste.
- Frase API key (instead of signing in) (apiKey): Only if you prefer a key: create one under Settings, API Keys in Frase and paste it here, and the sign-in step is skipped.

## Connect in Awwtomation

- Open Marketplace, pick Frase, then follow "Connect Frase".
- Choose an existing workspace or create one.
- Click "Authorize with Frase" and approve at Frase. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- mcp:full

## Verify

The Frase card in Awwtomation shows Connected with your organization's name. Asking the AI for the connection profile (`frase_connection_profile`) names the organization and plan, and asking for an overview of your site (`frase_site_overview`) returns its health and next actions rather than an authorization error.

## Troubleshooting

### The sign-in window never opens

Cause: A pop-up blocker is stopping the Frase sign-in window.

Fix: Allow pop-ups for Awwtomation in your browser and click Authorize with Frase again.

### "Your Frase sign-in has ended..."

Cause: Frase no longer honours the sign-in, for example because it was revoked.

Fix: Reconnect Frase in Awwtomation: one click on Authorize with Frase and approve. Or connect with an API key.

### "Frase did not accept that API key"

Cause: The key was copied in part, or it was revoked under Settings, API Keys.

Fix: Create a new key under Settings, API Keys, copy all of it (it starts with sk_live_ or sk_test_) and paste it again.

### The AI says a scope is missing

Cause: The API key was made without that permission. Keys have their own scopes, such as read:content and write:content.

Fix: Create a key that has the scope named in the message, or reconnect Frase by signing in.

### The AI says an allowance is used up

Cause: A task uses the same plan credits as in the app, and that pool is empty, or the month's API budget is spent.

Fix: Ask the AI for `frase_get_usage`, which shows what is left and when it refills, or upgrade in Frase. Waiting a few minutes will not help.

### The AI says the rate limit is reached

Cause: Frase limits requests per minute and per hour by plan. The hourly limit can take up to an hour to clear.

Fix: Wait for the time Frase names, then ask again.

### The AI asks which site you mean

Cause: A request needs a site and your organization has several.

Fix: Tell it the site's name or domain. A connection reaches every site in the organization.

### Research or an article seems stuck

Cause: Frase runs these in the background, and they can take longer than one tool call.

Fix: Ask the AI to carry on. The tool says how to pick up the same job, which does not start another one or use another credit.

---

Source: https://www.docs.awwtomation.com/docs/integrations/frase/