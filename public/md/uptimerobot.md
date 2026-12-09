# UptimeRobot setup for Awwtomation

The Main API key (or Read-only API key) from Integrations & API in UptimeRobot.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.uptimerobot.com/v3
- Credentials screen: https://dashboard.uptimerobot.com/integrations
- Provider docs: https://uptimerobot.com/api/v3/

## What you need

- An UptimeRobot account

## Get your UptimeRobot credentials

### 1. Get the api key

In UptimeRobot open Integrations & API → API → Main API key (or Read-only API key) → Create, and copy it. Monitor-specific keys only see one monitor.

Screen: https://uptimerobot.com/api/v3/

### 2. Paste it into Awwtomation

In Awwtomation, open the UptimeRobot connector, fill in the field and click Connect. Awwtomation checks the connection with UptimeRobot straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In UptimeRobot open Integrations & API → API → Main API key (or Read-only API key) → Create, and copy it. Monitor-specific keys only see one monitor. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick UptimeRobot, then follow "Connect UptimeRobot".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect UptimeRobot" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows UptimeRobot as Connected with your account name. Ask the AI a question about your UptimeRobot data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: A monitor-specific key was used, or the key was reset.

Fix: Create a Main or Read-only API key.

### 429 Too Many Requests

Cause: The plan's per-minute limit was reached.

Fix: Wait a minute and retry.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

---

Source: https://docs.awwtomation.com/docs/integrations/uptimerobot/