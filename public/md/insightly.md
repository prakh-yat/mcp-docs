# Insightly setup for Awwtomation

The API key and API URL shown under User Settings, API in Insightly.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.<pod>.insightly.com/v3.1
- Credentials screen: https://crm.na1.insightly.com/Users/UserSettings
- Provider docs: https://api.insightly.com/v3.1/Help

## What you need

- A paid Insightly plan (the free plan has no API access)

## Get your Insightly credentials

### 1. Get the api key

In Insightly click your profile picture → User Settings → API, and copy the API key.

Screen: https://api.insightly.com/v3.1/Help

### 2. API URL (optional)

Shown under the key on the same page. It names your account’s region (na1, eu1, au1…). Leave blank for na1.

### 3. Paste it into Awwtomation

In Awwtomation, open the Insightly connector, fill in the fields and click Connect. Awwtomation checks the connection with Insightly straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Insightly click your profile picture → User Settings → API, and copy the API key. Stored encrypted and used server-side only.
- API URL (apiUrl): Shown under the key on the same page. It names your account’s region (na1, eu1, au1…). Leave blank for na1.

## Connect in Awwtomation

- Open Marketplace, pick Insightly, then follow "Connect Insightly".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Insightly" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Insightly as Connected with your account name. Ask the AI a question about your Insightly data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: The key is wrong or the API URL is for another region.

Fix: Copy both the key and the API URL from User Settings, API.

### 429 Too Many Requests

Cause: The daily or per-second quota was reached.

Fix: Wait for the quota to reset.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

---

Source: https://docs.awwtomation.com/docs/integrations/insightly/