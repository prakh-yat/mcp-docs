# Black Forest Labs (FLUX) setup for Awwtomation

A api key from your Black Forest Labs (FLUX) account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.bfl.ai/account_management/organizations_projects
- Provider docs: https://docs.bfl.ai/account_management/organizations_projects

## What you need

- A Black Forest Labs (FLUX) account that can create API credentials

## Get your Black Forest Labs (FLUX) credentials

### 1. Get the api key

In the BFL dashboard (dashboard.bfl.ai) open your project, then API, Keys in the sidebar, and choose Add Key. Copy it right away: it is shown only once. Stored encrypted and used only on our servers.

Screen: https://docs.bfl.ai/account_management/organizations_projects

### 2. Region (optional)

Leave on Global. Choose EU only or US only if your images must be processed inside that region. The same key works for all three.

### 3. Paste it into Awwtomation

In Awwtomation, open the Black Forest Labs (FLUX) connector, fill in the fields and click Connect. Awwtomation checks the connection with Black Forest Labs (FLUX) straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the BFL dashboard (dashboard.bfl.ai) open your project, then API, Keys in the sidebar, and choose Add Key. Copy it right away: it is shown only once. Stored encrypted and used only on our servers.
- Region (region): Leave on Global. Choose EU only or US only if your images must be processed inside that region. The same key works for all three.

## Connect in Awwtomation

- Open Marketplace, pick Black Forest Labs (FLUX), then follow "Connect Black Forest Labs (FLUX)".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Black Forest Labs (FLUX)" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Black Forest Labs (FLUX) as Connected with your account name. Ask the AI a question about your Black Forest Labs (FLUX) data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Black Forest Labs (FLUX) did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Black Forest Labs (FLUX) and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Black Forest Labs (FLUX) rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/black-forest-labs/