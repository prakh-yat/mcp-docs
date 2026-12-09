# FullStory setup for Awwtomation

You paste one value into Awwtomation: a FullStory API key, made under Settings, then Integrations, then API Keys. Awwtomation reads your organization and the key's level from it. A key belongs to one organization, and FullStory shows it only once.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.fullstory.com
- Credentials screen: https://app.fullstory.com
- Provider docs: https://developer.fullstory.com/server/authentication/

## What you need

- A FullStory account
- An Admin role to make an Admin key, or an Architect role to make an Architect key. A Standard role can make a Standard key
- For metrics, funnels and session review: StoryAI turned on by an Admin

## Get your FullStory credentials

### 1. Open the API Keys page

Sign in to FullStory. If you normally sign in at app.eu1.fullstory.com, use that address. Open Settings, then Integrations, then API Keys.

Screen: https://app.fullstory.com

### 2. Create a key

Click Create key and enter a name such as `Awwtomation`. Choose a Permission level. Admin lets every tool work. Architect reads user details, session events and exports, and needs an Enterprise plan. Standard sends data and lists sessions. You can only choose your own level or lower. Save the key.

Screen: https://developer.fullstory.com/server/authentication/

### 3. Copy the key

FullStory shows the key only once, so copy it now. It starts with your data center, like `na1.` or `eu1.`.

Screen: https://developer.fullstory.com/server/authentication/

### 4. Connect in Awwtomation

Paste the key into Awwtomation's FullStory form and click Connect. That is all Awwtomation needs: it finds your organization and data center from the key.

Screen: https://developer.fullstory.com/server/authentication/

### 5. Turn on metrics and funnels (optional)

Metrics, funnels, journeys and session review come from FullStory's own AI tools. If Awwtomation says they are off, an Admin opens Settings, then Account Management, then StoryAI Features, and turns on StoryAI and the Model Context Protocol switch. Everything else works without this.

Screen: https://developer.fullstory.com/mcp/faq/

## Fields Awwtomation asks for

- API key (apiKey) [required]: In FullStory open Settings, then Integrations, then API Keys, and click Create key. FullStory shows the key once. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick FullStory, then follow "Connect FullStory".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect FullStory" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the FullStory connector as Connected, named after your organization. It reads your organization and the key's level from FullStory, then checks whether FullStory's AI tools answer. A note says when the key's level or StoryAI will limit what your AI can do, and the connection stays.

## Troubleshooting

### FullStory did not accept this API key

Cause: The key was cut short or copied with something extra, or it has been deleted.

Fix: FullStory shows a key only once, so make a new one under Settings, then Integrations, then API Keys, and paste it.

### A tool says it usually needs an Architect or Admin key

Cause: The key's level is too low for that tool.

Fix: Make a key with a higher level and connect again. Only an Admin can make an Admin key, and Architect keys need an Enterprise plan.

### Metrics are off, or no analytics tools are offered

Cause: StoryAI or its Model Context Protocol switch is off for your account.

Fix: Ask an Admin to turn both on at Settings, then Account Management, then StoryAI Features.

### An export is refused

Cause: Segment Export is an add-on on Enterprise and Advanced plans, and it needs an Architect or Admin key.

Fix: Ask FullStory about the add-on, and check the key's level.

### Session events or summaries are refused

Cause: The Sessions API is part of Anywhere: Activation and is counted against an Activation quota.

Fix: Check your FullStory plan and quota. Finding a person and listing their sessions still works.

### FullStory answers 429

Cause: Too many requests at once, or this period's server event quota is used up.

Fix: Wait and try again. Ask your AI to check the FullStory quotas to see which it is.

---

Source: https://www.docs.awwtomation.com/docs/integrations/fullstory/