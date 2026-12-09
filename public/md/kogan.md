# Kogan setup for Awwtomation

You paste the Seller ID and Seller Token your Kogan marketplace account manager sends you. Awwtomation works out whether they are for the live store or the test system by trying them.

- Auth: API credentials
- Setup time: 2 min once you have the details
- API base URL: Live: https://nimda.kogan.com/api/marketplace/v2/. Test: https://nimda-marketplace.aws.kgn.io/api/marketplace/v2/. Awwtomation picks the right one.
- Credentials screen: https://developers.kogan.com/docs/getting-started
- Provider docs: https://developers.kogan.com/docs/authentication

## Approval required before this works

You need to be an approved Kogan Marketplace seller. Kogan's guide starts with its Marketplace application form, and your account manager sends the API details once you are approved.

- Typical wait: Kogan publishes no turnaround.
- Cost: Kogan's API guide mentions no fee for API access. Ask Kogan about the terms for selling on its marketplace.
- Blocked until approved: The whole connection, since the Seller ID and Seller Token come from your account manager.
- Works meanwhile: Nothing on your own. Kogan's guide has new integrations start on its test system, with details from your account manager.

## What you need

- An approved Kogan Marketplace seller account.
- A Seller ID and Seller Token from your Kogan marketplace account manager. Kogan has no page for making these yourself.

## Get your Kogan credentials

### 1. If you are not a seller yet, apply

Kogan's guide starts with the Kogan.com Marketplace Application Form. Skip this if you already sell on Kogan.com. Kogan publishes no turnaround for approval.

Screen: https://www.kogan.com/au/kogan-supplier-application-form/

### 2. Ask your account manager for your API details

Ask your Kogan marketplace account manager for your Seller ID and Seller Token. They set these up and send them to you, as Kogan's Authentication page says, so there is nothing to click in a console. The Seller ID is your account name, and the Seller Token is the API key.

Screen: https://developers.kogan.com/docs/authentication

### 3. Paste both into Awwtomation

In Awwtomation, open Kogan, paste your Seller ID and Seller Token, and connect. There is no setting for live or test: Awwtomation tries the details on Kogan's live store first and then on its test system, and remembers which one took them.

### 4. Allow changes when you are ready

New connections start read-only, so the AI can read products and orders and nothing else. Kogan's details have no read-only setting of their own. When you want the AI to change listings, send orders or issue refunds, an owner or admin can allow writes in Awwtomation.

### 5. To use the test system

Kogan's guide has new integrations start on its test system, and your account manager gives you separate details for it. Connect them the same way and Awwtomation recognises them as test. Live has its own details, and products on test are not copied across, so you list them again on live.

## Fields Awwtomation asks for

- Seller ID (sellerId) [required]: 
- Seller Token (sellerToken) [required]: 

## Connect in Awwtomation

- Open Marketplace, pick Kogan, then follow "Connect Kogan".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Kogan" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Kogan as Verified, named with your Seller ID, with (test) after it on the test system. Ask for an overview: kogan_account_overview answers with the system, the orders waiting to be sent and some of your products.

## Troubleshooting

### "Kogan did not accept this Seller ID and Seller Token"

Cause: One of the values was copied incompletely, or the token is no longer active.

Fix: Copy both again from what your account manager sent. If they are right, ask your account manager to check the token.

### "Kogan is limiting requests for this seller right now"

Cause: Your seller account went over one of Kogan's limits, perhaps through another tool using the same details.

Fix: Wait a minute and try again.

### kogan_set_product_status answers 403

Cause: Kogan has not given your account permission for this call.

Fix: Email marketplace-support@kogan.com.au, or set stock to 0 to show the product as sold out.

### An order you can see in your records answers not found

Cause: Kogan's single order lookup only returns orders waiting to be sent.

Fix: Use kogan_order_overview, which also looks through orders shipped or cancelled in the last 15 days.

### A product call succeeded but the product did not change

Cause: Product changes run in the background, and their errors only appear on the task.

Fix: Call kogan_wait_for_task with the task_id from the answer, and read the errors and warnings per SKU.

### A category does not work on live, or on test

Cause: Kogan's test system has different categories from the live store.

Fix: Find it again with kogan_find_category on the connection you are using.

---

Source: https://www.docs.awwtomation.com/docs/integrations/kogan/