# Contentful setup for Awwtomation

You paste one value into Awwtomation: a Contentful personal access token (a CMA token starting with CFPAT-), created under Settings, CMA tokens in the Contentful web app. Then you pick the spaces to connect.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.contentful.com
- Credentials screen: https://app.contentful.com/
- Provider docs: https://www.contentful.com/developers/docs/references/authentication/

## What you need

- A Contentful account with access to at least one space. Any plan works, including the free one
- Your own Contentful role is the ceiling: the token can read and change only what you can in the web app, so ask a space admin if you need more access
- EU data residency accounts work the same way: sign in at app.eu.contentful.com and Awwtomation finds the region itself

## Get your Contentful credentials

### 1. Sign in and open a space

Sign in at app.contentful.com (EU data residency accounts use app.eu.contentful.com) and open any space with the space selector in the top left. The token you create works for every space your user can open, so any one will do.

Screen: https://app.contentful.com/

### 2. Open Settings, then CMA tokens

Click Settings and choose CMA tokens from the menu. Under Personal access tokens, click Create personal access token.

Screen: https://app.contentful.com/account/profile/cma_tokens

### 3. Name it, pick an expiry and generate

Enter a name such as Awwtomation and pick an expiry. Click Generate. When the token expires you paste a new one into Awwtomation, so a longer expiry means fewer reconnects.

Screen: https://app.contentful.com/account/profile/cma_tokens

### 4. Copy the token

Copy the token right away: Contentful shows it once. It starts with `CFPAT-`. If you lose it, revoke it and create a new one.

Screen: https://app.contentful.com/account/profile/cma_tokens

### 5. Paste it into Awwtomation and pick your spaces

In Awwtomation, paste the token into Personal access token and connect. Awwtomation lists every space your user can open: pick the ones to connect and the Awwtomation workspace each one goes into. Tools use the master environment; to use another, open More options and type its id under Environment.

## Fields Awwtomation asks for

- Personal access token (accessToken) [required]: CFPAT-...
- Environment (environmentId): The environment tools use unless told otherwise. Leave blank for master.

## Connect in Awwtomation

- Open Marketplace, pick Contentful, then follow "Connect Contentful".
- After sign-in, choose the spaces to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Contentful" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks each connection Verified with the space's name (Contentful · Marketing site) and notes when the account uses EU data residency. Asking the AI for the content model or the latest entries returns them from that space.

## Troubleshooting

### "Contentful did not accept this token."

Cause: The token was copied incompletely, has expired or was revoked.

Fix: Create a new token under **Settings**, **CMA tokens** and paste only the token itself, which starts with CFPAT-.

### "That is a Content Delivery API key, which can only read published content."

Cause: A key from **Settings**, **API keys** was pasted. Those keys only read published content and cannot reach the management API.

Fix: Create a personal access token under **Settings**, **CMA tokens** instead.

### "This token can no longer open the connected space."

Cause: Your user was removed from the space, or the space was deleted.

Fix: Ask a space admin to add you back, or reconnect with a token from a user who is a member.

### "The space has no environment called ..."

Cause: The Environment typed under More options does not exist in the space.

Fix: Leave it blank for master, or copy the environment id from **Settings**, **Environments**.

### Writes fail with 403 AccessDenied

Cause: Your Contentful role does not allow that change in this space, for example editing content types or publishing.

Fix: A space admin can do it, or can give your role the permission under **Settings**, **Roles & permissions**.

### "This space has no Content Delivery API key for the master environment yet."

Cause: Delivery, Preview and GraphQL tools need a delivery key and the space has none for that environment.

Fix: Create one under **Settings**, **API keys** with access to the environment, then try again.

### Tools fail with 429

Cause: Contentful allows 7 management requests a second by default.

Fix: Wait a second and retry; Awwtomation retries automatically. Avoid running many calls at once.

---

Source: https://www.docs.awwtomation.com/docs/integrations/contentful/