# AssemblyAI setup for Awwtomation

A api key from your AssemblyAI account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://www.assemblyai.com/docs/getting-started/account-management
- Provider docs: https://www.assemblyai.com/docs/getting-started/account-management

## What you need

- A AssemblyAI account that can create API credentials

## Get your AssemblyAI credentials

### 1. Get the api key

In the AssemblyAI dashboard (assemblyai.com/dashboard) open Workspace, Manage, API Keys in the sidebar. Copy a key, or choose Create New API Key. A key belongs to one project. Stored encrypted and used only on our servers.

Screen: https://www.assemblyai.com/docs/getting-started/account-management

### 2. Region (optional)

Leave on Automatic: we check where your key and transcripts are. Choose EU if your audio and transcripts must stay in the European Union.

### 3. Paste it into Awwtomation

In Awwtomation, open the AssemblyAI connector, fill in the fields and click Connect. Awwtomation checks the connection with AssemblyAI straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the AssemblyAI dashboard (assemblyai.com/dashboard) open Workspace, Manage, API Keys in the sidebar. Copy a key, or choose Create New API Key. A key belongs to one project. Stored encrypted and used only on our servers.
- Region (region): Leave on Automatic: we check where your key and transcripts are. Choose EU if your audio and transcripts must stay in the European Union.

## Connect in Awwtomation

- Open Marketplace, pick AssemblyAI, then follow "Connect AssemblyAI".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect AssemblyAI" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows AssemblyAI as Connected with your account name. Ask the AI a question about your AssemblyAI data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: AssemblyAI did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in AssemblyAI and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: AssemblyAI rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/assemblyai/