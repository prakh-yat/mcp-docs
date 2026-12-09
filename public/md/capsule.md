# Capsule CRM setup for Awwtomation

A Capsule personal access token from My Preferences, API Authentication Tokens.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.capsulecrm.com/api/v2
- Credentials screen: https://capsulecrm.com
- Provider docs: https://developer.capsulecrm.com/v2

## What you need

- A Capsule CRM account
- The Capsule user the AI should act as: the token carries that user's permissions

## Get your Capsule CRM credentials

### 1. Open My Preferences, then API Authentication Tokens

In Capsule, click your name in the top right, choose My Preferences, then API Authentication Tokens.

Screen: https://capsulecrm.com

### 2. Generate and copy a token

Click Generate New API Token, name it Awwtomation, tick the write scope if the AI should make changes, and copy the token. Capsule shows it only once.

Screen: https://capsulecrm.com

### 3. Paste it into Awwtomation

In Awwtomation, open the Capsule CRM connector, paste the token into Personal access token and click Connect.

## Fields Awwtomation asks for

- Personal access token (apiToken) [required]: In Capsule open your name (top right) → My Preferences → API Authentication Tokens and click Generate New API Token. Tick the write scope if the AI should make changes, then copy the token (shown once). Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Capsule CRM, then follow "Connect Capsule CRM".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Capsule CRM" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Capsule CRM as Connected with your account name. Asking for open opportunities lists them.

## Troubleshooting

### 401 Unauthorized

Cause: The token was revoked or copied incompletely.

Fix: Generate a new token under My Preferences, API Authentication Tokens.

### 403 on settings changes

Cause: Pipelines, boards, stages and similar need an Administrator.

Fix: Connect with an Administrator's token for setup work.

---

Source: https://docs.awwtomation.com/docs/integrations/capsule/