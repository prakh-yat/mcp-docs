# Freshservice setup for Awwtomation

Your Freshservice address and your personal API key from Profile settings.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://{domain}.freshservice.com/api/v2
- Credentials screen: https://support.freshservice.com
- Provider docs: https://api.freshservice.com/#authentication

## What you need

- A Freshservice agent account. The connection acts with that agent's role, so use an agent who can see what you want the AI to reach.

## Get your Freshservice credentials

### 1. Open Profile settings

Sign in to your helpdesk, click your profile picture in the top right and choose Profile settings.

Screen: https://support.freshservice.com

### 2. Copy your API key

Your API key is on the right, below Change password. Copy it.

### 3. Paste the address and key into Awwtomation

In Awwtomation, open the Freshservice connector. Enter your helpdesk address (for example `acme.freshservice.com`) and the API key, then click Connect.

## Fields Awwtomation asks for

- Helpdesk address (domain) [required]: The address you sign in to Freshservice at, or just its first part (acme).
- API key (apiKey) [required]: In Freshservice click your profile picture → Profile settings; the API key is on the right, below Change password (you may need to reveal it). The connection acts with that agent's permissions. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Freshservice, then follow "Connect Freshservice".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Freshservice" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Freshservice as Connected with your helpdesk address and agent name. Asking for open urgent tickets lists them.

## Troubleshooting

### 401 Unauthorized

Cause: The key is wrong or the agent was deactivated.

Fix: Copy the key again from Profile settings, or use an active agent's key.

### 403 Forbidden on some tools

Cause: The agent's role cannot see that module.

Fix: Connect with an agent whose role covers it, or ask an admin to extend the role.

### 429 Too Many Requests

Cause: Freshservice limits calls per minute by plan.

Fix: Wait a minute; use filters and per_page up to 100 instead of many small calls.

---

Source: https://docs.awwtomation.com/docs/integrations/freshservice/