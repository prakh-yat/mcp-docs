# Aspire setup for Awwtomation

You paste two values into Awwtomation: an API key you create in Aspire's settings, and your Client ID, which is in your Aspire web address. A third value, an Atlas token, is optional.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://public-api.aspireiq.com
- Credentials screen: https://help.aspireiq.com/en/articles/14727976-getting-started-with-the-aspire-s-api
- Provider docs: https://help.aspireiq.com/en/articles/14727976-getting-started-with-the-aspire-s-api

## What you need

- An Aspire account for the influencer marketing platform at aspire.io, with permission to manage integrations
- Optional: an Atlas token from your Aspire contact, if you want lookups of creators and posts through Aspire Atlas

## Get your Aspire credentials

### 1. Create an API key in Aspire

Sign in to Aspire. Open Settings at the bottom left, then Integrations, then Aspire API, and click Create API Key. Give it a name like Awwtomation. Under permissions, tick the read permissions: at least read:social, and read:member and read:payment for creator and payment data. Choose an expiry, or none. If you pick one, you will need a new key when it ends.

Screen: https://help.aspireiq.com/en/articles/14727976-getting-started-with-the-aspire-s-api

### 2. Copy the key straight away

Aspire shows the key only once. Copy it before you click Done. If you lose it, you cannot get it back, so create a new one.

### 3. Copy your Aspire web address

While you are in Aspire, copy the address from your browser. Your Client ID is the part right after /client/. You can paste the whole address into Awwtomation, and it picks out the ID for you.

### 4. Paste both into Awwtomation

In Awwtomation, paste the key into API key and the address into Client ID, then connect. Awwtomation checks them with one small read of your posts. If Aspire gave you an Atlas token, it goes under More options. It starts asp_sa_. Leave it empty if you have none.

### 5. Decide which AI clients may use it

Every Aspire tool only reads, so no agent can change anything in Aspire or send a payment. Reports can include creator names and what they were paid, so tick Aspire on the Awwtomation consent screen only for AI clients that should see them.

## Fields Awwtomation asks for

- API key (apiKey) [required]: From Settings, Integrations, Aspire API. Stored encrypted and only used on our server.
- Client ID (clientId) [required]: Copy your browser's address while in Aspire and paste it here. We use the part right after /client/.
- Atlas token (atlasToken): Optional. Adds lookups of any creator, post or tracked hashtag through Aspire Atlas. It starts asp_sa_ and comes from your Aspire contact. Lookups can spend Atlas credits.

## Connect in Awwtomation

- Open Marketplace, pick Aspire, then follow "Connect Aspire".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Aspire" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Aspire connection Verified and names it by your Client ID, because Aspire's API does not share workspace names. Ask the AI how your creators did last month to see real numbers.

## Troubleshooting

### "Aspire did not accept this API key..."

Cause: The key was copied incompletely, has stray spaces, has expired or was revoked.

Fix: Create a new key under Settings, Integrations, Aspire API and paste it. A lost key cannot be shown again.

### "Aspire accepted the key but it cannot read this workspace..."

Cause: The key belongs to another workspace, or it lacks the read:social permission.

Fix: Check the Client ID comes from the same workspace as the key. Permissions are chosen when a key is made, so create a new key if one is missing.

### Reports come back empty

Cause: Aspire answers with an empty list for a Client ID with no data, a date range with no posts, or filters that match nothing. By default only posts published in the dates count.

Fix: Check the Client ID, widen the dates or drop filters. To count activity recorded in those dates, ask the AI to use the insight date.

### An AI asks for a project ID

Cause: Aspire's API has no list of projects.

Fix: Tell it the project's name: it can find the ID from tracked posts. The number is also in the project's Aspire address, after /project/.

### "This tool needs an Atlas token"

Cause: The Atlas tools use a separate credential, and this connection has none.

Fix: Ask your Aspire contact for a token and reconnect with it under More options. Your own workspace's reports do not need it.

### An Atlas read says it is out of credits

Cause: The Atlas billing account has used its credits. Nothing was charged for the refused call.

Fix: Ask your Aspire contact to add credits. Ask the AI to show your Atlas account to see the balance.

### 429 Too Many Requests

Cause: Aspire limits how fast a key can call it. Atlas allows 60 requests a minute. Aspire does not publish a figure for reports.

Fix: Wait as long as the answer says, then try again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/aspire/