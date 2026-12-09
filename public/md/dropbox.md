# Dropbox setup for Awwtomation

You create a scoped app in the Dropbox App Console, tick the permissions Awwtomation uses and add Awwtomation's redirect URI, then enter the app's App key and App secret in Awwtomation and sign in to Dropbox to approve access.

- Auth: OAuth authorization
- Setup time: 4 min
- API base URL: https://api.dropboxapi.com/2
- Credentials screen: https://www.dropbox.com/developers/apps
- Provider docs: https://docs.dropboxapi.com/dropbox-api/docs/get-started/tutorial/app-console

## What you need

- A Dropbox account on any plan, Basic (free) included. Sign in to the App Console with the account you want to connect: a new app works for your own account straight away, with no review by Dropbox.
- Awwtomation's redirect URI from the connect form: https://app.awwtomation.com/api/providers/dropbox/callback
- Only for the team admin tools (members, groups, team folders, devices, legal holds and the activity log): a Dropbox team plan and a team admin account.

## Get your Dropbox credentials

### 1. Open the App Console

Go to dropbox.com/developers/apps and sign in with the Dropbox account you want to connect. Click Create app.

Screen: https://www.dropbox.com/developers/apps

### 2. Create a scoped app with Full Dropbox access

Under Choose an API pick Scoped access. Under Choose the type of access you need pick Full Dropbox so the AI can reach every folder (App folder would limit it to one folder of its own). Name the app, such as `Awwtomation for Acme` (Dropbox does not allow the word Dropbox in app names), and click Create app.

Screen: https://www.dropbox.com/developers/apps/create

### 3. Tick the permissions and submit

Open the Permissions tab. Under Individual Scopes tick account_info.write, files.metadata.write, files.content.write, files.content.read, sharing.write, file_requests.write and contacts.write (ticking a write box ticks its read box too), then click Submit at the bottom. Leave files.permanent_delete unticked unless you want the AI to delete files for good. A team admin who wants the team tools also ticks the Team Scopes before submitting.

Screen: https://www.dropbox.com/developers/apps

### 4. Add Awwtomation's redirect URI

Open the Settings tab. Under OAuth 2, enter `https://app.awwtomation.com/api/providers/dropbox/callback` in Redirect URIs exactly as Awwtomation shows it and click Add.

Screen: https://www.dropbox.com/developers/apps

### 5. Copy the App key and App secret

Still on Settings, copy the App key, then click Show next to App secret and copy it too.

Screen: https://www.dropbox.com/developers/apps

### 6. Enter both in Awwtomation and sign in

Enter the App key in App key and the secret in App secret, then click Sign in with Dropbox. Sign in with the same Dropbox account and click Allow on Dropbox's access page. A team admin who ticked the Team Scopes signs in as the admin and approves access for the team.

## Fields Awwtomation asks for

- App key (clientId) [required]: Only needed to use your own app. In the Dropbox App Console (dropbox.com/developers/apps) click Create app, choose Scoped access and Full Dropbox, name it and create it. On the Permissions tab tick account_info.write, files.metadata.write, files.content.write, files.content.read, sharing.write, file_requests.write and contacts.write (ticking a write box ticks its read box too), then click Submit. On the Settings tab add the redirect URI shown here under OAuth 2, Redirect URIs, and copy the App key and App secret (click Show).
- App secret (clientSecret) [required]: On the app's Settings tab click Show next to App secret and copy it. Stored encrypted and used only on our server.
- Team admin tools (teamAccess): Also manage your team's members, groups, team folders, devices and activity log. Sign in as a team admin; file tools then act as you. With your own app, tick the Team scopes on its Permissions tab instead.

## Callback URL to register

https://app.awwtomation.com/api/providers/dropbox/callback

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Dropbox", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Dropbox, then follow "Connect Dropbox".
- Choose an existing workspace or create one.
- Click "Sign in with Dropbox" and approve at Dropbox. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Dropbox" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- account_info.read
- files.metadata.read
- files.content.read
- sharing.read
- file_requests.read
- account_info.write
- files.metadata.write
- files.content.write
- sharing.write
- file_requests.write
- contacts.write

## Verify

Awwtomation shows Dropbox as Connected under your name and email, and dropbox_list_folder with the path "" lists the top of your Dropbox.

## Troubleshooting

### Dropbox shows an error about the redirect URI instead of asking for access

Cause: Awwtomation's callback is not in the app's Redirect URIs, or differs by a character.

Fix: On the app's **Settings** tab, under **OAuth 2**, add `https://app.awwtomation.com/api/providers/dropbox/callback` to **Redirect URIs** and click **Add**. Then connect again.

### "Dropbox did not accept the App key and App secret"

Cause: The App key or App secret was mistyped, or they come from different apps.

Fix: On the app's **Settings** tab copy the **App key**, click **Show** next to **App secret**, copy it, and enter both in Awwtomation again.

### "Your Dropbox app has no file permissions yet"

Cause: The app's Permissions tab was not submitted, so the sign-in granted only basic account information.

Fix: On the **Permissions** tab tick the scopes from the steps, click **Submit**, then connect again.

### A tool answers missing_scope

Cause: The app does not have the permission that tool needs, or it was added after you connected.

Fix: Tick the permission the message names on the **Permissions** tab, click **Submit**, then reconnect Dropbox in Awwtomation so the new sign-in includes it.

### A team tool says it needs a team admin connection

Cause: The connection is linked to one account, and team tools act on the whole team.

Fix: As a Dropbox team admin, tick the **Team Scopes** on the app's **Permissions** tab, click **Submit**, and reconnect Dropbox.

### Someone else cannot sign in through your app

Cause: A new app links only the account that created it.

Fix: On the **Settings** tab click **Enable additional users**, or have each person create an app of their own.

### Team folders are missing from listings

Cause: In a team with a team space, team folders live above your own folder.

Fix: Ask the AI to look in the team space: the tools take path_root "team_space" and then list from the top of the team's space.

### 429 too_many_requests or too_many_write_operations

Cause: Dropbox limits each account, and many changes to the same folder at once also collide.

Fix: Wait for the time Dropbox gives and try again, and use the batch tools for many files.

### "Dropbox no longer accepts this connection's sign-in"

Cause: Access was removed in Dropbox (Settings, Connected apps), the app's secret changed, or the app was deleted.

Fix: Reconnect Dropbox to sign in again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/dropbox/