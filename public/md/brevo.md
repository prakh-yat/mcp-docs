# Brevo setup for Awwtomation

One Brevo v3 API key beginning with xkeysib- that you paste into Awwtomation's API key field.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.brevo.com/v3
- Credentials screen: https://app.brevo.com/settings/keys/api
- Provider docs: https://developers.brevo.com/docs/api-key-authentication

## What you need

- A Brevo account on any plan, including the free tier
- A user who can open the account dropdown and reach SMTP & API settings, so an owner or an admin
- SMS, WhatsApp and Sales platform endpoints only answer if your plan includes those products

## Get your Brevo credentials

### 1. Open the account menu

Sign in at app.brevo.com and click your account name in the top-right corner. Choose SMTP & API from the dropdown.

Screen: https://app.brevo.com/settings/keys/api

### 2. Open the API Keys & MCP tab

On the SMTP & API page, select the API Keys & MCP tab.

Screen: https://app.brevo.com/settings/keys/api

### 3. Generate a new API key

Click Generate a new API key, type `Awwtomation` into the name field, set Expiry to No expiration, then click Generate.

Screen: https://app.brevo.com/settings/keys/api

### 4. Copy the key into Awwtomation

Copy the key from the dialog before you close it. Paste it into Awwtomation's API key field and save the connection.

## Fields Awwtomation asks for

- API key (apiKey) [required]: Brevo dashboard → click your account name (top right) → SMTP & API → API Keys → Generate a new API key. It starts with "xkeysib-". Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Brevo, then follow "Connect Brevo".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Brevo" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

The Brevo connector in Awwtomation flips to Connected and the connection card names your Brevo account. Asking for your contact lists returns the lists that exist in Brevo.

## Troubleshooting

### 401 Unauthorized

Cause: The key was deleted, expired or regenerated in Brevo, or a stray space or line break was pasted with it.

Fix: Generate a fresh key on the API keys tab and paste it again with no surrounding whitespace.

### 403 Forbidden on some tools only

Cause: Your Brevo plan does not include that product, for example SMS or the Sales platform.

Fix: Upgrade the plan or avoid those tools. The key itself is fine if contacts and email calls succeed.

### 429 Too Many Requests

Cause: You crossed Brevo's per-endpoint rate limit. Most non-sending endpoints are capped per hour rather than per second.

Fix: Slow the calls down, or move to a Professional or Enterprise plan, which doubles the allowance.

### You closed the dialog before copying

Cause: Brevo never redisplays a key. The list only shows the last few characters.

Fix: Delete the half-created key and click Generate a new API key again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/brevo/