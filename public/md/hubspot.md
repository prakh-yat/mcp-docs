# HubSpot setup for Awwtomation

You end up with one HubSpot access token (it looks like pat-na1-…) that you paste into Awwtomation's "Private App access token" field.

- Auth: API credentials
- Setup time: 6 min
- API base URL: https://api.hubapi.com
- Credentials screen: https://app.hubspot.com/l/legacy-apps
- Provider docs: https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/account-service-keys

## What you need

- A HubSpot account on any tier, including Free
- Super Admin permissions, because only Super Admins can see or create private apps and service keys
- A list of the data you want Awwtomation to reach, since you tick the scopes yourself and a missing scope fails at call time
- Somewhere safe to store the token. It is revealed only behind a Show token click and is treated as a password

## Get your HubSpot credentials

### 1. Open Legacy apps in HubSpot

In the main left sidebar click Development, then click Legacy apps.

Screen: https://app.hubspot.com/l/legacy-apps

### 2. Create a private app and name it

Click Create legacy app in the top right and choose Private. On the Basic Info tab, name the app `Awwtomation`.

### 3. Grant the scopes Awwtomation needs

Open the Scopes tab and search for the objects you want to reach. Tick at least `crm.objects.contacts.read` and `crm.objects.contacts.write`, plus a write scope for anything Awwtomation should change.

Screen: https://app.hubspot.com/l/legacy-apps

### 4. Create the app and copy the access token

Click Create app in the top right, then Continue creating in the confirmation dialog. On the Auth tab click Show token, then Copy.

Screen: https://app.hubspot.com/l/legacy-apps

### 5. Paste the token into Awwtomation

Open the HubSpot connector in Awwtomation and paste the value into Private App access token. Click Connect.

## Fields Awwtomation asks for

- Service Key (accessToken) [required]: HubSpot → Development → Keys → Service keys → Create service key (also under Settings → Integrations → Service Keys). Pick the scopes for the data you want the MCP to reach, then copy the key. Needs super admin or Developer tools access. A legacy Private App access token also works here. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect HubSpot", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick HubSpot, then follow "Connect HubSpot".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect HubSpot" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at HubSpot" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows HubSpot as Connected with your Hub ID, and asking it for your five most recently created contacts returns real records instead of a scope error.

## Troubleshooting

### 401 Unauthorized on every call

Cause: The token was truncated on copy, or the private app was deleted or rotated after you pasted it.

Fix: Reopen the app's Auth tab, click Show token then Copy rather than selecting the masked text by hand, and re-paste it into Awwtomation. HubSpot does not email or rotate the token on a schedule, so the same value stays valid until you rotate it.

### 403 with MISSING_SCOPES on some tools only

Cause: The token authenticated fine but the private app was never granted that object's scope.

Fix: Development → Legacy apps → your app → Scopes → Add new scope, tick the missing scope, then Update and Save. The existing token picks up the new scope with no re-copy needed.

### I cannot see Legacy apps or Private apps anywhere

Cause: You are not a Super Admin, or your account can no longer create legacy private apps. HubSpot is winding legacy private apps down in favour of account service keys.

Fix: Ask a Super Admin to create it, or use the replacement path: Development → Keys → Service keys → Create service key, add the same scopes, then Show and Copy. The resulting pat-na1 token works in the same Awwtomation field.

### 429 Too Many Requests during a large sync

Cause: You hit the per-app burst limit of 100 to 190 requests per 10 seconds.

Fix: Let Awwtomation retry, narrow the request, or add the API add-on to raise the ceiling to 200 requests per 10 seconds.

---

Source: https://www.docs.awwtomation.com/docs/integrations/hubspot/