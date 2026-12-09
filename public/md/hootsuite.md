# Hootsuite setup for Awwtomation

Nothing is typed into Awwtomation. You click Connect Hootsuite, sign in to Hootsuite and approve Awwtomation. Awwtomation is already registered with Hootsuite, so there is no developer app, callback URL or secret to deal with. Only Analytics and Inbox 2.0 need your own Hootsuite app, whose Client ID and secret go under More options.

- Auth: OAuth authorization
- Setup time: 1 min
- API base URL: https://platform.hootsuite.com
- Credentials screen: https://hootsuite.com/dashboard#/app-directory/developers/my-apps
- Provider docs: https://developer.hootsuite.com/docs/api-authentication

## What you need

- A Hootsuite login with at least one social account in it
- Your permissions in Hootsuite decide what the AI can do: publishing needs at least Limited on a social account, and managing members or teams needs Admin or above
- Pop-up blockers must allow the Hootsuite sign-in window to open
- Only if the AI should schedule or change anything: an owner or admin in Awwtomation to allow write actions
- Only for Analytics: Hootsuite's Advanced Analytics add-on and your own app. Only for Inbox 2.0: an Org App that Hootsuite has linked to your organization

## Get your Hootsuite credentials

### 1. Start the connection from Awwtomation

Open the Hootsuite connector in Awwtomation and click Connect Hootsuite. There are no fields to fill in: no key, no secret and no developer app.

### 2. Sign in to Hootsuite in the pop-up

The sign-in window opens on hootsuite.com. Sign in with the Hootsuite login the AI should work as. If you are already signed in, Hootsuite goes straight to the next step.

### 3. Allow Awwtomation

Hootsuite asks whether Awwtomation may access your account. Click Allow. Awwtomation asks only to stay connected, so you do not have to sign in again each time.

### 4. Check the connection in Awwtomation

The Hootsuite card in Awwtomation reads Connected, with your name. The everyday tools load at once, and the whole API is one search away. Scheduling and every other change wait until an owner or admin allows write actions in Awwtomation.

### 5. For Analytics only: make your own Hootsuite app

Skip this unless you have the Advanced Analytics add-on and want metrics. Sign in to Hootsuite, open App directory, then Developer apps. The first visit asks for a developer account, which Hootsuite approves by email. Create a new app. Under Security, on the Rest API tab, tick analytics:read, save, and copy the Client ID and Client secret. Find your app in the App Directory and install it. Your Member ID is on your Developer Profile. In Awwtomation open More options, fill in those three, leave Organization ID empty, and connect.

Screen: https://hootsuite.com/dashboard#/app-directory/developers/my-apps

### 6. For Inbox 2.0 only: use an Org App

Skip this unless you use Hootsuite's Inbox 2.0. Its API answers only an Org App that Hootsuite has linked to your organization. Add a non-paying member with Admin permission to the organization, then ask Hootsuite's developer support to link your app, giving your app id, organization id and that member id. Once it is linked, fill in Client ID, Client secret and Organization ID under More options, leave Member ID empty, and connect. That connection is locked to the one organization.

Screen: https://developer.hootsuite.com/docs/set-up-an-org-app

## Fields Awwtomation asks for

- How you connect (connectionType): Click Connect Hootsuite, sign in and approve. Your Hootsuite password is never shared with us.
- Client ID of your own Hootsuite app (clientId): 
- Client secret (clientSecret): From the same tab. Stored encrypted.
- Member ID (memberId): For an app you installed yourself. It is on your Developer Profile in Hootsuite.
- Organization ID (organizationId): Instead of the Member ID, for an Org App that Hootsuite has linked to your organization. Inbox 2.0 needs this one.

## Connect in Awwtomation

- Open Marketplace, pick Hootsuite, then follow "Connect Hootsuite".
- Choose an existing workspace or create one.
- Click "Connect Hootsuite" and approve at Hootsuite. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- offline

## Verify

The Hootsuite card in Awwtomation shows Connected with your name. Asking the AI for the connection profile (`hootsuite_connection_profile`) names you and your organizations, and asking what is scheduled this month (`hootsuite_list_posts`) returns posts rather than an authorization error.

## Troubleshooting

### The sign-in window never opens

Cause: A pop-up blocker is stopping the Hootsuite sign-in window.

Fix: Allow pop-ups for Awwtomation in your browser and click Connect Hootsuite again.

### "Hootsuite no longer accepts this sign-in"

Cause: Access was removed in Hootsuite, or the login changed.

Fix: Click Connect Hootsuite again and sign in. It takes one click.

### Analytics tools say they need the add-on or your own app

Cause: A sign-in cannot reach the Analytics API, and Hootsuite needs the Advanced Analytics add-on.

Fix: Follow the Analytics step above. Without the add-on, Hootsuite's Analytics API stays closed.

### Inbox tools are refused

Cause: Hootsuite's Inbox API answers only an Org App it has linked to your organization.

Fix: Follow the Inbox step above, and connect with the Organization ID.

### "Hootsuite would not issue a token for this member"

Cause: Your own app is not installed for that member, or the Member ID is wrong.

Fix: Install the app from the App Directory while signed in as that member, and copy the Member ID from the Developer Profile.

### "Hootsuite did not accept this Client ID and Client secret"

Cause: One of them was copied in part, or the secret changed.

Fix: Copy both again from your app's Security section, on the Rest API tab.

### A post is refused as too soon

Cause: Hootsuite wants a scheduled time at least 5 minutes ahead, or 15 minutes for video.

Fix: Ask for a later time, or leave the time out to send at the soonest moment.

### A post to TikTok or YouTube is refused

Cause: Hootsuite's API does not publish to TikTok, YouTube or Bluesky.

Fix: Schedule those in Hootsuite itself.

### An insufficient permissions answer

Cause: The API has the same permissions you have in Hootsuite.

Fix: Ask an admin of the organization to give you the permission, or connect with a login that has it.

---

Source: https://www.docs.awwtomation.com/docs/integrations/hootsuite/