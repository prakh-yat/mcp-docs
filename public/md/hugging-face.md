# Hugging Face setup for Awwtomation

A user access token from your Hugging Face account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://huggingface.co/docs/hub/security-tokens
- Provider docs: https://huggingface.co/docs/hub/security-tokens

## What you need

- A Hugging Face account that can create API credentials

## Get your Hugging Face credentials

### 1. Get the user access token

On huggingface.co open your profile menu, then Settings, Access Tokens, and select Create new token. Pick Write (or Fine-grained, and tick the repos and Inference Providers permission you want). Copy it right away: it is shown only once. Stored encrypted and used only on our servers.

Screen: https://huggingface.co/docs/hub/security-tokens

### 2. Paste it into Awwtomation

In Awwtomation, open the Hugging Face connector, fill in the field and click Connect. Awwtomation checks the connection with Hugging Face straight away.

## Fields Awwtomation asks for

- User Access Token (token) [required]: On huggingface.co open your profile menu, then Settings, Access Tokens, and select Create new token. Pick Write (or Fine-grained, and tick the repos and Inference Providers permission you want). Copy it right away: it is shown only once. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Hugging Face, then follow "Connect Hugging Face".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Hugging Face" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Hugging Face as Connected with your account name. Ask the AI a question about your Hugging Face data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Hugging Face did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Hugging Face and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Hugging Face rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/hugging-face/