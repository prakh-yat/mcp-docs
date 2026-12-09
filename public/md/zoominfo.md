# ZoomInfo setup for Awwtomation

You paste two values into Awwtomation: the Client ID and Client secret of an app you create in your own ZoomInfo account. Awwtomation turns them into short-lived access tokens itself. An app belongs to one ZoomInfo account, so there is nothing to choose afterwards.

- Auth: API credentials
- Setup time: 4 min
- API base URL: https://api.zoominfo.com/gtm
- Credentials screen: https://developer.zoominfo.com/
- Provider docs: https://docs.zoominfo.com/docs/standard-app

## Approval required before this works

ZoomInfo reviews nothing for your own app, which is ready the moment you create it, but the API needs a paid ZoomInfo license that includes API access. On an enterprise account the Developer Portal is opened by your ZoomInfo admin.

- Typical wait: None if your license already includes API access and you can open the Developer Portal. Anything else is a conversation with your ZoomInfo admin or account manager.
- Cost: ZoomInfo does not publish API prices: they are part of your contract. Enrichment also spends data credits, which are bought in bulk once a year. Search and lookup are free.
- Blocked until approved: Without API access the token works but calls answer 403, or the Developer Portal is not available at all. Packages decide more: Intent and some fields are separate purchases and answer 403 or refuse the field until they are added.
- Works meanwhile: If you can reach the Developer Portal, create the app and connect it. Awwtomation shows which scopes the app has, and any part your package leaves out says so when it is used. A GTM.ai self-serve customer can create the app from the Developer tab of GTM Studio with no extra access.

## What you need

- A ZoomInfo license (GTM.ai self-serve or Enterprise) that includes API access
- Enterprise accounts: access to the ZoomInfo Developer Portal, which your ZoomInfo admin can give you
- GTM.ai self-serve accounts: nothing extra, since the app is made in GTM Studio's Developer tab
- A user to name as the app's integration user, which requests are attributed to
- Nothing to apply for: ZoomInfo creates the app immediately and reviews nothing
- Enrichment only: data credits on your account. Search and lookup are free

## Get your ZoomInfo credentials

### 1. Open your apps

Sign in to the [ZoomInfo Developer Portal](https://developer.zoominfo.com/) and select Create App. If you are a GTM.ai self-serve customer, sign in to GTM.ai instead, open the [Developer](https://gtm-studio.zoominfo.com/#/builder/apps) tab and select Create. If you cannot open the portal, ask your ZoomInfo admin for access.

Screen: https://developer.zoominfo.com/

### 2. Name the app and choose Client Credentials

Enter `Awwtomation` as the Application name and add a short Application description. The logo is optional. Under authentication choose Client Credentials Flow, then select an integration user: requests are attributed to this person. Do not choose Authorization Code Flow here, because this connection does not use a sign-in.

Screen: https://docs.zoominfo.com/docs/standard-app

### 3. Tick the scopes

Scopes decide which parts of ZoomInfo the app can reach. Tick what the AI should do; the table below says what each one covers. To keep the AI from changing anything at ZoomInfo's end, leave out every Manage scope. Then select Create App. You can change scopes later, and the next call picks them up.

Screen: https://docs.zoominfo.com/docs/zoominfo-oauth-scopes

### 4. Copy the Client ID and Client secret

ZoomInfo creates the app immediately and shows its Client ID and Client secret. Copy both. Keep the secret out of chat and email: anyone holding it can use your credits.

Screen: https://docs.zoominfo.com/docs/standard-app

### 5. Connect in Awwtomation

Paste the Client ID and Client secret into Awwtomation's ZoomInfo form and click Connect. Awwtomation gets a token, reads your usage, which spends no credits, and tells you which parts the app can reach.

Screen: https://docs.zoominfo.com/docs/client-credentials-flow

## Fields Awwtomation asks for

- Client ID (clientId) [required]: In the ZoomInfo Developer Portal choose Create App, pick Client Credentials, pick an integration user and tick the scopes. The Client ID is shown when the app is created.
- Client secret (clientSecret) [required]: Shown beside the Client ID. Stored encrypted; Awwtomation uses it only to get short-lived access tokens from ZoomInfo.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect ZoomInfo", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick ZoomInfo, then follow "Connect ZoomInfo".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect ZoomInfo" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at ZoomInfo" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the ZoomInfo connector as Connected with your app's name ending in the last characters of its Client ID, along with what credits are left and which parts the app can reach.

## Troubleshooting

### ZoomInfo did not accept this Client ID and Client secret, or the app has no API scopes yet

Cause: A value was copied with something extra or cut short, the app has no scopes ticked, or the app uses Authorization Code Flow rather than Client Credentials.

Fix: Open the app in the Developer Portal, check it uses Client Credentials and has at least one scope, then copy both values again.

### ZoomInfo issued a token but did not accept it

Cause: Your license does not include API access.

Fix: Ask your ZoomInfo admin or account manager to turn on API access, then connect again.

### Awwtomation connects but says the app has no search or enrich scope

Cause: The app has only audience or configuration scopes, or your package leaves the data scopes out.

Fix: Tick Company and Contact on the app. The next call picks them up, with no need to reconnect.

### A tool answers 403 and names a scope

Cause: The app does not hold the scope that tool needs.

Fix: Add the named scope to the app in the Developer Portal. The next call picks it up.

### A tool answers that your account does not have access

Cause: Your ZoomInfo package does not include that product or field. Intent is the common one.

Fix: Your ZoomInfo account manager can add it. Everything else keeps working.

### Enrichment returns LIMIT_EXCEEDED, or a credit limit error

Cause: The account or the user has run out of data credits.

Fix: Your ZoomInfo admin can raise the limit or add credits. Search and lookup keep working, since they are free.

### A tool answers 429

Cause: ZoomInfo counts requests per second, hour and day across your whole account, including every other integration.

Fix: Wait and try again. If an hourly or daily limit ran out the wait can be long. Your account team can raise the limits.

---

Source: https://www.docs.awwtomation.com/docs/integrations/zoominfo/