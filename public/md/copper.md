# Copper setup for Awwtomation

A Copper API key from Settings, Integrations, API Keys, and the email of the user who created it.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.copper.com/developer_api/v1
- Credentials screen: https://app.copper.com/companies/settings/integrations
- Provider docs: https://developer.copper.com/introduction/authentication.html

## What you need

- A Copper admin on a paid plan

## Get your Copper credentials

### 1. Get the api key

In Copper open Settings → Integrations → API Keys → Generate API Key (admins only), and copy it.

Screen: https://developer.copper.com/introduction/authentication.html

### 2. Get the copper user email

The email address of the Copper user who generated the key.

### 3. Paste it into Awwtomation

In Awwtomation, open the Copper connector, fill in the fields and click Connect. Awwtomation checks the connection with Copper straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Copper open Settings → Integrations → API Keys → Generate API Key (admins only), and copy it. Stored encrypted and used server-side only.
- Copper user email (email) [required]: The email address of the Copper user who generated the key.

## Connect in Awwtomation

- Open Marketplace, pick Copper, then follow "Connect Copper".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Copper" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Copper as Connected with your account name. Ask the AI a question about your Copper data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: The email does not match the user who generated the key.

Fix: Enter that user's exact email.

### 429 Too Many Requests

Cause: More than 180 requests in a minute.

Fix: Wait a minute and retry.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

---

Source: https://docs.awwtomation.com/docs/integrations/copper/