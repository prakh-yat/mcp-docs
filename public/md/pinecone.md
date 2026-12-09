# Pinecone setup for Awwtomation

A api key from your Pinecone account.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://docs.pinecone.io/admin/projects/manage-api-keys
- Provider docs: https://docs.pinecone.io/admin/projects/manage-api-keys

## What you need

- A Pinecone account that can create API credentials

## Get your Pinecone credentials

### 1. Get the api key

In the Pinecone console, open your project, then API keys, and select + API key. Give it a name, keep the permissions on All, select Create key and copy it right away: it is shown only once. Stored encrypted and used only on our servers.

Screen: https://docs.pinecone.io/admin/projects/manage-api-keys

### 2. Service account client id (optional)

Optional, for admin tools (projects, API keys, users, service accounts, cost exports). In the Pinecone console open Settings, Access, Service accounts, create one with the organization role it needs, add it to the project, and copy its client id.

### 3. Service account client secret (optional)

The client secret shown once when the service account is created or its secret is rotated.

### 4. Paste it into Awwtomation

In Awwtomation, open the Pinecone connector, fill in the fields and click Connect. Awwtomation checks the connection with Pinecone straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Pinecone console, open your project, then API keys, and select + API key. Give it a name, keep the permissions on All, select Create key and copy it right away: it is shown only once. Stored encrypted and used only on our servers.
- Service account client id (clientId): Optional, for admin tools (projects, API keys, users, service accounts, cost exports). In the Pinecone console open Settings, Access, Service accounts, create one with the organization role it needs, add it to the project, and copy its client id.
- Service account client secret (clientSecret): The client secret shown once when the service account is created or its secret is rotated.

## Connect in Awwtomation

- Open Marketplace, pick Pinecone, then follow "Connect Pinecone".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Pinecone" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Pinecone as Connected with your account name. Ask the AI a question about your Pinecone data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Pinecone did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Pinecone and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Pinecone rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/pinecone/