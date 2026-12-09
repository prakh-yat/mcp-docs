# Manychat setup for Awwtomation

The Manychat API key from Settings, API. The API is part of Manychat Pro.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.manychat.com
- Credentials screen: https://app.manychat.com
- Provider docs: https://api.manychat.com/swagger

## What you need

- A Manychat account on Pro
- Admin access to the account's Settings

## Get your Manychat credentials

### 1. Open Settings, then API

In Manychat, open Settings and choose API.

Screen: https://app.manychat.com

### 2. Generate and copy the API key

Click Generate your API Key if none is shown, then copy it.

Screen: https://app.manychat.com

### 3. Paste it into Awwtomation

In Awwtomation, open the Manychat connector, paste the key into API key and click Connect.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Manychat open Settings → API and generate or copy the API key. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Manychat, then follow "Connect Manychat".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Manychat" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Manychat as Connected with your account name. Asking for your tags or flows lists them.

## Troubleshooting

### 401 or 403

Cause: The key was regenerated, or the account is not on Pro.

Fix: Copy the current key from Settings, API and check the plan.

### Message not sent outside 24 hours

Cause: Messenger and Instagram only allow free messages within 24 hours of the subscriber's last message.

Fix: Send an automation built with an approved message tag or template instead.

---

Source: https://docs.awwtomation.com/docs/integrations/manychat/