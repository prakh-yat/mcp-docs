# Mailchimp Transactional setup for Awwtomation

A Mailchimp Transactional (Mandrill) API key from Settings, SMTP & API Info.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://mandrillapp.com/api/1.3
- Credentials screen: https://mandrillapp.com/settings
- Provider docs: https://mailchimp.com/developer/transactional/guides/quick-start/

## What you need

- A Mailchimp Standard plan or higher with the Transactional Email add-on
- A verified sending domain to send from

## Get your Mailchimp Transactional credentials

### 1. Get the api key

In Mailchimp Transactional open Settings → SMTP & API Info → Add API Key, and copy it. Test keys send nothing.

Screen: https://mailchimp.com/developer/transactional/guides/quick-start/

### 2. Paste it into Awwtomation

In Awwtomation, open the Mailchimp Transactional connector, fill in the field and click Connect. Awwtomation checks the connection with Mailchimp Transactional straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Mailchimp Transactional open Settings → SMTP & API Info → Add API Key, and copy it. Test keys send nothing. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Mailchimp Transactional, then follow "Connect Mailchimp Transactional".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Mailchimp Transactional" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Mailchimp Transactional as Connected with your account name. Ask the AI a question about your Mailchimp Transactional data to try it.

## Troubleshooting

### Invalid_Key

Cause: The key was deleted, or it is a Mailchimp Marketing key instead of a Transactional one.

Fix: Create a key under Settings, SMTP & API Info in Mailchimp Transactional (mandrillapp.com).

### PaymentRequired

Cause: The Transactional add-on is missing or out of credits.

Fix: Add Transactional or buy a block of credits in Mailchimp.

### Emails rejected as unsigned

Cause: The from domain is not verified.

Fix: Verify and authenticate the domain under Settings, Domains.

### 401 Unauthorized

Cause: Mailchimp Transactional did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Mailchimp Transactional and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

---

Source: https://docs.awwtomation.com/docs/integrations/mailchimp-transactional/