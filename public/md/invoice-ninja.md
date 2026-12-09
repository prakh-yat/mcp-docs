# Invoice Ninja setup for Awwtomation

An API token from Settings, Account Management, API Tokens, plus your Invoice Ninja address if self-hosted.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://invoicing.co/api/v1
- Credentials screen: https://app.invoicing.co/#/settings/account_management
- Provider docs: https://invoiceninja.github.io/en/api-tokens

## What you need

- Invoice Ninja v5, hosted on invoicing.co (Pro or Enterprise plan) or self-hosted

## Get your Invoice Ninja credentials

### 1. Get the api token

In Invoice Ninja open Settings → Account Management → API Tokens → New Token, and copy it. The hosted service needs the Pro or Enterprise plan for API access.

Screen: https://invoiceninja.github.io/en/api-tokens

### 2. Invoice Ninja address (optional)

Leave blank for the hosted service. For a self-hosted install, enter its address, e.g. https://invoices.example.com.

### 3. Paste it into Awwtomation

In Awwtomation, open the Invoice Ninja connector, fill in the fields and click Connect. Awwtomation checks the connection with Invoice Ninja straight away.

## Fields Awwtomation asks for

- API token (apiToken) [required]: In Invoice Ninja open Settings → Account Management → API Tokens → New Token, and copy it. The hosted service needs the Pro or Enterprise plan for API access. Stored encrypted and used server-side only.
- Invoice Ninja address (url): Leave blank for the hosted service. For a self-hosted install, enter its address, e.g. https://invoices.example.com.

## Connect in Awwtomation

- Open Marketplace, pick Invoice Ninja, then follow "Connect Invoice Ninja".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Invoice Ninja" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Invoice Ninja as Connected with your account name. Ask the AI a question about your Invoice Ninja data to try it.

## Troubleshooting

### 401 or 403

Cause: The token was deleted, or the hosted plan has no API access.

Fix: Create a new token; on invoicing.co upgrade to Pro or Enterprise.

### Not found at that address

Cause: The self-hosted address is wrong or includes a page path.

Fix: Enter the address you sign in at, without /login or /dashboard.

### 429 Too Many Requests

Cause: Invoice Ninja rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/invoice-ninja/