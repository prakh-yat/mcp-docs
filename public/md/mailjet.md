# Mailjet setup for Awwtomation

The API key and secret key from Account settings, REST API, API key management.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.mailjet.com
- Credentials screen: https://app.mailjet.com/account/apikeys
- Provider docs: https://dev.mailjet.com/email/guides/

## What you need

- A Mailjet account (any plan)

## Get your Mailjet credentials

### 1. Get the api key

In Mailjet open Account settings → REST API → API key management (primary and sub-account), and copy the API key.

Screen: https://dev.mailjet.com/email/guides/

### 2. Get the secret key

Shown next to the API key (click Show). Regenerating it disconnects this connection.

### 3. Paste it into Awwtomation

In Awwtomation, open the Mailjet connector, fill in the fields and click Connect. Awwtomation checks the connection with Mailjet straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Mailjet open Account settings → REST API → API key management (primary and sub-account), and copy the API key.
- Secret key (secretKey) [required]: Shown next to the API key (click Show). Regenerating it disconnects this connection. Both are stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Mailjet, then follow "Connect Mailjet".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Mailjet" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Mailjet as Connected with your account name. Ask the AI a question about your Mailjet data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: The secret key was regenerated, or the key and secret are from different sub-accounts.

Fix: Copy both again from API key management.

### Sender not validated

Cause: Mailjet only sends from validated addresses or domains.

Fix: Validate the sender under Account settings, Senders & domains.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Mailjet rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/mailjet/