# Make setup for Awwtomation

An API token from your Make profile, with the scopes your AI may use.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://developers.make.com/api-documentation/authentication/create-authentication-token
- Provider docs: https://developers.make.com/api-documentation/authentication/create-authentication-token

## What you need

- A Make account (any plan) that can sign in to the Make web app
- Access to the organization and teams whose scenarios the AI should see

## Get your Make credentials

### 1. Open the API tab in your Make profile

Sign in to Make. Click your avatar at the bottom left, open Profile, then the API tab, and choose Add token.

Screen: https://developers.make.com/api-documentation/authentication/create-authentication-token

### 2. Choose the scopes and save

Give the token a label, such as Awwtomation. Tick organizations:read, which every token needs, and the other scopes your AI may use: the :read scopes to look at scenarios, runs, connections, webhooks and data stores, the :write scopes to change them, and scenarios:run to run scenarios. For a read-only connection tick only :read scopes. Click Save.

Screen: https://developers.make.com/api-documentation/authentication/api-scopes-overview

### 3. Copy the token

Copy the token straight away: Make shows it only once. Scopes cannot be changed later, so make a new token if you need another scope.

### 4. Paste it into Awwtomation

In Awwtomation, open the Make connector, fill in the field and click Connect. Awwtomation checks the connection with Make straight away.

## Fields Awwtomation asks for

- API token (apiToken) [required]: In Make click your avatar at the bottom left, open Profile, then the API tab, and choose Add token. Give it a label, tick the scopes your AI may use (organizations:read is always needed), and click Save. Copy the token right away: Make shows it only once. Stored encrypted and used only on our servers.
- Zone (zone): Leave on Automatic: Awwtomation tries every Make zone and keeps the one that accepts the token. The zone is the start of the address you open Make at, for example eu2.make.com.

## Connect in Awwtomation

- Open Marketplace, pick Make, then follow "Connect Make".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Make" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Make as Connected with your name, email and zone (for example eu2.make.com). Ask the AI to list your scenarios to try it. Leave **Zone** under More options on Automatic: Awwtomation finds the zone that accepts the token.

## Troubleshooting

### 401 Unauthorized

Cause: Make did not accept the token in any zone: it was deleted, copied incompletely, or the Zone chosen under More options is not the one the token was made in.

Fix: Make a new token in your Make profile, on the API tab, paste it again and leave Zone on Automatic.

### 403 Forbidden

Cause: Make knows the token but it is missing the organizations:read scope, or a tool needs a scope the token does not have.

Fix: Make a new token with organizations:read and the scopes you need, then reconnect.

### 429 Too Many Requests

Cause: The organization reached Make's request limit per minute (60 on Core, 120 on Pro, 240 on Teams, 1000 on Enterprise).

Fix: Wait a minute and connect again.

---

Source: https://docs.awwtomation.com/docs/integrations/make/