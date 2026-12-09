# Teamtailor setup for Awwtomation

An API key from Settings, Integrations, API keys in Teamtailor, with Admin scope.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.teamtailor.com/v1
- Credentials screen: https://app.teamtailor.com
- Provider docs: https://docs.teamtailor.com/

## What you need

- A Teamtailor admin account

## Get your Teamtailor credentials

### 1. Get the api key

In Teamtailor open Settings → Integrations → API keys → New API key. Choose the Admin scope (Public keys only see published jobs) and Read or Read and write, then copy it.

Screen: https://docs.teamtailor.com/

### 2. Get the data region

Pick the region your Teamtailor address is in.

### 3. Paste it into Awwtomation

In Awwtomation, open the Teamtailor connector, fill in the fields and click Connect. Awwtomation checks the connection with Teamtailor straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Teamtailor open Settings → Integrations → API keys → New API key. Choose the Admin scope (Public keys only see published jobs) and Read or Read and write, then copy it. Stored encrypted and used server-side only.
- Data region (region) [required]: Pick the region your Teamtailor address is in.

## Connect in Awwtomation

- Open Marketplace, pick Teamtailor, then follow "Connect Teamtailor".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Teamtailor" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Teamtailor as Connected with your account name. Ask the AI a question about your Teamtailor data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: The key is wrong or the region does not match your account (North America uses app.na.teamtailor.com).

Fix: Pick the region that matches your Teamtailor address.

### 403 or missing records

Cause: The key has Public scope.

Fix: Create an Admin key.

### 429 Too Many Requests

Cause: Teamtailor rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/teamtailor/