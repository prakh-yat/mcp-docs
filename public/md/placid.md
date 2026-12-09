# Placid setup for Awwtomation

You paste one value into Awwtomation: a Placid API token, from the API Tokens page of the project you want to connect.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.placid.app/api/rest
- Credentials screen: https://placid.app/app/projects
- Provider docs: https://placid.app/docs/2.0/rest/authentication

## What you need

- A Placid account. You can sign up with no credit card and get a few free credits
- A Placid project with the API integration. Create an API project, or add the integration to an existing one
- At least one template with dynamic layers, so your AI has something to fill
- Enough credits for what you plan to run: an image costs 1 credit (more above a 4000 px canvas), a PDF page 2 and ten seconds of video 10

## Get your Placid credentials

### 1. Sign in to Placid and open your projects

Sign in at placid.app/login and open the Projects overview. Choose the project whose templates your AI should use. A token reaches only its own project, so pick the right one now; you can connect another project later with its own token.

Screen: https://placid.app/app/projects

### 2. Open API Tokens

In the project, click API Tokens in the left menu. If the project has no such page, add the API integration to the project first, or create a new API project. Placid tokens have no permission options: a token can do everything in its project.

Screen: https://placid.app/app/projects

### 3. Paste the token into Awwtomation

In Awwtomation, paste the token into API token and connect. Awwtomation checks it by reading the project's templates from Placid. New connections start read-only, so your AI can browse templates but cannot generate anything or spend credits until an owner or admin allows write actions.

## Fields Awwtomation asks for

- API token (apiToken) [required]: In Placid open your project, then API Tokens in the left menu, and copy the token. Each token belongs to one project. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Placid, then follow "Connect Placid".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Placid" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Placid connection Verified and labels it with the name of a template from that project, since Placid's API does not report a project name. Asking the AI to list your templates returns them with their uuids and layers.

## Troubleshooting

### "Placid did not accept this API token..."

Cause: The token was copied incompletely or has been changed, or the project has no API integration.

Fix: Open the project in Placid, then **API Tokens**, copy the token again and paste only the token. If the page is missing, add the API integration to the project first.

### "That is an Editor SDK token..."

Cause: A signed token for the Placid Editor SDK was pasted. It starts with eyJ and is made for embedding the editor.

Fix: Paste the token from the project's **API Tokens** page instead.

### The AI cannot find a template or gets a 404

Cause: The template belongs to another project. A token only reaches its own project.

Fix: Connect that project with its own token, or move the template to the connected project.

### "has no dynamic layer named..."

Cause: The layer name does not match the template, or the layer is not marked dynamic in the Placid editor. Nothing is generated and no credits are spent.

Fix: The message lists the template's layers. Use one of those names, or mark the layer as dynamic in the editor.

### A file finishes with status error and MEDIA_DOWNLOAD_FAILED

Cause: Placid could not download a link in a layer, usually because it is not public.

Fix: Use a public link to the file, or ask the AI to store the file first with upload_media and use the link it returns.

### Tools fail with 429

Cause: Placid allows 60 requests per minute, and 10 simultaneous images with create_now.

Fix: Wait a minute and try again. Ask Placid's support if you need a higher limit.

---

Source: https://www.docs.awwtomation.com/docs/integrations/placid/