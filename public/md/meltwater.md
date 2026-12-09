# Meltwater setup for Awwtomation

You paste one value into Awwtomation: an API token made under Account, then Meltwater API, in your Meltwater account.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.meltwater.com
- Credentials screen: https://app.meltwater.com
- Provider docs: https://developer.meltwater.com/guides/getting-started/api-credentials

## Approval required before this works

No one reviews you, but API access comes with a Meltwater package. Meltwater's usage limits guide lists MI Advanced, Social Essentials, Social Advanced, Essentials Suite and Advanced Suite as including it, and the Meltwater Insights API package goes beyond that allowance. The token itself is self-serve for an admin.

- Typical wait: None on a package with API access.
- Cost: Awwtomation adds nothing. Ask your Meltwater account manager about pricing. Plans with included access have 30,000 documents and 50 exports a month and 50 search and analytics calls a day, and a contract can set others.
- Blocked until approved: Without API access nothing connects. Data streams, Explore+, Mira and influencer campaigns need those products in your contract, and their tools answer with an error until then. Everything else keeps working.
- Works meanwhile: Meltwater's own app works on its own. Nothing in Awwtomation works until the token is accepted.

## What you need

- A Meltwater package with API access. Meltwater's usage limits guide lists MI Advanced, Social Essentials, Social Advanced, Essentials Suite and Advanced Suite as including it. If you are unsure, ask your Meltwater account manager
- Admin level for the Meltwater API permission, which is what making a token takes

## Get your Meltwater credentials

### 1. Open the Meltwater API page

Sign in to [Meltwater](https://app.meltwater.com). In the left-hand menu open Account, then Meltwater API.

Screen: https://app.meltwater.com

### 2. Create a token

Click Create Token. Name it Awwtomation so you can find it later, then click OK. Meltwater tokens have no permission settings, so there is nothing else to choose.

Screen: https://app.meltwater.com

### 3. Copy the token

Copy the token as soon as it appears. Meltwater shows it only once. If you lose it, revoke it and make a new one.

Screen: https://app.meltwater.com

### 4. Paste it into Awwtomation and choose the company

In Awwtomation, paste the token into API token and connect. Awwtomation checks it with Meltwater and lists the companies it reaches. Choose the company and the workspace it belongs in.

## Fields Awwtomation asks for

- API token (apiKey) [required]: In Meltwater open Account, then Meltwater API, click Create Token and copy it. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Meltwater, then follow "Connect Meltwater".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- After sign-in, choose the companies to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Meltwater" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Meltwater connection Verified with your company name. Asking the AI to show your account overview returns your companies, saved searches and connected social accounts.

## Troubleshooting

### Meltwater did not accept this API token

Cause: undefined

Fix: Tokens are shown only once and can be revoked. Make a new one under Account, then Meltwater API, and paste the whole token.

### You cannot find Meltwater API under Account, or cannot create a token

Cause: undefined

Fix: Making a token takes Admin level for the Meltwater API permission, and the package needs API access. Ask your Meltwater administrator or account manager.

### Meltwater accepted the token but refused the request

Cause: undefined

Fix: The package may not include API access. Ask your Meltwater account manager.

### One product's tools answer 403 and the others work

Cause: undefined

Fix: That product is not in your package, or you lack access to that company or item. Explore+, Mira, data streams and influencer campaigns each need to be part of your contract.

### Analytics or search stops working partway through the day

Cause: undefined

Fix: The daily allowance of search and analytics calls is used up, and Meltwater answers 403 or 429 until it resets. The window starts with your first call after a reset. Ask the AI for your usage summary.

### An export is still PENDING

Cause: undefined

Fix: Meltwater runs one export at a time, and a large one can take up to an hour. Ask again later, and do not start it again, because each export counts toward the month.

### Explore+ answers 404 for a search you can see

Cause: undefined

Fix: Explore+ looks in the workspace you name, and the company space by default, so give the AI the workspace. Meltwater also answers 404 for a search in a hidden folder.

---

Source: https://www.docs.awwtomation.com/docs/integrations/meltwater/