# Modash setup for Awwtomation

You paste one value into Awwtomation: the API token from the Developer page of your Modash account.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.modash.io/v1
- Credentials screen: https://marketer.modash.io/developer
- Provider docs: https://docs.modash.io/products/discovery_api/docs/info

## Approval required before this works

No review of your use, but Modash sells API access separately from its app, by contract, with no self-serve sign-up. A normal Modash subscription does not include it.

- Typical wait: However long the call and contract take. The token works once the plan is active.
- Cost: Sold by annual contract, priced separately for the Discovery API and the Raw API, with custom Enterprise plans: see Modash's API pricing page for current prices. API purchases are paid by bank transfer. Discovery calls spend credits per call, and unused credits roll over while the contract runs.
- Blocked until approved: Everything through the API. Your Modash app subscription, if you have one, keeps working on its own.
- Works meanwhile: Ask for testing credits: the pricing page offers them through a call with Modash's team. The public docs at docs.modash.io also show every endpoint.

## What you need

- A Modash account with an API plan. Modash sells the API separately from its app, by contract, so a normal Modash subscription does not include it
- Credits on the plan: Discovery credits for search and reports, Raw API requests for live posts and comments. The two are sold separately, and one token uses both

## Get your Modash credentials

### 1. Sign in and open the Developer page

Sign in to Modash, then open marketer.modash.io/developer. This is the page Modash's own error messages point to for the API token. If you have no API plan yet, ask Modash for one first: their API pricing page has a link to book a call, and they can give you testing credits.

Screen: https://marketer.modash.io/developer

### 2. Paste the token into Awwtomation

In Awwtomation, paste the token into Modash API token and connect. Modash does not share account names with its API, so you can type one under More options to tell connections apart. Awwtomation checks the token by reading your balance, which costs nothing, and shows what is left of your credits and Raw API requests.

### 3. Decide which AI clients may use it

New connections start read-only, but read-only will not stop spending here. In Modash only changes to AI search lists count as writes, so searches and reports stay available and use credits. Tick Modash on the Awwtomation consent screen only for AI clients that should spend them.

## Fields Awwtomation asks for

- Modash API token (apiKey) [required]: On the Developer page of your Modash account. Stored encrypted and used only on our servers.
- Account name (optional) (accountName): What to call this account in Awwtomation. Modash does not share account names with its API.

## Connect in Awwtomation

- Open Marketplace, pick Modash, then follow "Connect Modash".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Modash" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Modash connection Verified and shows your remaining Discovery credits and Raw API requests beside it. If either is zero, it says which tools will be refused. Asking the AI to check your Modash credits returns the same numbers, for free.

## Troubleshooting

### "Modash did not accept this token..."

Cause: The token was copied incompletely or has been changed, or the account has no API plan.

Fix: Open marketer.modash.io/developer, copy the token again and paste only the token. If the page shows no token, ask Modash about an API plan at hello@modash.io.

### Searches work but the raw_ tools are refused, or the other way round

Cause: Modash sells the Discovery API and the Raw API separately, and the plan has only one of them, or one has run out.

Fix: Ask the AI to check your Modash credits. If a side is empty or missing, Modash can add it through your account manager or hello@modash.io.

### not_enough_credits

Cause: The balance cannot cover the call. An email lookup needs 0.02 credits for every address sent, even though only matches are charged.

Fix: Top up through Modash, or send fewer addresses at a time.

### retry_later on a report

Cause: Modash is still building the audience data for this account.

Fix: Try again in a few hours. This answer is free. For performance data, a minute is usually enough.

### A creator is not found

Cause: Modash's database covers creators from about 1,000 followers, and AI search from about 10,000. Private and removed accounts are left out.

Fix: Check the handle. The raw_ tools fetch public accounts of any size live. Modash says a missing profile can appear within 2 to 4 weeks after it is searched for.

### A search returns nothing after adding a location or brand

Cause: AI search and ordinary search use different location and brand ids, so an id from one does not work in the other.

Fix: Ask the AI to look the name up again for the search it is running. The lookup_filter_ids tool fetches the right kind.

### 429 Too Many Requests

Cause: Modash allows about 2 requests a second on searches and reports, and 1 on AI search, across the whole account.

Fix: Wait a few seconds and run calls one at a time. Other tools using the same Modash account count too.

---

Source: https://www.docs.awwtomation.com/docs/integrations/modash/