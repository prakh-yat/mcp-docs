# Pipedrive setup for Awwtomation

You end up with your personal Pipedrive API token, copied from Settings, Personal preferences, API, plus optionally your company subdomain from the Pipedrive URL.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://{company-domain}.pipedrive.com/api/v2
- Credentials screen: https://app.pipedrive.com/settings/api
- Provider docs: https://pipedrive.readme.io/docs/core-api-concepts-authentication

## What you need

- A Pipedrive user account in the company whose data Awwtomation should see
- The "Access their own API token" permission enabled for your permission set, under Settings, Manage users, Permission sets, Tools and setup
- Awareness that the token inherits your own visibility. Awwtomation sees exactly the deals, contacts and pipelines you can see

## Get your Pipedrive credentials

### 1. Open your Pipedrive settings

Sign in at app.pipedrive.com, click your account name in the top-right corner and choose Company settings.

Screen: https://app.pipedrive.com

### 2. Go to Personal preferences → API

In the settings sidebar open Personal preferences and click API. The direct link is app.pipedrive.com/settings/api.

Screen: https://app.pipedrive.com/settings/api

### 3. Copy the token

Click Copy next to Your personal API token. Do not click Generate new token unless you are ready to update every integration using the old one.

Screen: https://app.pipedrive.com/settings/api

### 4. Note your company domain

Read the subdomain from your browser address bar at https://your-company.pipedrive.com. Copy just the subdomain, for example `acme-sales`.

### 5. Paste the values into Awwtomation

Paste the token into Awwtomation's API token field. Leave Company domain blank, or paste the subdomain from the previous step.

## Fields Awwtomation asks for

- API token (apiToken) [required]: In Pipedrive: click your profile (top-right) → Company settings → Personal preferences → API → copy your personal API token (or Settings → search "API"). The token is tied to your user and company. Stored encrypted.
- Company domain (optional) (companyDomain): The subdomain in your Pipedrive URL: https://<your-company>.pipedrive.com. Leave blank and we'll detect it automatically from your token. You can paste the full URL; we'll extract the subdomain.

## Connect in Awwtomation

- Open Marketplace, pick Pipedrive, then follow "Connect Pipedrive".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Pipedrive" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the connection as Connected and reports your Pipedrive company name. Asking for your pipelines or open deals returns real records from that account.

## Troubleshooting

### 401 Unauthorized

Cause: The token was mistyped or truncated, or it was regenerated in Pipedrive after you connected.

Fix: Re-copy the current token from Settings, Personal preferences, API and paste it into Awwtomation again.

### The API page is not in Personal preferences

Cause: Your permission set does not allow access to your own API token.

Fix: Ask an admin to open Settings, Manage users, Permission sets, select your set and tick "Access their own API token" under Tools and setup.

### Requests hit the wrong company

Cause: You belong to several Pipedrive companies and pasted a token from a different one, or typed the wrong subdomain.

Fix: Leave Company domain blank so Awwtomation resolves it from the token, or copy the subdomain exactly from the browser URL while logged in to the right company.

### An integration suddenly stopped working

Cause: The token was regenerated. Only one token is active per user at a time.

Fix: Copy the new token into every integration, including Awwtomation.

### 429 Too Many Requests

Cause: You exceeded the short burst window or exhausted the daily token budget for your plan and seat count.

Fix: Space out requests and retry. Heavy usage may need a higher Pipedrive plan or more seats, which raises the daily budget.

---

Source: https://www.docs.awwtomation.com/docs/integrations/pipedrive/