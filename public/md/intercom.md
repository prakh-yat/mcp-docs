# Intercom setup for Awwtomation

You paste the Access Token that Intercom's Developer Hub issues for a private app installed on your workspace, plus the one-word data region (us, eu or au) that workspace is hosted in.

- Auth: API credentials
- Setup time: 4 min
- API base URL: https://api.intercom.io
- Credentials screen: https://app.intercom.com/a/apps/_/developer-hub/app-packages
- Provider docs: https://developers.intercom.com/docs/build-an-integration/learn-more/authentication

## What you need

- An Intercom workspace on any plan. The Developer Hub is free.
- A teammate account that can create apps in that workspace (Owner or Admin).
- Knowing which region hosts your workspace: US, EU or Australia.

## Get your Intercom credentials

### 1. Open the Intercom Developer Hub

Sign in to Intercom and go to app.intercom.com/a/apps/_/developer-hub. Click Your apps in the sidebar.

Screen: https://app.intercom.com/a/apps/_/developer-hub/app-packages

### 2. Create a private app for Awwtomation

Click New app, type `Awwtomation` in the name field, and pick your workspace from the Workspace dropdown. Click Create app.

Screen: https://app.intercom.com/a/apps/_/developer-hub/app-packages

### 3. Copy the Access Token

In the app sidebar open Configure → Authentication. Copy the value shown under Access Token.

Screen: https://app.intercom.com/a/apps/_/developer-hub/app-packages

### 4. Paste the token and region into Awwtomation

Paste the token into Access token, then set Data region to `us`, `eu` or `au` to match your workspace. Leave the region blank for US.

## Fields Awwtomation asks for

- Access token (accessToken) [required]: Intercom Developer Hub → Your apps → (create or open an app) → Authentication → Access token. The token carries the permissions set on that app. Stored encrypted.
- Data region (us, eu, or au) (region): Where your Intercom workspace is hosted: us (default, api.intercom.io), eu (api.eu.intercom.io), or au (api.au.intercom.io). Tokens only work against their own region's host.

## Connect in Awwtomation

- Open Marketplace, pick Intercom, then follow "Connect Intercom".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Intercom" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

The Intercom connection flips to Connected in Awwtomation and its tools appear. Listing recent conversations returns real records from that workspace.

## Troubleshooting

### 401 Unauthorized on every call

Cause: The token belongs to a workspace in a different data region than the one selected, or it was truncated when copied.

Fix: Re-copy the whole Access Token from Configure → Authentication, then set Data region to us, eu or au to match your workspace. Each region has its own host: api.intercom.io, api.eu.intercom.io, api.au.intercom.io.

### 403 Forbidden on some endpoints only

Cause: The app does not hold the permission that endpoint requires.

Fix: Open the app in the Developer Hub, tick the missing read and write permissions, save, then reconnect in Awwtomation.

### No Access Token shown on the Authentication page

Cause: The app was never installed on a workspace.

Fix: Go to Test and publish → Your workspaces and click Install app next to the workspace you want. The token then appears beside it.

### The connection stopped working after someone clicked Regenerate token

Cause: Regenerating issues a new Access Token and invalidates the old one.

Fix: Copy the new token from Configure → Authentication and update the Awwtomation connection.

---

Source: https://www.docs.awwtomation.com/docs/integrations/intercom/