# Kling AI setup for Awwtomation

A sign-in from your Kling AI account.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://kling.ai/document-api/api/get-started/authentication
- Provider docs: https://kling.ai/document-api/api/get-started/authentication

## What you need

- A Kling AI account that can create API credentials

## Get your Kling AI credentials

### 1. API key (optional)

In the Kling AI console (kling.ai/dev) open Developer Platform, then API Keys, and choose + Create a new API Key. Copy it right away: it is shown only once. Have only an older Access Key and Secret Key? Leave this empty and fill them in under More options. Stored encrypted and used only on our servers.

Screen: https://kling.ai/document-api/api/get-started/authentication

### 2. Access Key (older keys) (optional)

Only if you use the older Access Key and Secret Key pair from the Kling AI console instead of an API key. With this pair only the tools that pick the model with model_name work; Kling 4.0 and the other model-version tools need an API key.

### 3. Secret Key (older keys) (optional)

The Secret Key shown with the Access Key above. It signs a short-lived token for each request and is never sent itself.

### 4. Region (optional)

Leave on Detect. Keys made on klingai.com use the global host; keys made on the China platform use the Beijing host. Detect tries both.

### 5. Paste it into Awwtomation

In Awwtomation, open the Kling AI connector, fill in the fields and click Connect. Awwtomation checks the connection with Kling AI straight away.

## Fields Awwtomation asks for

- API key (apiKey): In the Kling AI console (kling.ai/dev) open Developer Platform, then API Keys, and choose + Create a new API Key. Copy it right away: it is shown only once. Have only an older Access Key and Secret Key? Leave this empty and fill them in under More options. Stored encrypted and used only on our servers.
- Access Key (older keys) (accessKey): Only if you use the older Access Key and Secret Key pair from the Kling AI console instead of an API key. With this pair only the tools that pick the model with model_name work; Kling 4.0 and the other model-version tools need an API key.
- Secret Key (older keys) (secretKey): The Secret Key shown with the Access Key above. It signs a short-lived token for each request and is never sent itself.
- Region (region): Leave on Detect. Keys made on klingai.com use the global host; keys made on the China platform use the Beijing host. Detect tries both.

## Connect in Awwtomation

- Open Marketplace, pick Kling AI, then follow "Connect Kling AI".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Kling AI" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Kling AI as Connected with your account name. Ask the AI a question about your Kling AI data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Kling AI did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Kling AI and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Kling AI rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/kling-ai/