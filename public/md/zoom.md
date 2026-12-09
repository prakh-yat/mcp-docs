# Zoom setup for Awwtomation

You copy the Account ID, Client ID and Client secret of a Server-to-Server OAuth app that you create and activate in the Zoom App Marketplace. There is no redirect URL, no sign-in screen and nothing to renew.

- Auth: API credentials
- Setup time: 5 min
- API base URL: https://api.zoom.us/v2
- Credentials screen: https://marketplace.zoom.us/
- Provider docs: https://developers.zoom.us/docs/internal-apps/create/

## What you need

- A Zoom account. Reports, cloud recordings, transcripts and AI Companion summaries need a paid Zoom plan, and Phone, Rooms and Contact Center need their own licenses.
- The account owner or an admin, or a role with View and Edit ticked for Server-to-Server OAuth app (Zoom web portal: User Management, Roles, Role Settings, Advanced features).
- Admin rights for the admin scopes, which reach every user's meetings, recordings and chats, plus reports and account settings. Without them only the app owner's own data is reachable.

## Get your Zoom credentials

### 1. Open Created Apps

Sign in at marketplace.zoom.us with the Zoom account you want to connect, then click Developers in the lower left corner to open Created Apps. If the page does not open, ask an admin to give your role the Server-to-Server OAuth app permission.

Screen: https://marketplace.zoom.us/

### 2. Build a Server-to-Server OAuth app

Next to Developer in the upper left corner, click the plus sign in the blue circle and choose Build an app. Select Server-to-Server OAuth app and click Create.

Screen: https://developers.zoom.us/docs/internal-apps/create/

### 3. Copy the three credentials

The new app opens on App Credentials. Copy the Account ID, Client ID and Client secret (click the eye icon to reveal it) into Awwtomation's Zoom form. This Account ID is not the account number on your Zoom profile.

Screen: https://developers.zoom.us/docs/internal-apps/create/

### 4. Fill in the Information page

Open Information. Add a short description and your company name, then fill in the developer contact Name and Email address. Zoom will not activate the app without them.

Screen: https://developers.zoom.us/docs/internal-apps/create/

### 5. Add the scopes

Skip Feature (Awwtomation needs no event subscription). Open Scopes, click Add Scopes, and tick what the AI should reach: Meeting, Webinar, Cloud Recording, User and Team Chat cover the everyday work. Scopes ending in `:admin` reach every user in the account. For a read-only connection add only the scopes whose description starts with View.

Screen: https://developers.zoom.us/docs/integrations/oauth-scopes-overview/

### 6. Activate the app

Open Activation and click Activate your app. If Zoom lists something missing, fix it first. A deactivated app stops every token at once.

Screen: https://developers.zoom.us/docs/internal-apps/create/

### 7. Connect in Awwtomation

Paste the three values into Awwtomation's Zoom form and click Connect. Awwtomation gets an hour-long token from Zoom whenever it needs one, so nothing expires on you, and scopes you add later work on the next call with no reconnect.

Screen: https://developers.zoom.us/docs/internal-apps/s2s-oauth/

## Fields Awwtomation asks for

- Account ID (accountId) [required]: From a Server-to-Server OAuth app in the Zoom App Marketplace: sign in at marketplace.zoom.us, click Developers (lower left), then the plus sign and Build an app, choose Server-to-Server OAuth app and Create. All three values are on its App Credentials page.
- Client ID (clientId) [required]: On the same App Credentials page, under Client ID.
- Client secret (clientSecret) [required]: On the same page (click to reveal). Stored encrypted; Awwtomation uses it only to get hour-long access tokens from Zoom.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Zoom", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Zoom, then follow "Connect Zoom".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Zoom" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Zoom" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Zoom as Connected with the app owner's name and email (or Zoom account and the Account ID when the app has no user scope), and zoom_get_user returns that person.

## Troubleshooting

### "That looks like the account number from your Zoom profile"

Cause: The digits-only account number from your Zoom profile went into the Account ID field.

Fix: Copy the Account ID from the app's **App Credentials** page instead: letters and numbers, about 22 characters.

### "Zoom says this Server-to-Server OAuth app is not active"

Cause: The app was never activated, or someone deactivated it.

Fix: Fill in the developer name and email on **Information**, then open **Activation** and click **Activate your app**.

### "These credentials are not from a Server-to-Server OAuth app"

Cause: The Client ID and secret belong to a General app, which needs a sign-in and cannot connect with an Account ID.

Fix: Build a **Server-to-Server OAuth app** and copy its three values.

### "Zoom did not accept the Account ID for this app" or "Zoom did not accept these app credentials"

Cause: A value was mistyped, came from a different app, or the secret was regenerated after you copied it.

Fix: Copy all three values again from the same app's **App Credentials** page, regenerating the secret if unsure.

### "Zoom refused because the connection's token lacks a permission"

Cause: The app does not hold the scope that call needs. The message names it.

Fix: Add the scope on the app's **Scopes** page and run the request again. The next call gets a fresh token that includes it, with no reconnect.

### "Zoom refused this for the account behind the Server-to-Server OAuth app"

Cause: The Zoom plan lacks the feature (many reports, recordings and webinars need a paid plan or add-on), the feature is switched off in account settings, or the app owner's role lacks the permission.

Fix: Check the plan and the setting in the Zoom web portal (for example cloud recording, audio transcript or AI Companion), or have an admin own the app.

### "Zoom's rate limit for this Zoom account was reached"

Cause: Zoom limits requests per account, shared by every app installed on it, and each host can create or update 100 meetings or webinars a day.

Fix: Per-second limits clear in a moment, so retry after a short pause. Daily limits reset at 00:00 UTC.

---

Source: https://www.docs.awwtomation.com/docs/integrations/zoom/