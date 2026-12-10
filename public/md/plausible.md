# Plausible Analytics setup for Awwtomation

An API key from your Plausible account: a Stats API key to read stats, or a Sites API key to also manage sites.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://plausible.io/settings/api-keys
- Provider docs: https://plausible.io/docs/stats-api

## Approval required before this works

The Plausible Stats API needs a Business plan, and it is included in the 30-day free trial. Adding or changing sites, goals and guests needs a Sites API key, which comes with Enterprise plans. Self-hosted Plausible has no plan limits.

- Typical wait: None: you make the key yourself under Account settings, API Keys.
- Cost: Part of the Plausible Business plan for stats, or the Enterprise plan for managing sites.
- Blocked until approved: On a Growth plan the API refuses every call. With a Stats API key, the tools that change sites, goals or guests are refused.
- Works meanwhile: Start the 30-day free trial to make a Stats API key and try the connection.

## What you need

- A Plausible account on a plan with the Stats API (Business plans, or the 30-day free trial)
- The Owner, Admin, Editor or Billing role in the team that owns your sites
- For adding or changing sites, goals, custom properties and guests: a Sites API key, which comes with Enterprise plans

## Get your Plausible Analytics credentials

### 1. Open API Keys in Plausible

Sign in to Plausible (plausible.io) and pick the team that owns your sites in the menu at the top right. Click your account name, open Account settings, then API Keys. A key only reaches the sites of the team it was made for.

Screen: https://plausible.io/settings/api-keys

### 2. Create a key

Click New API Key, give it a name and choose Stats API to read stats. If your Enterprise plan includes it, choose Sites API instead so your AI can also add and change sites, goals, custom properties and guests. Click Create API Key and copy the key: it is shown only once.

Screen: https://plausible.io/docs/stats-api

### 3. Paste it into Awwtomation

In Awwtomation, open the Plausible Analytics connector and paste the key into API key. You can also fill in Default site domain (such as example.com, exactly as in your Plausible site list) so your AI uses that site when it does not name one. On a self-hosted Plausible, open More options, enter Self-hosted address, and fill in Default site domain too. Click Connect. Awwtomation checks the key with Plausible straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Plausible click your account name, open Account settings, then API Keys, and choose New API Key. Pick Stats API to read stats, or Sites API (Enterprise plans) to also add and change sites, goals, custom properties and guests. With a Stats API key those change tools are refused. Copy the key: it is shown once. Stored encrypted and used only on our servers.
- Default site domain (siteId): Optional. The site your AI uses when it does not name one, exactly as in your Plausible site list. Awwtomation also checks the key with it when Plausible will not list sites, such as on a self-hosted server.
- Self-hosted address (baseUrl): Only for self-hosted Plausible: the address you open it at. Leave empty for plausible.io. Self-hosted Community Edition has no Sites API, so add a default site domain too.

## Connect in Awwtomation

- Open Marketplace, pick Plausible Analytics, then follow "Connect Plausible Analytics".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Plausible Analytics" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Plausible Analytics as Connected, named after your team and your sites. Ask the AI for last week's visitors and top pages to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Plausible did not accept the key: it was deleted or copied incompletely, or it was made for a different team than the one that owns the default site domain.

Fix: Select the right team in Plausible, create a new key under Account settings, API Keys, and reconnect.

### 402 Payment Required

Cause: The plan does not include the Stats API, or the subscription has lapsed.

Fix: The Stats API comes with Business plans and the free trial. Check the plan in Plausible, then reconnect.

### 404 Not Found

Cause: The self-hosted address is wrong, the server is Plausible Community Edition (which has no site list), or the default site domain is not one of the key's sites.

Fix: Check the self-hosted address. On Community Edition, fill in Default site domain. Enter the domain exactly as it appears in your Plausible site list.

### 401 when your AI adds or changes a site, goal or guest

Cause: A Stats API key can read stats and list sites, goals and guests, but Plausible refuses it for changes.

Fix: Create a Sites API key (Enterprise plans) and reconnect with it.

### 429 Too Many Requests

Cause: Business plans allow 600 requests an hour per team, shared by every key.

Fix: Wait a while and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/plausible/