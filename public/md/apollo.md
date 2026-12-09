# Apollo setup for Awwtomation

You end up with one Apollo API key string, shown once at creation, that you paste into Awwtomation's API key field.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.apollo.io/api/v1
- Credentials screen: https://developer.apollo.io/#/keys
- Provider docs: https://docs.apollo.io/reference/authentication

## Approval required before this works

Nobody reviews anything at Apollo - the key is issued instantly - but Apollo gates which API endpoints a key can call by subscription plan. Apollo's docs state plainly that "Access to Apollo API depends on your Apollo plan", and its pricing FAQ lists API access under custom/enterprise plans.

- Typical wait: None - the key is generated instantly. Any wait is a sales or upgrade conversation, not a review.
- Cost: Apollo does not publish a per-endpoint API price, and its pricing page routes API access to custom plans quoted by sales, so there is no reliable public dollar figure to give. Budget for a paid tier plus Apollo credits, which API calls consume, and get the number from Apollo sales for your seat count.
- Blocked until approved: On a plan without the access, the key exists but calls return 403 rather than failing at key creation. Master-key-only endpoints (Apollo's docs name listing users as one) and the broader write and search surface are what disappear, so the integration builds and authenticates fine and then fails at runtime on the specific endpoint you need.
- Works meanwhile: A key can be created and tested on any plan, so auth plumbing, error handling, and request shapes are all buildable now. Probe each endpoint your connector actually calls with the key you have - a 403 tells you which ones need the upgrade before you commit to a plan.

## What you need

- Apollo account on a plan that includes API access
- Permission to open Settings and the Integrations tab for your Apollo team
- A decision on master key (every endpoint) versus a scoped key

## Get your Apollo credentials

### 1. Open Settings and the Integrations tab

Sign in to Apollo, click Settings at the bottom of the sidebar, then open the Integrations tab. Find the API card and click Connect.

Screen: https://app.apollo.io/#/settings/integrations

### 2. Open the API keys list

Click API Keys on the Apollo API screen. The same list is at developer.apollo.io/#/keys.

Screen: https://developer.apollo.io/#/keys

### 3. Create the key with full endpoint access

Click Create new key, fill in Name and Description, then turn on Set as master key. Click Create API key.

### 4. Copy the key before you leave the page

Click Copy on the confirmation panel. Paste the value into Awwtomation's API key field and save the connection.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Apollo go to Settings → Integrations → API → API Keys → Create new key. Toggle “Set as master key” for full coverage (recommended), or scope it to specific endpoints. Paste the key here. It's sent as the x-api-key header and stored encrypted; used server-side only. API access depends on your Apollo plan.

## Connect in Awwtomation

- Open Marketplace, pick Apollo, then follow "Connect Apollo".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Apollo" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Apollo connection Connected and the Apollo tool list appears. A first call such as a people search returns rows instead of an auth error.

## Troubleshooting

### 401 Unauthorized

Cause: The key was mistyped, truncated, or deleted in Apollo.

Fix: Create a fresh key under Settings, Integrations, API Keys and paste the whole string with no leading or trailing spaces.

### 403 Forbidden on some tools only

Cause: The key is scoped and the endpoint behind that tool was not ticked, or the endpoint is master-key-only.

Fix: Edit the key's endpoint list, or create a replacement with Set as master key turned on.

### 403 on every call, including the health check

Cause: Your Apollo plan does not include API access.

Fix: Upgrade the plan or ask Apollo to enable API access, then retry with the same key.

### 429 Too Many Requests

Cause: Apollo rate limits per team across minute, hour and day windows.

Fix: Wait for the period named in the retry-after header. Limits are shared by everyone on your team rather than per key.

---

Source: https://www.docs.awwtomation.com/docs/integrations/apollo/