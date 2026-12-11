# Veeqo setup for Awwtomation

An API key made on a user in your Veeqo account. Some accounts need Veeqo support to turn API keys on first.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://app.veeqo.com/employees
- Provider docs: https://help.veeqo.com/en/articles/3826041-api-key

## Approval required before this works

Some Veeqo accounts have API access switched off. If the API key section is missing from your user page in Veeqo, Veeqo support has to turn API access on first. Once it is on, you make the key yourself.

- Typical wait: Veeqo publishes none. It is usually a short support conversation. If you can already see the API key section, there is no wait.
- Cost: No fee for API access. Veeqo itself is free for Amazon sellers.
- Blocked until approved: The whole connection, since the key is made on a Veeqo user page.
- Works meanwhile: Ask a Veeqo admin whether the API key section shows under Settings, Users, your user.

## What you need

- A Veeqo account where you can manage users (Settings, Users)
- API keys turned on for the account. If the API key section is missing on the user page, ask Veeqo support (helpme@support.veeqo.com or the chat in the Veeqo app) to turn it on
- A payment method in Veeqo, only if you want your AI to buy shipping labels

## Get your Veeqo credentials

### 1. Open your users

Sign in to Veeqo at app.veeqo.com. Open Settings, then Users. Veeqo suggests a separate user for each integration so its activity is easy to follow: select Add New User to make one, or use an existing user. The key acts as that user, with that user's permissions.

Screen: https://app.veeqo.com/employees

### 2. Generate the API key

Select Edit next to the user and scroll to the API key section. Select Generate API Key (or Regenerate API Key if one exists, which stops the old key working). Copy the key from the popup, then select I've copied my key. Veeqo shows it only once. No API key section? Ask Veeqo support to turn on API access for your account, then come back to this step.

Screen: https://help.veeqo.com/en/articles/3826041-api-key

### 3. Paste it into Awwtomation

In Awwtomation, open the Veeqo connector, paste the key into API key and click Connect. Awwtomation checks the connection with Veeqo straight away and shows your company name. Connections start read-only; allow write actions only if you want your AI to change orders and stock or buy labels, which are charged to your Veeqo account.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Veeqo open Settings, then Users. Select Edit on a user (Veeqo suggests a separate user for each integration), scroll to the API key section and select Generate API key. It is shown once. No API key section? Ask Veeqo support to turn on API access. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Veeqo, then follow "Connect Veeqo".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Veeqo" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Veeqo as Connected with your company name. Ask the AI for your orders waiting to ship to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Veeqo did not accept the key: it was regenerated, copied incompletely, or API access is not turned on for the account.

Fix: Generate a new key under Settings, Users, Edit, API key and reconnect. If there is no API key section, ask Veeqo support to turn on API access.

### 403 Forbidden

Cause: Veeqo accepted the key but the user's role or the plan does not allow the call. Suppliers, purchase orders and stock updates need a paid plan; Rate Shopping is for US accounts.

Fix: Make the key on a user with an admin role, or check the Veeqo plan, then reconnect.

### 429 Too Many Requests

Cause: Veeqo allows about 5 requests a second, with short bursts up to 100.

Fix: Wait a few seconds and try again.

### No API key section on the user page

Cause: API keys are not turned on for this Veeqo account.

Fix: Contact Veeqo support at helpme@support.veeqo.com or through the chat in the Veeqo app and ask for API access.

---

Source: https://docs.awwtomation.com/docs/integrations/veeqo/