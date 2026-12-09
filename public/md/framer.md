# Framer setup for Awwtomation

You paste your project's URL and an API key from its settings. A key belongs to one project and acts as the person who made it, so one connection reaches one site.

- Auth: API credentials
- Setup time: 2 min
- API base URL: wss://api.framer.com/channel/headless-plugin. Framer's Server API is a WebSocket connection, not a set of web addresses. Awwtomation opens one for each call and closes it afterwards.
- Credentials screen: https://framer.com/projects
- Provider docs: https://www.framer.com/developers/server-api-quick-start

## What you need

- A Framer project you can open and edit. A key acts as you, so it can only do what you can do in that project.

## Get your Framer credentials

### 1. Copy your project's URL

Open the project in Framer and copy the address from your browser. It contains `/projects/` and looks like `https://framer.com/projects/My-Site--abc123`. The address of your published site is a different one and will not work here.

Screen: https://framer.com/projects

### 2. Create an API key

In the project, open Site Settings, or press Cmd+K and search for settings. Under General, find API Keys, create a key and copy it. A key just for Awwtomation is the safest choice, because you can delete it on its own.

Screen: https://framer.com/projects

### 3. Paste both into Awwtomation

Open Framer in Awwtomation, paste the Project URL and the API key, and connect. Awwtomation opens the project to check them and names the connection after it. New connections start read-only, and an owner or admin can allow writes.

## Fields Awwtomation asks for

- Project URL (projectUrl) [required]: Open the project in Framer and copy the address from your browser.
- API key (apiKey) [required]: Paste the key

## Connect in Awwtomation

- Open Marketplace, pick Framer, then follow "Connect Framer".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Framer" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Framer as Verified, named after your project. Ask for an overview: framer_get_site_overview answers with what is live, the pages changed since the last publish, and your CMS collections.

## Troubleshooting

### "Framer did not accept this API key for this project"

Cause: The key was copied incompletely or deleted, or it was made in a different project. A key only works for the project it was made in.

Fix: Create a new key under Site Settings, General, API Keys in this project, and paste it with this project's URL.

### "That does not look like a Framer project URL"

Cause: The address of the published site was pasted, or the project address was cut short.

Fix: Open the project in Framer and copy the whole address from your browser. It contains /projects/.

### "Framer refused the connection"

Cause: Framer turned the connection away without saying why. The URL or key may be wrong, or Framer may be busy.

Fix: Check both values and try again in a minute. If it keeps happening, create a new key.

### A tool says Framer has too many sessions open

Cause: Framer limits how many sessions a key can have open, including scripts of your own that use the same key.

Fix: Nothing was changed. Try again in a minute, and give other scripts their own key.

### A change does not show on the live site

Cause: Edits save to the project, and visitors see them only after a publish and a deploy.

Fix: Ask the AI to publish and deploy, or publish from Framer yourself.

---

Source: https://www.docs.awwtomation.com/docs/integrations/framer/