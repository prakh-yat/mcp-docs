# GetResponse setup for Awwtomation

An API key you generate in GetResponse under Tools, Integrations and API, API.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.getresponse.com/v3
- Credentials screen: https://app.getresponse.com/api
- Provider docs: https://apireference.getresponse.com/

## What you need

- A GetResponse account. GetResponse MAX accounts also need their MAX domain.

## Get your GetResponse credentials

### 1. Open Tools, then Integrations and API

In GetResponse click Tools, choose Integrations and API, then the API tab.

Screen: https://app.getresponse.com/api

### 2. Generate and copy the key

Click Generate API key, name it Awwtomation and copy it straight away: it is shown once.

Screen: https://app.getresponse.com/api

### 3. Paste it into Awwtomation

In Awwtomation, open the GetResponse connector, paste the key into API key and click Connect. For GetResponse MAX, open More options and add your MAX domain and region.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In GetResponse open Tools → Integrations and API → API, click Generate API key, name it and copy it straight away (it is shown once; unused keys expire after 90 days). Stored encrypted and used server-side only.
- GetResponse MAX domain (maxDomain): Only for GetResponse MAX accounts: your MAX domain. Leave empty for regular GetResponse.
- GetResponse MAX region (maxRegion): Only for GetResponse MAX: us (getresponse360.com) or pl (getresponse360.pl).

## Connect in Awwtomation

- Open Marketplace, pick GetResponse, then follow "Connect GetResponse".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect GetResponse" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows GetResponse as Connected with your account email. Asking for your lists shows them with their contacts.

## Troubleshooting

### 401 Unauthorized

Cause: The key was deleted or expired after 90 days unused.

Fix: Generate a new key under Tools, Integrations and API, API, and reconnect.

### MAX account not found

Cause: GetResponse MAX accounts use their own host and domain.

Fix: Reconnect with your MAX domain and region (us or pl) under More options.

---

Source: https://docs.awwtomation.com/docs/integrations/getresponse/