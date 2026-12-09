# Langfuse setup for Awwtomation

A public key and secret key from your Langfuse account.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://langfuse.com/docs/api-and-data-platform/features/public-api
- Provider docs: https://langfuse.com/docs/api-and-data-platform/features/public-api

## What you need

- A Langfuse account that can create API credentials

## Get your Langfuse credentials

### 1. Get the public key

In Langfuse open your project, then Settings > API Keys > Create new API keys. Keep Full access, select Create API key, and copy the public key (pk-lf-...).

Screen: https://langfuse.com/docs/api-and-data-platform/features/public-api

### 2. Get the secret key

The secret key (sk-lf-...) from the same dialog. Langfuse shows it only once, so make a new pair if you closed it. Stored encrypted and used only on our servers.

### 3. Region (optional)

The Langfuse Cloud region your project is in, as in the address you open it at. If the keys do not work in the region chosen, the other cloud regions are tried.

### 4. Self-hosted address (optional)

Only for a self-hosted Langfuse: the public https address you open it at. Leave empty for Langfuse Cloud.

### 5. Organization public key (optional)

Only to manage projects, members, API keys and SCIM. Create one in Langfuse under Organization Settings > API Keys > Create new API keys. Leave empty for traces, prompts and datasets.

### 6. Organization secret key (optional)

The secret key of the same organization key pair.

### 7. Paste it into Awwtomation

In Awwtomation, open the Langfuse connector, fill in the fields and click Connect. Awwtomation checks the connection with Langfuse straight away.

## Fields Awwtomation asks for

- Public key (publicKey) [required]: In Langfuse open your project, then Settings > API Keys > Create new API keys. Keep Full access, select Create API key, and copy the public key (pk-lf-...).
- Secret key (secretKey) [required]: The secret key (sk-lf-...) from the same dialog. Langfuse shows it only once, so make a new pair if you closed it. Stored encrypted and used only on our servers.
- Region (region): The Langfuse Cloud region your project is in, as in the address you open it at. If the keys do not work in the region chosen, the other cloud regions are tried.
- Self-hosted address (baseUrl): Only for a self-hosted Langfuse: the public https address you open it at. Leave empty for Langfuse Cloud.
- Organization public key (orgPublicKey): Only to manage projects, members, API keys and SCIM. Create one in Langfuse under Organization Settings > API Keys > Create new API keys. Leave empty for traces, prompts and datasets.
- Organization secret key (orgSecretKey): The secret key of the same organization key pair.

## Connect in Awwtomation

- Open Marketplace, pick Langfuse, then follow "Connect Langfuse".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Langfuse" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Langfuse as Connected with your account name. Ask the AI a question about your Langfuse data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Langfuse did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Langfuse and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Langfuse rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/langfuse/