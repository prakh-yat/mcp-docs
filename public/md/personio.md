# Personio setup for Awwtomation

A client ID and client secret from Settings, Integrations, API credentials in Personio, with the scopes you choose.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.personio.de/v2
- Credentials screen: https://app.personio.com
- Provider docs: https://developer.personio.de/docs/getting-started-with-the-personio-api

## What you need

- A Personio admin who can create API credentials

## Get your Personio credentials

### 1. Get the client id

In Personio open Settings → Integrations → API credentials → Generate new credentials. Pick the scopes (e.g. Persons, Absences, Attendances, Projects, Recruiting) and readable attributes, then copy the client ID.

Screen: https://developer.personio.de/docs/getting-started-with-the-personio-api

### 2. Get the client secret

Shown once next to the client ID.

### 3. Paste it into Awwtomation

In Awwtomation, open the Personio connector, fill in the fields and click Connect. Awwtomation checks the connection with Personio straight away.

## Fields Awwtomation asks for

- Client ID (clientId) [required]: In Personio open Settings → Integrations → API credentials → Generate new credentials. Pick the scopes (e.g. Persons, Absences, Attendances, Projects, Recruiting) and readable attributes, then copy the client ID.
- Client secret (clientSecret) [required]: Shown once next to the client ID. Both are stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Personio, then follow "Connect Personio".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Personio" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Personio as Connected with your account name. Ask the AI a question about your Personio data to try it.

## Troubleshooting

### 401 invalid_client

Cause: The secret was copied wrongly or the credentials were deleted.

Fix: Generate new credentials; the secret is shown once.

### 403 on a call

Cause: The credentials lack that scope or attribute.

Fix: Edit the API credentials and add the scope, then reconnect.

### 429 Too Many Requests

Cause: Personio rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/personio/