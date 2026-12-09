# Deepgram setup for Awwtomation

A api key from your Deepgram account.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://developers.deepgram.com/docs/create-additional-api-keys
- Provider docs: https://developers.deepgram.com/docs/create-additional-api-keys

## What you need

- A Deepgram account that can create API credentials

## Get your Deepgram credentials

### 1. Get the api key

In the Deepgram Console open your project, then API Keys in the left menu, and select Create a New API Key. Name it, pick a role (Member is enough to transcribe and speak; Admin or Owner also manages keys, members and billing), and copy the key right away: it is shown only once. Stored encrypted and used only on our servers.

Screen: https://developers.deepgram.com/docs/create-additional-api-keys

### 2. Data region (optional)

Where Deepgram processes your audio and text. Leave Global unless your data has to stay in one region. Your key works in every region.

### 3. Paste it into Awwtomation

In Awwtomation, open the Deepgram connector, fill in the fields and click Connect. Awwtomation checks the connection with Deepgram straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the Deepgram Console open your project, then API Keys in the left menu, and select Create a New API Key. Name it, pick a role (Member is enough to transcribe and speak; Admin or Owner also manages keys, members and billing), and copy the key right away: it is shown only once. Stored encrypted and used only on our servers.
- Data region (region): Where Deepgram processes your audio and text. Leave Global unless your data has to stay in one region. Your key works in every region.

## Connect in Awwtomation

- Open Marketplace, pick Deepgram, then follow "Connect Deepgram".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Deepgram" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Deepgram as Connected with your account name. Ask the AI a question about your Deepgram data to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Deepgram did not accept the key: it was revoked, expired or copied incompletely.

Fix: Create a new key in Deepgram and reconnect.

### 403 Forbidden

Cause: The key lacks a permission or the plan does not include API access.

Fix: Check the key's permissions and the plan, then reconnect.

### 429 Too Many Requests

Cause: Deepgram rate-limited the account.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/deepgram/