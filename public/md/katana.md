# Katana setup for Awwtomation

An API key from your Katana account (Settings, API).

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://factory.katanamrp.com
- Provider docs: https://developer.katanamrp.com/reference/api-authentication

## Approval required before this works

Katana's API needs a Professional plan or higher. With one, you make the API key yourself under Settings, API.

- Typical wait: None once the account is on an eligible plan.
- Cost: Set by your Katana plan.
- Blocked until approved: The whole connection, since API keys can only be made on an eligible plan.
- Works meanwhile: Check your plan under Settings, Subscription in Katana.

## What you need

- A Katana account on the Professional plan or higher (API access is not included in lower plans)
- A Katana user who can open Settings

## Get your Katana credentials

### 1. Open the API settings

Sign in to Katana and open Settings, then API. The API keys list shows the keys already made for this account.

Screen: https://developer.katanamrp.com/docs/getting-started

### 2. Create a key

Select + Add new API key. Give it a name such as Awwtomation so you can find it later, then copy the key from the pop-up. A key reaches the whole Katana account.

Screen: https://developer.katanamrp.com/reference/api-authentication

### 3. Paste it into Awwtomation

In Awwtomation, open the Katana connector, paste the key into API key and click Connect. Awwtomation checks it with Katana straight away and shows your company name.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Katana open Settings, then API, and on API keys select + Add new API key. Copy the key from the pop-up (you can name it Awwtomation). API access needs a Katana Professional plan or higher. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Katana, then follow "Connect Katana".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Katana" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Katana as Connected with your company name. Ask the AI to list your Katana locations or your latest sales orders to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Katana did not accept the key: it was deleted, copied incompletely, or the account is not on a plan with API access.

Fix: Check the plan is Professional or higher, make a new key under Settings, API and reconnect.

### 403 Forbidden

Cause: Katana accepted the key but the plan does not include API access, or a feature the call needs is not turned on.

Fix: Upgrade to Professional or higher, or turn the feature on in Katana, then reconnect.

### 429 Too Many Requests

Cause: Katana allows 60 requests per minute per account, shared with any other integration using the API.

Fix: Wait a minute and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/katana/