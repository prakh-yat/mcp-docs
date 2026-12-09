# DigitalOcean setup for Awwtomation

A personal access token you generate in the DigitalOcean control panel under API, Tokens.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.digitalocean.com/v2
- Credentials screen: https://cloud.digitalocean.com/account/api/tokens
- Provider docs: https://docs.digitalocean.com/reference/api/create-personal-access-token/

## What you need

- A DigitalOcean account or team member who can create tokens

## Get your DigitalOcean credentials

### 1. Open API, then Tokens

In the control panel click API in the left menu. On Tokens, click Generate New Token.

Screen: https://cloud.digitalocean.com/account/api/tokens

### 2. Choose access and copy the token

Name it Awwtomation, pick an expiry, and choose Read Only for reporting or Full Access (or custom scopes) if the AI should make changes. Generate it and copy it: it is shown once.

### 3. Paste it into Awwtomation

In Awwtomation, open the DigitalOcean connector, paste the token and click Connect.

## Fields Awwtomation asks for

- Personal access token (token) [required]: In the DigitalOcean control panel open API → Tokens → Generate New Token, choose its expiry and Read Only, Full Access or custom scopes, and copy it (it is shown once). Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick DigitalOcean, then follow "Connect DigitalOcean".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect DigitalOcean" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows DigitalOcean as Connected with your team and email. Asking for your Droplets lists them.

## Troubleshooting

### 401 Unable to authenticate you

Cause: The token expired or was deleted.

Fix: Generate a new token under API, Tokens.

### 403 on a change

Cause: The token is read-only or lacks that scope.

Fix: Generate a token with Full Access or the needed scope.

### 429 Too Many Requests

Cause: DigitalOcean allows 5,000 requests an hour and 250 a minute per token.

Fix: Wait, and page with per_page up to 200.

---

Source: https://docs.awwtomation.com/docs/integrations/digitalocean/