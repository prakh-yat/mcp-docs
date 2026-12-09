# Jasper setup for Awwtomation

You paste one value into Awwtomation: a Jasper API key, from the API Tokens page in your workspace's settings.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.jasper.ai/v1
- Credentials screen: https://app.jasper.ai/settings/dev-tools/tokens
- Provider docs: https://developers.jasper.ai/docs/authentication

## Approval required before this works

No one reviews you, but Jasper only offers its API on the Business plan, and API access has to be on for your workspace.

- Typical wait: None if your workspace already has API access. Otherwise it depends on Jasper's sales team, because the Business plan starts with a conversation with them.
- Cost: Jasper quotes the Business plan individually, from jasper.ai/pricing. Agent runs and GEO runs can use credits on top, which sit alongside seat pricing. Awwtomation adds nothing to this.
- Blocked until approved: Everything. Without API access there are no Developer tools in Jasper's settings, so there is no key to paste.
- Works meanwhile: Read Jasper's API reference, and connect your other tools in Awwtomation. There is no sandbox or trial key to try first.

## What you need

- A Jasper workspace on the Business plan with API access. Jasper's API is not available on other plans
- The Admin or Developer role in that workspace, or someone who has it, because only they can make a key
- Credits on your Jasper plan if you will run Agents or GEO analyses
- The Image API on your plan if you want the image editing tools, and Product IQ if you want the product tools

## Get your Jasper credentials

### 1. Open API Tokens in Jasper

Sign in to Jasper and go to Settings, then Developer tools, then API Tokens. The link goes straight there. If you cannot see Developer tools, your role is not Admin or Developer, or your workspace does not have API access: ask a workspace admin, or your Jasper account team.

Screen: https://app.jasper.ai/settings/dev-tools/tokens

### 2. Make a token and copy it

Generate a new token and name it something you will recognise, like Awwtomation. Copy it straight away. Jasper's tokens have no permission options: a token can do everything in the workspace, so treat it like a password.

Screen: https://app.jasper.ai/settings/dev-tools/tokens

### 3. Paste the key into Awwtomation

In Awwtomation, paste the token into API key and connect. Awwtomation checks it by reading your brand voices from Jasper. New connections start read-only, so your AI can read your brand context, documents and GEO results and search Knowledge, but cannot generate anything until an owner or admin allows write actions.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Jasper open Settings, then Developer tools, then API Tokens, and make a token. Only an Admin or Developer can do this. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Jasper, then follow "Connect Jasper".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Jasper" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Jasper connection Verified and labels it with the email domain of your workspace, like Jasper workspace (acme.com), since Jasper's API does not report a workspace name. Asking the AI to show your brand context returns your voices, audiences and style guides.

## Troubleshooting

### "Jasper did not accept this API key..."

Cause: The key was copied incompletely, or it has been deleted.

Fix: Open API Tokens in Jasper, make a new token and paste only the token.

### "Jasper knows this key but will not let it use the API..."

Cause: The workspace does not have API access. Jasper offers the API on the Business plan.

Fix: Ask your Jasper account team to turn on API access, then try again.

### "That is an OAuth access token..."

Cause: An access token from a Jasper OAuth client was pasted. Those expire within a day.

Fix: Make a token on the API Tokens page and paste that instead.

### The AI says it cannot generate content

Cause: The connection is read-only, which is how every new connection starts.

Fix: An owner or admin turns on write actions on the Jasper connector page in Awwtomation.

### Image or product tools answer 403

Cause: The workspace does not have that feature. Images need the Image API, and products need Product IQ.

Fix: Ask your Jasper account team to add it. Everything else keeps working in the meantime.

### An Agent run stops with a message not to repeat it

Cause: The task took longer than a tool call can wait, and it may already have used credits.

Fix: Ask the AI to use run_agent_streaming, which keeps what was written so far, or give it a smaller job.

### Tools fail with 429

Cause: Jasper limits each workspace per minute: 105 for generation and Knowledge search, 200 for most reads, 60 for style guides, 30 for each image tool.

Fix: Wait a minute and try again. Your Jasper Customer Success Manager can raise the limits.

---

Source: https://www.docs.awwtomation.com/docs/integrations/jasper/