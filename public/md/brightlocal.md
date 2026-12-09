# BrightLocal setup for Awwtomation

You paste one value into Awwtomation: the API key from the API page in your BrightLocal account menu.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.brightlocal.com
- Credentials screen: https://tools.brightlocal.com/seo-tools/admin/api
- Provider docs: https://developer.brightlocal.com

## Approval required before this works

No one reviews you, but BrightLocal's help center says an API key needs an active Track, Manage or Grow plan. The key itself is self-serve on the API page of your account.

- Typical wait: None on an active plan.
- Cost: Awwtomation adds nothing. Location and report tools work within your BrightLocal plan. The Data API lookups for rankings, search volume, listings and reviews are charged per request by BrightLocal: a trial key has 250 free test requests, and after that BrightLocal asks for a custom agreement.
- Blocked until approved: Without an active plan the key is refused and nothing connects. Without a Data API agreement, the paid lookups stop once the trial requests are used, and everything else keeps working. Local AI Visibility tools answer with an error on an account that does not have it.
- Works meanwhile: BrightLocal's own app works on its own. Nothing in Awwtomation works until the key is accepted.

## What you need

- An active BrightLocal plan. BrightLocal's help center says the key needs a Track, Manage or Grow plan
- A BrightLocal sign-in that can open the API page
- Only for the paid rankings, search volume, listing and review lookups: a trial key has 250 free test requests, and after that BrightLocal asks for a custom agreement

## Get your BrightLocal credentials

### 1. Open the API page in BrightLocal

Sign in to [BrightLocal](https://tools.brightlocal.com/seo-tools/admin/api), open your account menu at the top right, and choose API.

Screen: https://tools.brightlocal.com/seo-tools/admin/api

### 2. Copy your API key

If a key is already there, copy it. If not, click Create API Key. Do not click Generate New API Key if another tool uses your key: the old key stops working straight away.

Screen: https://tools.brightlocal.com/seo-tools/admin/api

### 3. Paste it into Awwtomation

In Awwtomation, paste the key into API key and connect. Awwtomation checks it with BrightLocal and shows how many locations it found.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In BrightLocal open your account menu at the top right, then API, and copy the key. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick BrightLocal, then follow "Connect BrightLocal".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect BrightLocal" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the BrightLocal connection Verified and shows how many locations it found. Asking the AI to list your locations returns them with their ids.

## Troubleshooting

### BrightLocal did not accept this API key

Cause: undefined

Fix: Copy the current key from the API page of your account. Generating a new key stops the old one working, and the account needs an active plan.

### The key only works with BrightLocal's older API

Cause: undefined

Fix: Awwtomation says so when it connects. Batches, review jobs and Citation Tracker work, but locations and reports do not. Make a new key on the API page and reconnect.

### Rankings, listing or review lookups are refused and everything else works

Cause: undefined

Fix: These use BrightLocal's paid Data APIs. Once a trial key's 250 test requests are used, contact BrightLocal's API team about an agreement.

### Not enough credits

Cause: undefined

Fix: Credits are bought in your BrightLocal account. Ask the AI to read your balances before it runs a search grid or confirms a citation campaign.

### A report has no results yet

Cause: undefined

Fix: BrightLocal runs reports in the background. Ask again later, or ask the AI to read the latest run.

### BrightLocal says there are too many requests

Cause: undefined

Fix: BrightLocal allows 300 reads and 100 changes a minute, and 600 reads and 500 POST requests on the Data APIs. Wait a minute and try again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/brightlocal/