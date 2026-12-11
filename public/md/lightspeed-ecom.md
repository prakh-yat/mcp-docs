# Lightspeed eCom setup for Awwtomation

An API key and API secret from your Lightspeed eCom (C-Series, formerly SEOshop / WebshopApp) back office. This is the online store product, not Lightspeed Retail X-Series.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://ecom-support.lightspeedhq.com/hc/en-us/articles/1260804034770
- Provider docs: https://developers.lightspeedhq.com/ecom/introduction/authentication/

## Approval required before this works

API keys need a Lightspeed eCom (C-Series) Advanced or Professional plan. On lower plans, Developers is missing from Store Settings.

- Typical wait: None once the store is on an eligible plan.
- Cost: Set by your Lightspeed eCom plan.
- Blocked until approved: The whole connection, since the API key and secret are made under Store Settings, Developers.
- Works meanwhile: Check your plan under Settings, Subscription, or ask Lightspeed to upgrade it.

## What you need

- A Lightspeed eCom (C-Series) shop on the Advanced or Professional plan: lower plans have no Developers page
- Access to the shop's back office as an admin

## Get your Lightspeed eCom credentials

### 1. Create an API key

In your Lightspeed eCom back office open Settings, then Store Settings, then Developers, and click New API key. Give it a name, such as Awwtomation, and click Save.

Screen: https://ecom-support.lightspeedhq.com/hc/en-us/articles/1260804034770

### 2. Turn the key on and choose its permissions

Under Settings on the key's page, turn on the switch to enable the key. Tick read for each area your AI may see (products, orders, customers, content, settings, tracking), and write for the areas it may change. Read only is enough for a read-only connection. Click Save.

### 3. Copy the API key and API secret

Under Details, copy the API key. Click Show next to API secret and copy it too. Each shop has one API key unless Lightspeed support adds more.

### 4. Paste it into Awwtomation

In Awwtomation, open the Lightspeed eCom connector, paste the API key and the API secret, and click Connect. Leave Cluster on Automatic: Awwtomation tries Lightspeed's EU servers, then the US ones, and keeps the one that knows your key. Under More options, set Language to one of your shop's languages if it is not English (en). Awwtomation checks the connection with Lightspeed straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In your Lightspeed eCom back office open Settings, then Store Settings, then Developers, and click New API key. Name it, Save, turn on the switch under Settings, tick the permissions your AI may use, and Save again. Copy the API key under Details.
- API secret (apiSecret) [required]: Under Details, click Show next to API secret and copy it. Stored encrypted and used only on our servers.
- Cluster (cluster): Leave on Automatic: we try Lightspeed's EU servers, then the US ones, and keep the one that knows your key. Shops on shoplightspeed.com are usually US, webshopapp.com EU.
- Language (language): en

## Connect in Awwtomation

- Open Marketplace, pick Lightspeed eCom, then follow "Connect Lightspeed eCom".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Lightspeed eCom" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Lightspeed eCom as Connected with your store's name and EU or US. Ask the AI to list your latest orders to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Lightspeed did not accept the API key and secret: the key is switched off, was deleted or replaced, or a value was copied incompletely.

Fix: Open the key under Settings, Store Settings, Developers, check its switch is on, copy both values again (click Show for the secret) and reconnect.

### 403 Forbidden

Cause: The key is on but its permission boxes do not allow this area.

Fix: Tick read (and write, to make changes) for the area on the key's page, click Save and try again.

### 404 Not Found when connecting

Cause: The Language is not one of the shop's active languages.

Fix: Set Language to an active shop language, such as en, nl, de or fr (us is English for the US), and connect again.

### Developers is missing from Store Settings

Cause: The shop's plan does not include API access.

Fix: Upgrade to the Advanced or Professional plan, or ask Lightspeed support.

### 429 Too Many Requests

Cause: The shop's API limit is used up: 300 calls per 5 minutes, 3000 per hour and 12000 per day per key.

Fix: Wait for the limit to reset and continue more slowly.

---

Source: https://docs.awwtomation.com/docs/integrations/lightspeed-ecom/