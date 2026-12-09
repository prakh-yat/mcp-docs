# Linear setup for Awwtomation

You paste one value into Awwtomation: a Linear personal API key beginning with lin_api_, shown exactly once when you create it.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.linear.app/graphql
- Credentials screen: https://linear.app/settings/account/security
- Provider docs: https://linear.app/developers/graphql

## What you need

- A Linear workspace you are a member of
- Permission to create personal API keys. A workspace admin can switch this off for Members under Settings, Administration, API, Member API keys.
- Membership of the teams whose issues you want the MCP to reach

## Get your Linear credentials

### 1. Open Security & access in your account settings

Press `G` then `S`, or click your workspace name and choose Settings. Under Account, click Security & access and scroll to Personal API keys.

Screen: https://linear.app/settings/account/security

### 2. Create a new API key

Click New API key and enter a label such as `Awwtomation`. Choose Full access or tick individual permissions, set team access, then click Create.

Screen: https://linear.app/settings/account/security

### 3. Copy the key while it is on screen

Click Copy in the dialog. The value starts with `lin_api_` and Linear does not show it again.

Screen: https://linear.app/settings/account/security

### 4. Paste the key into Awwtomation

In Awwtomation, paste the value into API key and click Save.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Linear, open Settings → Security & access → "New API key", give it a label, create it, and paste it here. Stored encrypted; used server-side only. The key inherits your workspace permissions and doesn't expire until you revoke it.

## Connect in Awwtomation

- Open Marketplace, pick Linear, then follow "Connect Linear".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Linear" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Linear connection as Connected and an issue-listing tool returns real issue identifiers such as ENG-142 from the teams the key can reach.

## Troubleshooting

### 401 `Authentication required, not authenticated`

Cause: The key was sent with a `Bearer ` prefix, or was pasted incomplete.

Fix: Paste the raw `lin_api_` value with no prefix and no surrounding whitespace. Linear expects the bare key in the `Authorization` header and Awwtomation sends it that way.

### There is no New API key button

Cause: A workspace admin has restricted personal API key creation under Settings, Administration, API, Member API keys.

Fix: Ask an admin to allow key creation for Members, or to issue a key on your behalf.

### You are on a page that only lists OAuth applications

Cause: You opened the workspace-wide **API** page under **Administration**, which controls who may create keys.

Fix: Go to **Account**, **Security & access** instead. Personal keys live there.

### Reads work but creating an issue fails with an access error

Cause: The key was created with Read-only permissions, or scoped to a team that does not contain the target issue.

Fix: Create a replacement key with Write or Full access and, if needed, All teams.

### 429 Too Many Requests

Cause: You crossed the hourly request or GraphQL complexity budget. Quotas are per user and shared across all of that user's keys.

Fix: Back off until the rolling hour clears, then request fewer fields or smaller pages per query.

### The key was lost before copying

Cause: Linear displays a key only at creation time.

Fix: Delete the key from **Security & access** and create a new one.

---

Source: https://www.docs.awwtomation.com/docs/integrations/linear/