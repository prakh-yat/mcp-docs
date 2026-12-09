# eDesk setup for Awwtomation

An eDesk API token generated at dashboard.edesk.com/api-token.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.edesk.com/v1
- Credentials screen: https://dashboard.edesk.com/api-token
- Provider docs: https://developers.edesk.com/reference/authentication

## What you need

- An eDesk account
- An eDesk user allowed to generate API tokens

## Get your eDesk credentials

### 1. Open the API token page

Sign in to eDesk and open `dashboard.edesk.com/api-token`.

Screen: https://dashboard.edesk.com/api-token

### 2. Generate and copy a token

Generate a token and copy it. Treat it like a password.

Screen: https://dashboard.edesk.com/api-token

### 3. Paste it into Awwtomation

In Awwtomation, open the eDesk connector, paste the token into API token and click Connect.

## Fields Awwtomation asks for

- API token (apiToken) [required]: Sign in to eDesk and open dashboard.edesk.com/api-token, then generate and copy a token. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick eDesk, then follow "Connect eDesk".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect eDesk" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows eDesk as Connected with your account name. Asking for open tickets returns them.

## Troubleshooting

### 401 Unauthorized

Cause: The token was revoked or copied incompletely.

Fix: Generate a new token at dashboard.edesk.com/api-token.

### Reply refused by the marketplace

Cause: Amazon and eBay reject links, attachments or certain wording.

Fix: Send plain text without links, or check the channel's messaging rules.

---

Source: https://docs.awwtomation.com/docs/integrations/edesk/