# Bitly setup for Awwtomation

An access token you generate in Bitly under Settings, then API.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api-ssl.bitly.com/v4
- Credentials screen: https://app.bitly.com/settings/api/
- Provider docs: https://dev.bitly.com/docs/getting-started/authentication/

## What you need

- A Bitly account (any plan). If you sign in with Google or another SSO, set a Bitly password first: generating a token asks for it.

## Get your Bitly credentials

### 1. Open Settings, then API

Sign in to Bitly and click Settings in the left sidebar, then API under Developer settings.

Screen: https://app.bitly.com/settings/api/

### 2. Generate and copy the token

Enter your Bitly password and click Generate token. Copy the token: to see it again later you re-enter your password.

Screen: https://app.bitly.com/settings/api/

### 3. Paste it into Awwtomation

In Awwtomation, open the Bitly connector, paste the token into Access token and click Connect.

## Fields Awwtomation asks for

- Access token (accessToken) [required]: In Bitly open Settings → API, enter your password and click Generate token, then copy it. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Bitly, then follow "Connect Bitly".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Bitly" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Bitly as Connected with your Bitly name. Asking for your top links this month lists them with clicks.

## Troubleshooting

### 403 FORBIDDEN

Cause: The token was revoked, or the call needs a feature your plan lacks.

Fix: Generate a new token, or check bitly_get_platform_limits for what your plan includes.

### No password to enter

Cause: You sign in with Google or another SSO.

Fix: Set a Bitly password in your profile first, then generate the token.

---

Source: https://docs.awwtomation.com/docs/integrations/bitly/