# Okta setup for Awwtomation

Your Okta domain and an API token from Security, API, Tokens in the Admin Console.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://<your-org>.okta.com/api/v1
- Credentials screen: https://login.okta.com
- Provider docs: https://developer.okta.com/docs/guides/create-an-api-token/main/

## What you need

- An Okta admin account (Read-only Administrator or higher) to create the token

## Get your Okta credentials

### 1. Get the okta domain

The address you sign in to Okta at, e.g. acme.okta.com or a custom domain like login.acme.com.

Screen: https://developer.okta.com/docs/guides/create-an-api-token/main/

### 2. Get the api token

In the Okta Admin Console open Security → API → Tokens → Create token, name it, and copy the value (it is shown once). Tokens expire after 30 days unused.

### 3. Paste it into Awwtomation

In Awwtomation, open the Okta connector, fill in the fields and click Connect. Awwtomation checks the connection with Okta straight away.

## Fields Awwtomation asks for

- Okta domain (domain) [required]: The address you sign in to Okta at, e.g. acme.okta.com or a custom domain like login.acme.com.
- API token (apiToken) [required]: In the Okta Admin Console open Security → API → Tokens → Create token, name it, and copy the value (it is shown once). Tokens expire after 30 days unused. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Okta, then follow "Connect Okta".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Okta" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Okta as Connected with your account name. Ask the AI a question about your Okta data to try it.

## Troubleshooting

### 401 Invalid token provided

Cause: The token expired (30 days unused) or the domain is the -admin address.

Fix: Create a new token and use acme.okta.com, not acme-admin.okta.com.

### 403 You do not have permission

Cause: The admin who created the token lacks that permission.

Fix: Create the token as an admin with the needed role.

### 429 Too Many Requests

Cause: Okta rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/okta/