# Ecwid setup for Awwtomation

You end up pasting your numeric Ecwid store ID and the secret token from your custom app's Details page into Awwtomation.

- Auth: API credentials
- Setup time: 6 min
- API base URL: https://app.ecwid.com/api/v3/{storeId}
- Credentials screen: https://my.ecwid.com/#develop-apps
- Provider docs: https://docs.ecwid.com/get-started/make-your-first-api-request

## Approval required before this works

Ecwid exposes its REST API only to stores on a paid plan - the docs state plainly that 'Only stores on paid plans can access API', so a free store cannot use the API no matter how the custom app is configured. There is no review or application for the API itself.

- Typical wait: None for the API itself - upgrading the plan enables it immediately. Changes to an app's access scopes are handled by Ecwid API Support 'in 24 hours or less' on business days.
- Cost: A paid Ecwid plan (the free plan is excluded; Ecwid does not publish a per-tier API mapping, so check the current plan page before committing). Ecwid grants a free upgrade to a paid plan for developers building a store customization, an integration for a working store, a public App Market app, or Instant Site templates - you email API Support to request it. Creating the custom app and its tokens is free.
- Blocked until approved: Every REST call. On a free store, plan-gated calls come back as HTTP 402 NOT_AVAILABLE_ON_CURRENT_PLAN, so nothing - products, orders, customers - can be read or written. There is also no test mode in the Ecwid API, so Ecwid recommends a separate test store rather than experimenting against a live one.
- Works meanwhile: On any paid store there is nothing to wait for: opening the app dashboard auto-generates your first custom app with default scopes (read/write products and categories, read store profile, read/change placed and unfinished orders) and both a public and a secret access token immediately.

## What you need

- A paid Ecwid plan. The REST API is not available on the Free plan
- Store owner access, or a staff account with full control panel access
- A custom app on the store. Ecwid creates one automatically the first time you open the app dashboard at my.ecwid.com/#develop-apps
- For anything beyond the default permissions, a scope request emailed to Ecwid API support before the extra scopes appear on the app

## Get your Ecwid credentials

### 1. Open the app dashboard

Sign in to the Ecwid control panel and open Apps → Develop apps, or go straight to my.ecwid.com/#develop-apps.

Screen: https://my.ecwid.com/#develop-apps

### 2. Open the app's Details page

Click the custom app and open its Details page. Click Install first if the app is not installed on this store.

Screen: https://my.ecwid.com/#develop-apps

### 3. Copy the secret token

In the Access tokens section copy the value next to Secret token. Ignore Public token, it only reads public storefront data.

Screen: https://my.ecwid.com/#develop-apps

### 4. Read your store ID

Take the numeric Store ID from the footer of any Ecwid admin page, or from an admin URL such as `my.ecwid.com/store/10012345`.

Screen: https://my.ecwid.com/

### 5. Paste both values into Awwtomation

In Awwtomation put the number into Store ID and the `secret_` value into Secret token, then click Connect.

## Fields Awwtomation asks for

- Store ID (storeId) [required]: Your numeric Ecwid store ID, shown in the Ecwid admin footer and in admin page URLs. Paste just the number, or an admin/API URL that contains it; we'll pull it out.
- Secret token (secretToken) [required]: Ecwid control panel → Apps → develop apps (my.ecwid.com/#develop-apps) → open your custom app → Details → copy the secret token. It grants full REST access (per the app's permissions) and does not expire. Stored encrypted; used server-side only. Note: the Ecwid REST API requires a paid Ecwid plan.

## Connect in Awwtomation

- Open Marketplace, pick Ecwid, then follow "Connect Ecwid".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Ecwid" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

The Ecwid card in Awwtomation flips to Connected, and a test call such as 'list products' returns items from your catalog.

## Troubleshooting

### 401 Unauthorized

Cause: You used the public token, or the token belongs to a different store.

Fix: Copy the Secret token from the Details page of the app installed on this exact store. Tokens are per store.

### 403 Forbidden on a specific call

Cause: The custom app does not hold that access scope.

Fix: Email Ecwid API support to add the scope, reinstall the app, then reconnect with the newly issued secret token.

### Token stopped working suddenly

Cause: The app was uninstalled and reinstalled, which regenerates both tokens.

Fix: Copy the new secret token from the Details page and update the Awwtomation connection.

### 'Store not found' or 404

Cause: Wrong store ID.

Fix: Re-read the store ID from the admin page footer, or paste an admin URL and let Awwtomation extract the number.

### The Develop apps page offers no API access

Cause: The store is on the Free plan.

Fix: Upgrade to any paid Ecwid plan, then reopen the app dashboard.

---

Source: https://www.docs.awwtomation.com/docs/integrations/ecwid/