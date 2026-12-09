# Instantly setup for Awwtomation

You paste one value into Awwtomation: an Instantly API v2 key with the all:all scope, shown once when you create it. An agency's admin-workspace key also reaches every client sub-workspace in its workspace group.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.instantly.ai/api/v2
- Credentials screen: https://app.instantly.ai/app/settings/integrations
- Provider docs: https://developer.instantly.ai/getting-started/getting-started

## Approval required before this works

No one reviews you, but Instantly only answers API calls for workspaces on a paid plan. Its help center states that API access is available on all Outbound plans, and a workspace without an active paid plan gets HTTP 402 on every call.

- Typical wait: None. The API answers as soon as the workspace has an active paid plan.
- Cost: Growth, the entry Outreach plan, is listed at $47/month on instantly.ai/pricing, with a lower monthly rate when billed yearly. Hypergrowth ($97/month) and Light Speed ($358/month) cost more; Enterprise is custom.
- Blocked until approved: Everything. Awwtomation's connect check reads the workspace and gets 402, and every tool call fails the same way until the workspace is on a paid plan.
- Works meanwhile: Read the API v2 documentation and plan which workspaces each Awwtomation workspace should reach. Agencies can set up the workspace group and have each client accept the invitation, so the picker lists every sub-workspace on the first connect.

## What you need

- An Instantly workspace on a paid plan. Instantly's help center says API access is available on all Outbound plans, and a workspace without an active paid plan answers API calls with HTTP 402.
- Access to the workspace's Settings, Integrations page, where API keys are created
- An API v2 key. Instantly deprecated API v1 on January 19, 2026, and v1 keys do not work with v2.
- For agencies: the admin workspace of your Instantly workspace group, if one key should reach every client. Only sub-workspaces that accepted the group invitation are listed.

## Get your Instantly credentials

### 1. Open API Keys in your Instantly settings

Sign in at app.instantly.ai and open Settings, then Integrations. In the left sidebar of the Integrations page, click API Keys. If you run a workspace group, do this while you are in the admin workspace.

Screen: https://app.instantly.ai/app/settings/integrations

### 2. Create a key with the all:all scope

Click Create API Key. Enter a name such as `Awwtomation` (the name is only for display), select the `all:all` scope, and click Create. A narrower key also connects as long as it includes `workspaces:read`, but tools outside its scopes return 403.

Screen: https://app.instantly.ai/app/settings/integrations

### 3. Copy the key while it is on screen

Copy the key as soon as Instantly displays it. Instantly shows it only once and cannot recover it, so if you close the dialog first, delete that key and create another.

Screen: https://app.instantly.ai/app/settings/integrations

### 4. Paste the key into Awwtomation and pick the workspace

In Awwtomation, paste the key into Instantly API key and click Connect Instantly. Awwtomation lists the key's own workspace plus every accepted sub-workspace in your workspace group. Tick the workspaces to connect, choose the Awwtomation workspace each one goes into, and click the Connect button under the list.

## Fields Awwtomation asks for

- Instantly API key (apiKey) [required]: Paste your API v2 key

## Connect in Awwtomation

- Open Marketplace, pick Instantly, then follow "Connect Instantly".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- After sign-in, choose the Instantly workspaces to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Instantly" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the connection Verified and labels it `Instantly · <workspace name>`. Asking the AI to list your campaigns returns your real campaign names, and the workspace tool reports the workspace's id, name and plan.

## Troubleshooting

### Instantly rejected this API key

Cause: Instantly answered 401: the key was cut short when copying, it was deleted in Instantly, or it is an old API v1 key.

Fix: Create a new key under Settings, Integrations, API Keys and paste it in full. API v1 keys never work with v2.

### This Instantly workspace has no active paid plan

Cause: Instantly answers API calls with HTTP 402 when the workspace has no active paid plan.

Fix: Upgrade the workspace to a paid plan in Instantly, then connect again.

### This API key isn't allowed to read your workspace

Cause: The key was created without workspaces:read (or a broader scope that includes it), so Awwtomation's verify call got 403.

Fix: Create a replacement key with the all:all scope, or one that at least includes workspaces:read, and reconnect.

### Some tools work but others return 403

Cause: The key's scopes do not cover those tools. For example a key without emails:create cannot send Unibox replies.

Fix: Check the scope named in the failing tool's description, then create a key with all:all and reconnect.

### The picker shows only one workspace

Cause: The key belongs to a sub-workspace rather than the admin workspace, it lacks workspace_group_members:read, or the client workspaces have not accepted the group invitation.

Fix: Create the key inside the admin workspace with all:all, make sure each client accepted the invitation, and reconnect.

### This API key can no longer act on the selected sub-workspace

Cause: The sub-workspace left or was removed from your workspace group, so Instantly refuses the x-as-workspace switch Awwtomation sends.

Fix: Re-add the sub-workspace to the group in Instantly, then reconnect Instantly in Awwtomation and pick it again.

### 429 Too Many Requests

Cause: The workspace crossed Instantly's limit of 100 requests a second or 6,000 a minute, which every key in the workspace shares. Listing Unibox emails is throttled further, to 20 requests a minute.

Fix: Wait a minute and retry. Ask the AI to filter Unibox reads (unread, received, one campaign) instead of paging through everything.

---

Source: https://www.docs.awwtomation.com/docs/integrations/instantly/