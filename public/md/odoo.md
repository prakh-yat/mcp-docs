# Odoo setup for Awwtomation

Your Odoo address, database name, login email and an API key from My Profile, Account Security.

- Auth: API credentials
- Setup time: 5 min
- API base URL: https://<your-odoo>/jsonrpc
- Credentials screen: https://www.odoo.com/web/login
- Provider docs: https://www.odoo.com/documentation/18.0/developer/reference/external_api.html

## What you need

- Odoo 14 or later; Odoo Online needs the Custom plan for API access

## Get your Odoo credentials

### 1. Get the odoo address

The address you sign in to Odoo at.

Screen: https://www.odoo.com/documentation/18.0/developer/reference/external_api.html

### 2. Database (optional)

Leave blank on Odoo Online (it matches your subdomain). For Odoo.sh or self-hosted, it is shown on the database selector (/web/database/selector) or in Settings → About (activate developer mode).

### 3. Get the login email

The email (login) of the Odoo user the AI acts as.

### 4. Get the api key

In Odoo open your avatar → My Profile → Account Security → New API Key, confirm your password, name it, and copy it (it is shown once).

### 5. Paste it into Awwtomation

In Awwtomation, open the Odoo connector, fill in the fields and click Connect. Awwtomation checks the connection with Odoo straight away.

## Fields Awwtomation asks for

- Odoo address (url) [required]: The address you sign in to Odoo at.
- Database (db): Leave blank on Odoo Online (it matches your subdomain). For Odoo.sh or self-hosted, it is shown on the database selector (/web/database/selector) or in Settings → About (activate developer mode).
- Login email (login) [required]: The email (login) of the Odoo user the AI acts as.
- API key (apiKey) [required]: In Odoo open your avatar → My Profile → Account Security → New API Key, confirm your password, name it, and copy it (it is shown once). Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Odoo, then follow "Connect Odoo".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Odoo" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Odoo as Connected with your account name. Ask the AI a question about your Odoo data to try it.

## Troubleshooting

### Access Denied

Cause: Wrong database, login or API key.

Fix: Check the database on /web/database/selector and create a new API key.

### AccessError

Cause: The user lacks rights on that model.

Fix: Give the Odoo user the needed access rights.

### Invalid field

Cause: The field name is not on that model.

Fix: Ask the AI to read the model's fields first.

### 401 Unauthorized

Cause: Odoo did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Odoo and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

---

Source: https://docs.awwtomation.com/docs/integrations/odoo/