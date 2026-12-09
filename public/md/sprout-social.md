# Sprout Social setup for Awwtomation

A Sprout Social API token from Settings, Global Features, API.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.sproutsocial.com
- Credentials screen: https://app.sproutsocial.com
- Provider docs: https://api.sproutsocial.com/docs/

## What you need

- A Sprout Social plan that includes API access (Advanced)
- The account owner accepts Sprout's Analytics API terms on the API page once

## Get your Sprout Social credentials

### 1. Open Settings, Global Features, API

In Sprout, open Settings, then Global Features, then API. If asked, accept Sprout's Analytics API terms of service.

Screen: https://app.sproutsocial.com

### 2. Create and copy a token

Create an API token and copy it. Treat it like a password.

Screen: https://app.sproutsocial.com

### 3. Paste it into Awwtomation

In Awwtomation, open the Sprout Social connector, paste the token into API token and click Connect.

## Fields Awwtomation asks for

- API token (apiToken) [required]: In Sprout open Settings → Global Features → API, accept the API terms if asked, then create and copy an API token. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Sprout Social, then follow "Connect Sprout Social".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Sprout Social" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Sprout Social as Connected with your account name. Asking for your profiles lists them.

## Troubleshooting

### 401 or 403

Cause: The token is wrong, the API terms were not accepted, or the plan lacks API access.

Fix: Check Settings, Global Features, API, accept the terms and create a new token.

### Empty analytics

Cause: The filter used the wrong profile ids or date format.

Fix: Use customer_profile_id values from list_profiles and ranges like reporting_period.in(2026-01-01...2026-01-31).

---

Source: https://docs.awwtomation.com/docs/integrations/sprout-social/