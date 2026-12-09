# Ramp setup for Awwtomation

You end up pasting the Client ID and Client Secret of an app you make in your Ramp account. Awwtomation works out on its own whether the app is on production or the sandbox, and which scopes it holds.

- Auth: API credentials
- Setup time: 5 min
- API base URL: https://api.ramp.com
- Credentials screen: https://app.ramp.com/settings/ramp-developer
- Provider docs: https://docs.ramp.com/developer-api/v1/getting-started

## What you need

- A Ramp account with Admin access: only an admin can open Company, then Developer
- To test without real money: a sandbox account at demo.ramp.com, which you request from Ramp. A production app does not work there, nor a sandbox app on production
- Purchase orders, custom records, audit logs, item receipts and procurement requests need the Ramp Plus plan

## Get your Ramp credentials

### 1. Open the Developer page

Sign in to Ramp as an admin and go to Company, then Developer. For test data, do this at `demo.ramp.com` instead: sandbox and production need separate apps.

Screen: https://app.ramp.com/settings/ramp-developer

### 2. Create an app

Click Create New App, name it `Awwtomation` and accept Ramp's terms. The app's page opens.

Screen: https://app.ramp.com/settings/ramp-developer

### 3. Add the Client Credentials grant

Under Grant types, click Add new grant type and choose Client Credentials. Without it, Ramp will not give the app a token.

Screen: https://app.ramp.com/settings/ramp-developer

### 4. Tick the scopes the AI should reach

Under Scopes, click Configure allowed scopes and tick what you want, then save. For reporting only, tick just the ones ending in `:read`. Add `business:read` so Awwtomation can show your company's name.

Screen: https://app.ramp.com/settings/ramp-developer

### 5. Copy the Client ID and Client Secret

On the same page, copy the Client ID and the Client Secret. Both must come from the same app.

Screen: https://app.ramp.com/settings/ramp-developer

### 6. Connect in Awwtomation

Paste the Client ID and the Client Secret into Awwtomation's Ramp form and click Connect Ramp. Awwtomation checks them with Ramp, finds out whether the app is on production or the sandbox and which scopes it holds, and shows your company's name.

Screen: https://docs.ramp.com/developer-api/v1/getting-started

## Fields Awwtomation asks for

- Client ID (clientId) [required]: In Ramp, go to Company, then Developer, and open your app (or click Create New App). Copy the Client ID.
- Client Secret (clientSecret) [required]: On the same page. Stored encrypted and used only on our servers to get Ramp access tokens.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Ramp", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Ramp, then follow "Connect Ramp".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Ramp" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Ramp" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Ramp connector as Connected with your company's name (marked sandbox for a sandbox app), says whether it is on production or the sandbox, and says how many of the permissions it can use the app holds.

## Troubleshooting

### Ramp did not accept this Client ID and Client Secret

Cause: The two values come from different apps, one was copied with a space or cut short, or the app was deleted.

Fix: Open the app under Company, then Developer, copy both values from that one page again, and paste only the values.

### Ramp knows this app, but it cannot get a token on its own yet

Cause: The app does not have the Client Credentials grant.

Fix: On the app's page, click Add new grant type under Grant types and choose Client Credentials. Then connect again.

### This Ramp app has no scopes Awwtomation can use

Cause: No scope is ticked on the app, or only ones Awwtomation does not use.

Fix: Click Configure allowed scopes on the app, tick what the AI should reach, save, and connect again.

### A tool says it needs a scope this app does not hold

Cause: That scope is not ticked on the app.

Fix: Click Configure allowed scopes, tick the scope the message names and save. Ask again: there is no need to reconnect.

### A tool is refused with no scope named

Cause: The feature is on the Ramp Plus plan, or the person who created the app has lost the role it needs.

Fix: Check your Ramp plan, or ask an admin to recreate the app.

### Nothing with that id was found

Cause: Production and the sandbox are separate: an id from one is not found on the other.

Fix: Check which one the connection is on (the connector card says sandbox for a sandbox app), and connect the other app if needed.

### Too many requests

Cause: Ramp limits requests by address and can hold them back for a full minute after going over.

Fix: Wait a minute and try again. For totals, ask for a spend summary or bills overview, which read many pages for you.

---

Source: https://www.docs.awwtomation.com/docs/integrations/ramp/