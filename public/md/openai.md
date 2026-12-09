# OpenAI setup for Awwtomation

You paste one value into Awwtomation: an OpenAI API key, which starts with sk-. An Admin key, for usage, costs and organization work, is optional.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.openai.com/v1
- Credentials screen: https://platform.openai.com/api-keys
- Provider docs: https://developers.openai.com/api/reference/overview

## What you need

- An account on the OpenAI API platform at platform.openai.com. It is separate from a ChatGPT plan, and a ChatGPT plan does not pay for API use
- API credit, if your AI will generate anything. You add it in the billing settings of the API dashboard. Connecting and listing models cost nothing
- For the optional Admin key: the Owner role in your OpenAI organization

## Get your OpenAI credentials

### 1. Open API keys in OpenAI

Sign in at platform.openai.com/api-keys, with the same login you use for ChatGPT if you have one. Check that the project shown at the top of the page is the one your AI should work in, because a key reaches one project's files, batches and vector stores.

Screen: https://platform.openai.com/api-keys

### 2. Create a secret key and copy it

Choose Create new secret key. Name it Awwtomation, pick the project, and leave Permissions on All so that read and write tools both work. Choose Read only instead if your AI should never change anything. Copy the key straight away: OpenAI shows it only once.

Screen: https://platform.openai.com/api-keys

### 3. Paste the key into Awwtomation

In Awwtomation, paste the key into API key and connect. Awwtomation checks it by listing the models it can use, which costs nothing. New connections start read-only, so your AI can list models and read files but cannot generate anything or spend credit until an owner or admin allows write actions.

### 4. Optional: add an Admin key for usage and costs

Usage, costs, projects, members and audit logs only answer to a separate Admin key, which starts with sk-admin-. If you are an organization owner, make one at platform.openai.com/settings/organization/admin-keys and paste it into Admin key under More options. Leave it out if you only want to use models and files.

Screen: https://platform.openai.com/settings/organization/admin-keys

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the OpenAI API dashboard open API keys and create a secret key. It is shown only once. Stored encrypted and used only on our servers.
- Admin key (adminKey): Only for usage, costs, projects, members and audit logs. An organization owner makes it under Organization settings, Admin keys.
- Organization ID (organizationId): Leave blank unless your key belongs to several organizations. It is on the General page of your organization settings.
- Project ID (projectId): Leave blank for a project key, which already names its project. Only useful with an older user key.
- Data region (region): eu

## Connect in Awwtomation

- Open Marketplace, pick OpenAI, then follow "Connect OpenAI".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect OpenAI" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the OpenAI connection Verified and labels it with the last four characters of your key, because no OpenAI route says who a key belongs to. Asking the AI to list the models your key can use returns real results at no cost.

## Troubleshooting

### "OpenAI did not accept this API key..."

Cause: The key was copied incompletely, has been deleted, or does not match an Organization ID or Project ID you set.

Fix: Make a new key at platform.openai.com/api-keys and copy it right away. Leave the fields under More options blank unless you need them.

### "That is not an OpenAI secret key..."

Cause: An organization ID, project ID, webhook secret or another company's key was pasted.

Fix: Paste a secret key from platform.openai.com/api-keys. It starts with sk-.

### "This call needs a normal OpenAI API key..."

Cause: The connection only has an Admin key, which works for organization routes alone.

Fix: Make a normal key at platform.openai.com/api-keys and connect OpenAI again with both.

### "This call needs an OpenAI Admin key..."

Cause: Usage, costs, projects, members and audit logs only answer to an Admin key, and this connection has none.

Fix: Have an organization owner make one at platform.openai.com/settings/organization/admin-keys, then add it under More options.

### The AI says it has no API credit

Cause: OpenAI answered 429 because the organization has no credit left. This is not a rate limit, so waiting will not help. A ChatGPT plan does not pay for API use.

Fix: Add credit in the billing settings of the API dashboard. It can take a few minutes to show.

### The AI says a spend limit was reached

Cause: A limit set on the organization or project has been reached.

Fix: An owner can raise it in the OpenAI limits or billing settings.

### The AI says it cannot generate anything

Cause: The connection is read-only, which is how every new connection starts. Generating spends credit, so it counts as a write.

Fix: Have an owner or admin allow write actions on the connection in Awwtomation.

### The key lacks a permission, or a model is refused

Cause: The key is Restricted or Read only, or the project does not allow that model.

Fix: Change the key's permissions at platform.openai.com/api-keys, and ask the AI to list the models the key can use.

### Your project uses data residency and calls are refused

Cause: OpenAI asks such projects to call a host for their region.

Fix: Connect OpenAI again and enter the region code, like eu, in Data region under More options.

### Generated audio does not play in the chat

Cause: Chat clients show images from a tool but do not play audio.

Fix: A short clip comes back as base64. A longer one is saved to your OpenAI files for seven days, and the AI gives you its file id.

---

Source: https://www.docs.awwtomation.com/docs/integrations/openai/