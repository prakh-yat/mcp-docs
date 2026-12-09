# X (Twitter) setup for Awwtomation

A sign-in from your X (Twitter) account.

- Auth: OAuth authorization
- Setup time: 5 min
- Credentials screen: https://docs.x.com/resources/fundamentals/authentication/oauth-2-0/authorization-code
- Provider docs: https://docs.x.com/resources/fundamentals/authentication/oauth-2-0/authorization-code

## What you need

- A X (Twitter) account that can create API credentials

## Get your X (Twitter) credentials

### 1. Client ID (optional)

X Developer Console, open your app, then Keys and tokens, OAuth 2.0 Client ID and Client Secret. Under User authentication settings turn on OAuth 2.0, pick Web App or Native App, set App permissions to Read and write and Direct message, and add the callback URL shown here.

Screen: https://docs.x.com/resources/fundamentals/authentication/oauth-2-0/authorization-code

### 2. Client Secret (optional)

Shown under the Client ID for a Web App or Automated App (a confidential client). Leave it empty for a Native App or Single page App. Stored encrypted.

### 3. App-only Bearer Token (optional)

Keys and tokens, Bearer Token. Some tools take only this token: compliance jobs, filtered stream rules, post usage and full-archive counts. Paste it with no Client ID for a read-only connection to public data with no sign-in. Stored encrypted.

### 4. Permissions to ask for (optional)

What the sign-in may do. offline.access is always added so the connection stays signed in.

### 5. Paste it into Awwtomation

In Awwtomation, open the X (Twitter) connector, fill in the fields and click Connect. Awwtomation checks the connection with X (Twitter) straight away.

## Fields Awwtomation asks for

- Client ID (clientId): X Developer Console, open your app, then Keys and tokens, OAuth 2.0 Client ID and Client Secret. Under User authentication settings turn on OAuth 2.0, pick Web App or Native App, set App permissions to Read and write and Direct message, and add the callback URL shown here.
- Client Secret (clientSecret): Shown under the Client ID for a Web App or Automated App (a confidential client). Leave it empty for a Native App or Single page App. Stored encrypted.
- App-only Bearer Token (appBearerToken): Keys and tokens, Bearer Token. Some tools take only this token: compliance jobs, filtered stream rules, post usage and full-archive counts. Paste it with no Client ID for a read-only connection to public data with no sign-in. Stored encrypted.
- Permissions to ask for (scopes): What the sign-in may do. offline.access is always added so the connection stays signed in.

## Callback URL to register

https://app.awwtomation.com/api/providers/x-twitter/callback

## Connect in Awwtomation

- Open Marketplace, pick X (Twitter), then follow "Connect X (Twitter)".
- Choose an existing workspace or create one.
- Click "Sign in with X" and approve at X (Twitter). An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows X (Twitter) as Connected with your account name. Ask the AI a question about your X (Twitter) data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: X (Twitter) did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in X (Twitter) and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: X (Twitter) rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/x-twitter/