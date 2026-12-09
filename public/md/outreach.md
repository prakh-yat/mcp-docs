# Outreach setup for Awwtomation

If Awwtomation shows only a Sign in with Outreach button, click it and approve. If it asks for a Client ID and secret, an Outreach org admin creates an app in the Outreach Developer Portal, adds Awwtomation's redirect URI and the scopes under API access, and enters the app's Development credentials in Awwtomation.

- Auth: OAuth authorization
- Setup time: 5 min
- API base URL: https://api.outreach.io/api/v2
- Credentials screen: https://developers.outreach.io/apps/
- Provider docs: https://developers.outreach.io/api/oauth

## What you need

- An Outreach login. The connection acts as the person who signs in, so their Outreach profile decides what it can do.
- To create the app: an Outreach org admin, signed in at developers.outreach.io/apps. It needs no approval from Outreach.
- Awwtomation's redirect URI from the connect form: https://app.awwtomation.com/api/providers/outreach/callback

## Get your Outreach credentials

### 1. Check whether you need an app at all

Open Outreach in Awwtomation. If you see only Sign in with Outreach, click it, sign in and approve. You are done, so skip the rest of these steps. If the form asks for a Client ID and Client secret, carry on.

### 2. Create an app

As an Outreach org admin, open the Developer Portal at developers.outreach.io/apps and create an app. Enter `Awwtomation` under App name. The App identifier fills in for you and must be longer than 6 characters. Click Create app.

Screen: https://developers.outreach.io/apps/

### 3. Add Awwtomation's redirect URI and the scopes

Open the app's API access tab. Add `https://app.awwtomation.com/api/providers/outreach/callback` as a redirect URI, exactly as written. Tick every scope the page offers, then click Save. Scopes must include everything Awwtomation asks for, or Outreach refuses the sign-in. Changes to Development credentials apply as soon as you save.

Screen: https://developers.outreach.io/apps/

### 4. Copy the Development credentials

On the same page, copy the Development client ID and secret. A secret is shown only once: if you lose it, click Regenerate. They work right away with no approval from Outreach, for up to 10 people in your organization.

Screen: https://developers.outreach.io/apps/

### 5. Enter them in Awwtomation and sign in

Enter the Client ID and Client secret in Awwtomation and click Sign in with Outreach. Sign in if asked and approve. Outreach warns that the app is not production ready: that is normal for Development credentials, and it is your own app. If you did not tick every scope on the app, open More options first and leave ticked only what you ticked there.

### 6. If more than 10 people will connect, publish the app for your organization

Open the app in the Developer Portal and click New release, choose Internal, then publish. Internal apps need no review from Outreach. Then use the app's production credentials in Awwtomation. Skip this if 10 people or fewer will connect.

Screen: https://developers.outreach.io/apps/

## Fields Awwtomation asks for

- Client ID (clientId) [required]: In the Developer Portal create an app, open API access, add the redirect URI and tick the scopes, then save. Use the Development credentials. They need no approval from Outreach.
- Client secret (clientSecret) [required]: On the same page, shown once when generated. Lost it? Click Regenerate there. Stored encrypted and used only on our server.
- Permissions to ask for (scopes): These must match what you ticked on your Outreach app: Outreach refuses the sign-in if this asks for anything the app lacks. The last group is only for scopes your app's page lists.

## Callback URL to register

https://app.awwtomation.com/api/providers/outreach/callback

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Outreach", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Outreach, then follow "Connect Outreach".
- Choose an existing workspace or create one.
- Click "Sign in with Outreach" and approve at Outreach. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Outreach" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- accounts.read
- auditLogs.read
- batches.read
- callDispositions.read
- callPurposes.read
- calls.read
- complianceRequests.read
- events.read
- imports.read
- kaiaRecordings.read
- mailboxes.read
- mailings.read
- opportunities.read
- personas.read
- phoneNumbers.read
- prospects.read
- sequenceStates.read
- sequenceSteps.read
- sequenceTemplates.read
- sequences.read
- snippets.read
- stages.read
- taskDispositions.read
- taskPriorities.read
- taskPurposes.read
- tasks.read
- teams.read
- templates.read
- users.read
- webhooks.read
- accounts.all
- batches.write
- calls.all
- complianceRequests.write
- events.all
- imports.all
- mailboxes.all
- opportunities.all
- opportunityStages.all
- prospects.all
- recipients.all
- roles.all
- sequenceStates.all
- sequenceSteps.all
- sequenceTemplates.all
- sequences.all
- stages.all
- tasks.all
- templates.all
- users.all
- webhooks.all

## Verify

Awwtomation shows Outreach as Connected, and outreach_connection_profile names the person who signed in. outreach_list_prospects returns prospects.

## Troubleshooting

### Outreach says the requested scope is invalid

Cause: Awwtomation asked for a scope your app does not hold, and Outreach then refuses the whole sign-in.

Fix: On the app's API access page tick every scope and save. Or, in Awwtomation under More options, leave ticked only the scopes your app holds, then connect again.

### Outreach shows an error about the redirect URI

Cause: Awwtomation's redirect URI is not on your app, or differs by a character.

Fix: On the app's API access page add `https://app.awwtomation.com/api/providers/outreach/callback` and save, then connect again.

### "Outreach did not accept the app's Client ID and Client secret"

Cause: A value was mistyped, or the secret was regenerated. Secrets are shown only once.

Fix: Click Regenerate on the app's API access page, and enter the new secret in Awwtomation. Check that both values come from the Development credentials.

### A tool answers 403 and names a scope

Cause: The connection was not granted that scope.

Fix: Tick it on the app's API access page and save, then reconnect Outreach with it ticked under More options.

### A tool answers 403 with "You are not authorized to perform that request"

Cause: The connection holds the scope, but the Outreach profile of the person who signed in does not allow this.

Fix: An Outreach admin can change that person's profile, or someone with access can connect instead.

### "Outreach no longer accepts this connection's sign-in"

Cause: Nobody used the connection for 14 days, the person's access was removed, or the app's secret changed.

Fix: Reconnect Outreach and sign in again.

### People must sign in again every week

Cause: Development credentials used by more than 10 people in the organization, or by people in another organization.

Fix: Publish the app as Internal for your organization, which has no review, and use its production credentials.

---

Source: https://www.docs.awwtomation.com/docs/integrations/outreach/