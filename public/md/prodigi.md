# Prodigi setup for Awwtomation

An API key from the API settings of your Prodigi dashboard (live), or of the sandbox dashboard for test orders.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://dashboard.prodigi.com
- Provider docs: https://www.prodigi.com/print-api/docs/reference

## What you need

- A Prodigi account (dashboard.prodigi.com)
- A payment method on the account if the AI will submit live orders
- Optional: a sandbox account (sandbox-beta-dashboard.pwinty.com) for test orders that are never printed or charged

## Get your Prodigi credentials

### 1. Open API settings in Prodigi

Sign in to the Prodigi dashboard (dashboard.prodigi.com). Open Settings with the gear icon at the top right, then API settings. For test orders, sign in to the sandbox dashboard (sandbox-beta-dashboard.pwinty.com) and open the same page there.

Screen: https://dashboard.prodigi.com

### 2. Copy the API key

Show the API key and copy it. A live key places real orders that are printed, shipped and charged; a sandbox key only places test orders. Keep it private: it reaches the whole account.

Screen: https://www.prodigi.com/print-api/docs/reference

### 3. Paste it into Awwtomation

In Awwtomation, open the Prodigi connector, paste the key into API key and click Connect. Leave Environment on Automatic: a key starting live_ or sandbox_ says which it is, and any other key is tried as live, then as sandbox. The account name ends in (live) or (sandbox).

## Fields Awwtomation asks for

- API key (apiKey) [required]: Sign in to the Prodigi dashboard (dashboard.prodigi.com), open Settings (the gear icon, top right), go to API settings and copy the API key. For test orders, copy the key from the sandbox dashboard (sandbox-beta-dashboard.pwinty.com) instead. Paste it as shown: we work out whether it is live or sandbox. Stored encrypted and used only on our servers.
- Environment (environment): Leave on Automatic: a key starting live_ or sandbox_ says which it is, and any other key is tried as live, then as sandbox.

## Connect in Awwtomation

- Open Marketplace, pick Prodigi, then follow "Connect Prodigi".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Prodigi" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Prodigi as Connected with your account email and (live) or (sandbox). Ask the AI to list your latest Prodigi orders or to search the catalogue for canvas prints to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Prodigi did not accept the key: it was regenerated, copied incompletely, or comes from the other dashboard.

Fix: Copy the key again from Settings, then API settings, and reconnect. A sandbox key comes from sandbox-beta-dashboard.pwinty.com.

### test_ key refused

Cause: Prodigi's current version does not accept keys starting test_.

Fix: Copy the key from the sandbox dashboard instead.

### 403 Forbidden

Cause: Prodigi accepted the key but refused access, for example because the account is not active.

Fix: Check the account in the Prodigi dashboard, copy the key again and reconnect.

### 429 Too Many Requests

Cause: Prodigi allows about 1,000 requests per 20 minutes for each key.

Fix: Wait a few minutes and connect again.

### Support ticket refused on a test connection

Cause: Order issues can only be reported with a live key.

Fix: Report it from a live connection, or email support@prodigi.com.

---

Source: https://docs.awwtomation.com/docs/integrations/prodigi/