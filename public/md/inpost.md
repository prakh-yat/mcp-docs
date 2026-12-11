# InPost setup for Awwtomation

A ShipX API token from InPost Manager Paczek, plus the Environment it belongs to.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://manager.paczkomaty.pl
- Provider docs: https://dokumentacja-inpost.atlassian.net/wiki/spaces/PL/pages/28639247

## Approval required before this works

ShipX needs an InPost business account in Manager Paczek with company and invoice details. Courier services also need an InPost courier contract.

- Typical wait: Locker shipments can start as soon as the business account exists. A courier contract is arranged with InPost sales.
- Cost: No fee for API access. Shipments are charged at your InPost rates.
- Blocked until approved: The whole connection, since the ShipX token is made in Manager Paczek.
- Works meanwhile: Use the sandbox environment with a separate sandbox account.

## What you need

- An InPost business account in Manager Paczek (manager.paczkomaty.pl) with the company and invoice details filled in
- For courier services, an InPost courier contract and its customer number; locker shipments need funds on the account or a contract
- For testing, a separate account in the sandbox panel (sandbox-manager.paczkomaty.pl)

## Get your InPost credentials

### 1. Sign in to Manager Paczek

Open InPost Manager Paczek and sign in with your business account. For a test connection use the sandbox panel instead, where you can create a free test account.

Screen: https://manager.paczkomaty.pl

### 2. Check your company details

Open My account, then Data, and make sure the company address and the invoice details are complete. InPost only generates API access once both are filled in.

### 3. Generate the ShipX token

In My account open the API tab and expand ShipX API. Select Generate. If you have an InPost courier contract, tick the box and enter your customer number from the contract; for lockers only, select Generate without it. Then select Show token and copy the token. You can have up to 10 tokens.

### 4. Note the Organization ID (optional)

Under My account, Organization settings, InPost shows your Organization ID. Awwtomation finds it from the token, so you only need it when one token reaches several organizations.

### 5. Paste it into Awwtomation

In Awwtomation, open the InPost connector and paste the token into ShipX API token. Set Environment to Poland (production), or to a sandbox if the token came from the sandbox panel. If needed, enter the Organization ID under More options. Click Connect. Awwtomation checks the connection with InPost straight away.

## Fields Awwtomation asks for

- ShipX API token (token) [required]: In InPost Manager Paczek (manager.paczkomaty.pl) open My account, then API. Expand ShipX API and choose Show token to copy it, or Generate if there is none yet (your company and invoice details under My account, Data must be filled in first). Stored encrypted and used only on our servers.
- Environment (environment): Production buys real labels. Choose a sandbox for a token made in the test panel (sandbox-manager.paczkomaty.pl): sandbox tokens only work there.
- Organization ID (organizationId): Leave blank: we find the organization from the token. Only needed when one token reaches several organizations. It is shown in Manager Paczek under My account, Organization settings.

## Connect in Awwtomation

- Open Marketplace, pick InPost, then follow "Connect InPost".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect InPost" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows InPost as Connected with your organization's name. Ask the AI to list your recent shipments or find the nearest parcel locker to try it.

## Troubleshooting

### 401 Unauthorized

Cause: InPost did not accept the token: it was removed, copied incompletely, or it belongs to the other environment (a sandbox token used against production, or the reverse).

Fix: Copy the token again with Show token under My account, API, ShipX API, and check the Environment matches the panel it came from.

### 403 Forbidden

Cause: The token does not reach the Organization ID that was entered.

Fix: Check the Organization ID under My account, Organization settings, or leave the field blank so Awwtomation finds it.

### 404 Not Found

Cause: No organization with that ID exists for this token.

Fix: Correct the Organization ID or leave it blank.

### The token reaches several organizations

Cause: One token can see more than one organization, so Awwtomation cannot pick one.

Fix: Type the Organization ID you want into the Organization ID field and connect again.

### The token reaches no organization

Cause: The company or invoice details were not complete when the token was generated.

Fix: Complete My account, Data in Manager Paczek, generate the ShipX token again and reconnect.

### 429 Too Many Requests

Cause: InPost is limiting requests for the account.

Fix: Wait a minute and connect again.

---

Source: https://docs.awwtomation.com/docs/integrations/inpost/