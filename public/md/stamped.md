# Stamped setup for Awwtomation

You paste two values into Awwtomation from one page in Stamped: your Store Hash and an API key. The API Public Key on the same page is optional. Stamped says API access needs a Professional or Enterprise plan.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://stamped.io/api
- Credentials screen: https://go.stamped.io/#/settings/api
- Provider docs: https://developers.stamped.io/docs/getting-started

## Approval required before this works

No one reviews you, but Stamped says its API requires a Professional or Enterprise plan.

- Typical wait: None once the account is on a plan with the API: a key is made in about a minute
- Cost: Stamped's own help centre names the plans but not the prices. Its pricing page shows what your store would pay.
- Blocked until approved: Everything, if Stamped refuses API access on your plan: Awwtomation will say it did not accept the Store Hash and key.
- Works meanwhile: You can read Stamped's API docs at developers.stamped.io, and find your Store Hash on the API Keys page.

## What you need

- A Stamped account on a Professional or Enterprise plan, which Stamped says the API needs
- You must be the store owner: only the owner can make API keys
- No app, redirect URL or review is needed

## Get your Stamped credentials

### 1. Open API Keys in Stamped

Sign in at go.stamped.io and open Settings. In the menu, click Reviews Integrations to open it, then API Keys. If you are in the Loyalty app, the same page is under Loyalty Integrations, API Keys.

Screen: https://go.stamped.io/#/settings/api

### 2. Copy the Store Hash

Under Store Hash, click Show and copy the number. Stamped also calls this the Shop ID: they are the same value. Paste it into Store Hash in Awwtomation.

Screen: https://go.stamped.io/#/settings/api

### 3. Make an API key

Click + Add API Key and copy the new key. Click Edit beside it if you want to name it Awwtomation. Treat it like a password. Paste it into API key in Awwtomation. If your page already lists an older private key that starts with `key-`, that one works here too.

Screen: https://go.stamped.io/#/settings/api

### 4. Copy the API Public Key (optional)

At the top of the page, copy API Public Key, which starts with `pubkey-`, and paste it into the optional field in Awwtomation. It turns on the tools for what shoppers see on your store and for submitting reviews. It also helps if your store still uses older keys. You can skip it and add it later by connecting again.

Screen: https://go.stamped.io/#/settings/api

### 5. Connect in Awwtomation

Click connect. Awwtomation tries your Store Hash and key straight away against Stamped's reviews API and its newer customer API, and tells you if your store only has one of them or if something is missing.

## Fields Awwtomation asks for

- Store Hash (shopId) [required]: On the API Keys page, under Store Hash, click Show. Stamped also calls this the Shop ID.
- API key (apiKey) [required]: On the same page, click + Add API Key and copy the new key. Treat it like a password. Stored encrypted.
- API Public Key (optional) (publicKey): At the top of the same page. It lets the AI read what shoppers see on your store and submit reviews, and helps if your store still uses older keys.

## Connect in Awwtomation

- Open Marketplace, pick Stamped, then follow "Connect Stamped".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Stamped" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Stamped connection Verified and lists anything your store does not have. Ask the AI to summarize last month's reviews or look up a customer's points, and it answers from your store.

## Troubleshooting

### "Stamped did not accept this Store Hash and key."

Cause: The hash or key was copied in part, the key was removed, or the account's plan has no API access.

Fix: Copy both again from **Settings**, **Reviews Integrations**, **API Keys**. Stamped says the API needs a Professional or Enterprise plan, and only the store owner can make keys.

### "That is your API Public Key"

Cause: The `pubkey-` value went into the API key field.

Fix: Click **+ Add API Key**, and paste that key into **API key**. The public key has its own optional field.

### Awwtomation says this store does not have Stamped's V3 API

Cause: Stamped only offers V3 to stores on the Loyalty 2.0 dashboard.

Fix: Reviews, questions and NPS still work, and the tools named legacy cover customers and points on the older program.

### Awwtomation says Stamped refused the key on reviews, questions and NPS

Cause: Your store's reviews API still expects the older key pair.

Fix: Connect again with your API Public Key in the optional field. If that does not help, use the older private key that starts with `key-` from the same page.

### A tool says it needs your API Public Key

Cause: Routes that show what shoppers see need the public key, and this connection does not have one.

Fix: Copy **API Public Key** from the API Keys page and connect again with it filled in.

### A tool says Stamped's public reference does not cover this route

Cause: A few actions, such as replying to a review, use a route from Stamped's own dashboard. Stamped does not promise that API keys work on it.

Fix: Do that action in the Stamped dashboard. The other tools are not affected.

### Creating or updating a customer, product or order fails

Cause: On Shopify and BigCommerce, your store owns those records and Stamped keeps them in sync.

Fix: Change the record in your store instead. These tools are meant for headless and custom stores.

---

Source: https://www.docs.awwtomation.com/docs/integrations/stamped/