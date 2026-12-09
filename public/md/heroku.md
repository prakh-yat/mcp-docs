# Heroku setup for Awwtomation

Your account API key (Account settings, API Key) or a token from heroku authorizations:create.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.heroku.com
- Credentials screen: https://dashboard.heroku.com/account
- Provider docs: https://devcenter.heroku.com/articles/platform-api-quickstart

## What you need

- A Heroku account with access to the apps you want to manage

## Get your Heroku credentials

### 1. Get the api key or authorization token

In the Heroku Dashboard open Account settings → API Key → Reveal, or run "heroku authorizations:create -d awwtomation" for a separate token you can revoke.

Screen: https://devcenter.heroku.com/articles/platform-api-quickstart

### 2. Paste it into Awwtomation

In Awwtomation, open the Heroku connector, fill in the field and click Connect. Awwtomation checks the connection with Heroku straight away.

## Fields Awwtomation asks for

- API key or authorization token (apiKey) [required]: In the Heroku Dashboard open Account settings → API Key → Reveal, or run "heroku authorizations:create -d awwtomation" for a separate token you can revoke. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Heroku, then follow "Connect Heroku".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Heroku" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Heroku as Connected with your account name. Ask the AI a question about your Heroku data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: The API key was regenerated or the authorization was revoked.

Fix: Reveal the current key or create a new authorization.

### 403 Forbidden

Cause: The authorization has a limited scope (identity or read).

Fix: Create one with heroku authorizations:create -s global.

### 429 Too Many Requests

Cause: Heroku rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/heroku/