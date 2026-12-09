# Luma AI (Dream Machine) setup for Awwtomation

A api key from your Luma AI (Dream Machine) account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.lumalabs.ai/guides/quickstart/
- Provider docs: https://docs.lumalabs.ai/guides/quickstart/

## What you need

- A Luma AI (Dream Machine) account that can create API credentials

## Get your Luma AI (Dream Machine) credentials

### 1. Get the api key

In Luma, open Settings, then Developer (app.lumalabs.ai/settings/developer), or the developer dashboard at platform.lumalabs.ai, and choose Create API key. Copy it right away: it is shown only once. An older Dream Machine key from lumalabs.ai/dream-machine/api/keys also works, for the Dream Machine tools. Stored encrypted and used only on our servers.

Screen: https://docs.lumalabs.ai/guides/quickstart/

### 2. Admin read key (optional) (optional)

Enterprise accounts only, for team usage reports. In Developer settings an account owner chooses New Read key. It can read usage and nothing else. Leave empty if you do not need it.

### 3. Paste it into Awwtomation

In Awwtomation, open the Luma AI (Dream Machine) connector, fill in the fields and click Connect. Awwtomation checks the connection with Luma AI (Dream Machine) straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Luma, open Settings, then Developer (app.lumalabs.ai/settings/developer), or the developer dashboard at platform.lumalabs.ai, and choose Create API key. Copy it right away: it is shown only once. An older Dream Machine key from lumalabs.ai/dream-machine/api/keys also works, for the Dream Machine tools. Stored encrypted and used only on our servers.
- Admin read key (optional) (adminKey): Enterprise accounts only, for team usage reports. In Developer settings an account owner chooses New Read key. It can read usage and nothing else. Leave empty if you do not need it.

## Connect in Awwtomation

- Open Marketplace, pick Luma AI (Dream Machine), then follow "Connect Luma AI (Dream Machine)".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Luma AI (Dream Machine)" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Luma AI (Dream Machine) as Connected with your account name. Ask the AI a question about your Luma AI (Dream Machine) data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Luma AI (Dream Machine) did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Luma AI (Dream Machine) and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Luma AI (Dream Machine) rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/luma-ai/