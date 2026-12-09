# Eventbrite setup for Awwtomation

You paste one value into Awwtomation: the Private token of an API key in your Eventbrite account (Account Settings, Developer Links, API Keys). If your login belongs to several organizations, you then choose which one the connection is for.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://www.eventbriteapi.com/v3
- Credentials screen: https://www.eventbrite.com/platform/api-keys
- Provider docs: https://www.eventbrite.com/platform/docs/authentication

## What you need

- An Eventbrite account you manage events with. API access is free on every Eventbrite plan
- To change events, tickets and orders, a role in the organization that allows it (an admin can do everything)
- Refunds through the API are switched on by Eventbrite for selected organizations only; everything else works for every organizer

## Get your Eventbrite credentials

### 1. Sign in and open Account Settings

Sign in at eventbrite.com with the login you manage your events with. Open the account menu at the top right and choose Account Settings.

Screen: https://www.eventbrite.com/account-settings/

### 2. Open API Keys under Developer Links

In the left sidebar, open Developer Links and click API Keys. If a key is already listed, skip to the step that shows its tokens.

Screen: https://www.eventbrite.com/platform/api-keys

### 3. Create an API key (only if none is listed)

Click Create API Key. Under Contact Information enter your first and last name. Under Application Details enter any Application URL (your website is fine), an Application Name such as Awwtomation and a short Description. Leave OAuth Redirect URI empty. Tick I have read the terms of use and click Create Key. Eventbrite reviews nothing here: the key works at once.

Screen: https://www.eventbrite.com/platform/api-keys

### 4. Show the tokens and copy the Private token

On the key's row click Show API key, client secret and tokens. Four values appear. Copy the Private token: it is the one that acts for your account. The API key, the client secret and the public token are different values and are not accepted.

Screen: https://www.eventbrite.com/platform/api-keys

### 5. Paste the token into Awwtomation and choose the organization

In Awwtomation, paste the token into Private token and connect. Awwtomation checks it and lists the Eventbrite organizations your login belongs to; choose the one this connection is for (each organization goes into its own workspace). The connection is then locked to that organization.

## Fields Awwtomation asks for

- Private token (accessToken) [required]: In Eventbrite: Account Settings, Developer Links, API Keys. If no key is listed, click Create API Key (your name, an application name, URL and description, tick the terms box, Create Key). Then click Show API key, client secret and tokens and copy the Private token. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Eventbrite", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Eventbrite, then follow "Connect Eventbrite".
- After sign-in, choose the organizations to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Eventbrite" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Eventbrite" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Eventbrite connection Verified with your organization's name and records the login's name and email. Asking the AI to list your upcoming events returns them with their status and dates.

## Troubleshooting

### "Eventbrite did not accept this token. Copy the Private token (not the API key, client secret or public token)..."

Cause: The API key, client secret or public token was pasted, the token was copied incompletely, or the key was deleted.

Fix: Open **API Keys**, click **Show API key, client secret and tokens** and copy the **Private token** again, on its own.

### "This Eventbrite login does not belong to any organization yet"

Cause: The login has never created or managed an event, so Eventbrite has not made an organization for it.

Fix: Sign in at eventbrite.com and start creating an event once (Eventbrite creates the organization), then connect again.

### "This Eventbrite login no longer belongs to the organization"

Cause: You were removed from the organization the connection was made for, or it was closed.

Fix: Ask an admin of that organization to add you back, or reconnect Eventbrite and choose another organization.

### Creating an event fails with NO_PACKAGE_SELECTED

Cause: The organization has not chosen an Eventbrite package yet.

Fix: Choose one in Eventbrite when you create your first event, or ask the AI to read the current one with get_organization_package.

### Publishing fails

Cause: Eventbrite publishes an event only with a name, a description, an organizer, at least one ticket type and, for paid tickets, payout settings.

Fix: The error names what is missing. Add it (payout settings are under Manage Event, Payments in Eventbrite), then publish again.

### Tools fail with 429

Cause: Eventbrite allows 2,000 calls an hour and 48,000 a day per token, and 200 an hour for creating, copying and publishing events.

Fix: Wait and retry. Ask for fewer, larger pages and use the overview tools instead of one call per event.

---

Source: https://www.docs.awwtomation.com/docs/integrations/eventbrite/