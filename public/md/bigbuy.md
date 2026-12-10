# BigBuy setup for Awwtomation

An API key from the Synchronise with BigBuy tab of your BigBuy control panel.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://www.bigbuy.eu/
- Provider docs: https://www.bigbuy.eu/academy/en/?p=620

## Approval required before this works

API access comes with a paid BigBuy pack that includes it (Ecommerce or higher). BigBuy reviews nothing: with the right pack, you make the API key yourself in the control panel.

- Typical wait: None once the pack is active: the key is in your BigBuy control panel straight away.
- Cost: Part of a paid BigBuy pack. Check bigbuy.eu for the current pack prices.
- Blocked until approved: Every call. On a free account or a pack without API access, BigBuy refuses the key.
- Works meanwhile: Sign up for a BigBuy sandbox account and test the connection against the sandbox, which has its own key.

## What you need

- A BigBuy account on a paid pack that includes API access (Ecommerce or higher)
- Optional: the sandbox key listed beside the production key, for testing

## Get your BigBuy credentials

### 1. Open the control panel in BigBuy

Sign in at bigbuy.eu. Open My account, then Control panel, and open the Synchronise with BigBuy tab.

Screen: https://www.bigbuy.eu/

### 2. Copy the API key

In the API key section, show the key and copy the production key. A sandbox key for testing is listed next to it. If no key is shown, check that your pack includes API access, or ask BigBuy support for a key.

Screen: https://www.bigbuy.eu/academy/en/?p=620

### 3. Paste it into Awwtomation

In Awwtomation, open the BigBuy connector, paste the key into API key and click Connect. Leave Environment under More options on Automatic: Awwtomation tries production, then the sandbox. Choose Sandbox only to connect the sandbox key on purpose.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In BigBuy (bigbuy.eu) sign in, open My account, then Control panel, and open the Synchronise with BigBuy tab. Show the API key and copy the production key. API access needs a paid BigBuy pack (Ecommerce or higher). Stored encrypted and used only on our servers.
- Environment (environment): Leave on Automatic: we try your key on production, then on the sandbox. Choose Sandbox to connect BigBuy's test environment with its own sandbox key.

## Connect in Awwtomation

- Open Marketplace, pick BigBuy, then follow "Connect BigBuy".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect BigBuy" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows BigBuy as Connected with the end of your key and the environment, such as (production) or (sandbox). Ask the AI to list BigBuy's top-level categories to try it. Connections start read-only, so placing orders needs an owner or admin to allow write actions.

## Troubleshooting

### 401 Unauthorized

Cause: BigBuy did not accept the key: it was replaced, copied incompletely, or belongs to the other environment.

Fix: Copy the key again from My account, Control panel, Synchronise with BigBuy and reconnect. Leave Environment on Automatic, or set Sandbox for a sandbox key.

### 403 Forbidden

Cause: The account's pack does not include API access.

Fix: Move to a BigBuy pack with API access (Ecommerce or higher), then connect again.

### 404 Not Found when connecting

Cause: BigBuy found no account for the key on the host it was tried on.

Fix: Copy the key again and check the Environment setting.

### 429 Too Many Requests

Cause: BigBuy limits each call on its own. The large catalog lists allow only a few calls an hour; orders and shipping allow one call a second.

Fix: Wait for the time the error names, then retry. Ask for one category or a smaller page instead of the whole catalog.

---

Source: https://docs.awwtomation.com/docs/integrations/bigbuy/