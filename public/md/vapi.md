# Vapi setup for Awwtomation

A private api key from your Vapi account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://docs.vapi.ai/security-and-privacy/api-keys
- Provider docs: https://docs.vapi.ai/security-and-privacy/api-keys

## What you need

- A Vapi account that can create API credentials

## Get your Vapi credentials

### 1. Get the private api key

In the Vapi Dashboard open Org Settings, then API Keys. Under Private API Keys select Add Key (or copy an existing one with the copy icon). Use the private key, not the public key. A private key reaches everything in the organization. Stored encrypted and used only on our servers.

Screen: https://docs.vapi.ai/security-and-privacy/api-keys

### 2. Region (optional)

Leave United States unless your organization is on Vapi's EU region (you sign in at dashboard.eu.vapi.ai).

### 3. Paste it into Awwtomation

In Awwtomation, open the Vapi connector, fill in the fields and click Connect. Awwtomation checks the connection with Vapi straight away.

## Fields Awwtomation asks for

- Private API key (apiKey) [required]: In the Vapi Dashboard open Org Settings, then API Keys. Under Private API Keys select Add Key (or copy an existing one with the copy icon). Use the private key, not the public key. A private key reaches everything in the organization. Stored encrypted and used only on our servers.
- Region (region): Leave United States unless your organization is on Vapi's EU region (you sign in at dashboard.eu.vapi.ai).

## Connect in Awwtomation

- Open Marketplace, pick Vapi, then follow "Connect Vapi".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Vapi" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Vapi as Connected with your account name. Ask the AI a question about your Vapi data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Vapi did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Vapi and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Vapi rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/vapi/