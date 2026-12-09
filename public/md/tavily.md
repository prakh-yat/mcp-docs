# Tavily setup for Awwtomation

A api key from your Tavily account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.tavily.com/documentation/api-headers
- Provider docs: https://docs.tavily.com/documentation/api-headers

## What you need

- A Tavily account that can create API credentials

## Get your Tavily credentials

### 1. Get the api key

Sign in at app.tavily.com. On the Overview page, under API Keys, copy the default key or choose + to create a new one. Stored encrypted and used only on our servers.

Screen: https://docs.tavily.com/documentation/api-headers

### 2. Project ID (optional)

Optional. Any name you choose: it is sent as X-Project-ID so the Tavily dashboard and usage logs show these calls under that project.

### 3. Paste it into Awwtomation

In Awwtomation, open the Tavily connector, fill in the fields and click Connect. Awwtomation checks the connection with Tavily straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: Sign in at app.tavily.com. On the Overview page, under API Keys, copy the default key or choose + to create a new one. Stored encrypted and used only on our servers.
- Project ID (projectId): Optional. Any name you choose: it is sent as X-Project-ID so the Tavily dashboard and usage logs show these calls under that project.

## Connect in Awwtomation

- Open Marketplace, pick Tavily, then follow "Connect Tavily".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Tavily" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Tavily as Connected with your account name. Ask the AI a question about your Tavily data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Tavily did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Tavily and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Tavily rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/tavily/