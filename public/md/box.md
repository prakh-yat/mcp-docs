# Box setup for Awwtomation

You create a User app in the Box Developer Console, add Awwtomation's redirect URI and tick the application scopes Awwtomation uses, then enter the app's Client ID and Client Secret in Awwtomation and sign in to Box to grant access.

- Auth: OAuth authorization
- Setup time: 4 min
- API base URL: https://api.box.com/2.0
- Credentials screen: https://app.box.com/developers/console
- Provider docs: https://developer.box.com/guides/authentication/oauth2/oauth2-setup

## What you need

- A Box account, free or paid. Sign in to the Developer Console with the user you want to connect. Box does not review the app before you use it.
- Multi-factor authentication turned on for that Box account: Box shows an app's Client Secret only then.
- Awwtomation's redirect URI from the connect form: https://app.awwtomation.com/api/providers/box/callback
- In a company that turns off unpublished apps by default: a Box admin to enable the app, using its Client ID.
- Only for the admin tools (users, groups, enterprise settings and retention policies): a Box admin or co-admin account.

## Get your Box credentials

### 1. Open the Developer Console

Go to app.box.com/developers/console and sign in as the Box user you want to connect. Click New App.

Screen: https://app.box.com/developers/console

### 2. Create a User app

Choose User as the app type, so the app signs in as a person with OAuth 2.0, and click Create. Box does not let you switch an app between User and Server later. Give it a name such as `Awwtomation` if Box asks.

Screen: https://app.box.com/developers/console

### 3. Add Awwtomation's redirect URI

On the app's Configuration tab, find OAuth 2.0 Redirect URI. Paste `https://app.awwtomation.com/api/providers/box/callback` and click Add. It must match exactly, or Box refuses the sign-in.

Screen: https://app.box.com/developers/console

### 4. Tick the application scopes and save

Under Application Scopes tick Read all files and folders stored in Box, Write all files and folders stored in Box, Manage Box AI API, Manage signature requests, Manage webhooks and Manage Box Relay. Box admins who want the admin tools also tick Manage users, Manage groups, Manage enterprise properties and Manage retention policies. Click Save Changes.

Box needs the write scope to download a file's contents at all. Awwtomation's read-only switch is what keeps a new connection from changing anything.

Screen: https://app.box.com/developers/console

### 5. Copy the Client ID and Client Secret

On the same tab, under OAuth 2.0 Credentials, copy the Client ID and the Client Secret. If Box will not show the secret, turn on multi-factor authentication for your Box account (Account Settings) and come back.

Screen: https://app.box.com/developers/console

### 6. Enter both in Awwtomation and sign in

Enter the Client ID and Client Secret in Awwtomation, then click Sign in with Box. Sign in as the same Box user and click Grant Access to Box. If your company turns off unpublished apps, Box shows an error here instead: ask a Box admin to enable the app in the Admin Console (Platform, Platform Apps, Add) with its Client ID, then try again.

## Fields Awwtomation asks for

- Client ID (clientId) [required]: Only needed to use your own app. In the Box Developer Console (app.box.com/developers/console) click New App, choose User, and click Create. On the Configuration tab add the redirect URI shown here under OAuth 2.0 Redirect URI, tick Read all files and folders stored in Box, Write all files and folders stored in Box, Manage Box AI API, Manage signature requests, Manage webhooks and Manage Box Relay under Application Scopes, click Save Changes, then copy the Client ID and Client Secret (Box shows the secret only once your account has multi-factor authentication on).
- Client Secret (clientSecret) [required]: On the app's Configuration tab, under OAuth 2.0 Credentials. Box shows it only once your Box account has multi-factor authentication on. Stored encrypted and used only on our server.
- Box admin tools (adminAccess): Also manage your company's users, groups, enterprise settings and retention policies. Sign in as a Box admin or co-admin. With your own app, tick Manage users, Manage groups, Manage enterprise properties and Manage retention policies under Application Scopes instead.

## Callback URL to register

https://app.awwtomation.com/api/providers/box/callback

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Box", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Box, then follow "Connect Box".
- Choose an existing workspace or create one.
- Click "Sign in with Box" and approve at Box. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Box" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- root_readwrite
- ai.readwrite
- sign_requests.readwrite
- manage_webhook
- manage_triggers

## Verify

Awwtomation shows Box as Connected under your name and login, and box_list_folder_items with folder_id "0" lists the top of your Box.

## Troubleshooting

### Box shows redirect_uri_mismatch instead of asking for access

Cause: Awwtomation's callback is not in the app's redirect URIs, or differs by a character.

Fix: On the app's **Configuration** tab, under **OAuth 2.0 Redirect URI**, add `https://app.awwtomation.com/api/providers/box/callback`, click **Add** and **Save Changes**. Then connect again.

### Box will not show the Client Secret

Cause: Box shows it only once the account has multi-factor authentication on.

Fix: Turn on multi-factor authentication in your Box account settings, then open the app's **Configuration** tab again.

### "Box did not accept the Client ID and Client Secret"

Cause: One was mistyped, or they come from different apps.

Fix: Copy both again from **OAuth 2.0 Credentials** on the app's **Configuration** tab and enter them in Awwtomation.

### Box shows an error about the app being disabled, or says your organization does not allow it

Cause: Your company turns off unpublished apps by default, so a Box admin has to enable this one.

Fix: Give a Box admin the app's **Client ID**. In the Admin Console they open **Platform**, then **Platform Apps**, click **Add**, and enter it. Then connect again.

### A tool answers that the app lacks the permission it needs

Cause: That scope is not ticked on your app, or was ticked after you signed in.

Fix: Tick it under **Application Scopes**, click **Save Changes**, then disconnect Box in Awwtomation and connect again so the new sign-in includes it.

### A tool answers 404 for a file you know exists

Cause: Box answers 404 when an id is wrong and also when the signed-in user cannot see the item.

Fix: Check the id with box_search_content or box_find_by_path, and that the item is shared with the user who connected.

### "Box no longer accepts this connection's sign-in"

Cause: A Box sign-in lapses after 60 days without use, and stops if access was removed in Box or the app's secret changed.

Fix: Reconnect Box in Awwtomation and sign in again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/box/