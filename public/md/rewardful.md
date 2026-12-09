# Rewardful setup for Awwtomation

You paste one value into Awwtomation: the API Secret from Company settings in Rewardful. One secret belongs to one Rewardful company, so there is nothing to choose afterwards.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.getrewardful.com/v1
- Credentials screen: https://app.getrewardful.com/company/edit
- Provider docs: https://developers.rewardful.com/rest-api/overview

## What you need

- A Rewardful account on any plan: Rewardful lists REST API access on Starter, Growth and Enterprise
- Access to Company settings in your Rewardful dashboard
- Nothing to apply for: the secret works straight away
- More than one campaign, invite-only campaigns, extra affiliate links and a Stripe coupon on a campaign may need a Growth or Enterprise plan

## Get your Rewardful credentials

### 1. Open Company settings

Sign in to Rewardful and open Company settings. The direct link is `app.getrewardful.com/company/edit`.

Screen: https://app.getrewardful.com/company/edit

### 2. Copy the API Secret

Copy the API Secret. The page also shows an API Key: that one is only for the tracking script on your website, and the API refuses it. The secret gives full access to your Rewardful account, so do not share it anywhere else.

Screen: https://app.getrewardful.com/company/edit

### 3. Connect in Awwtomation

Paste the API Secret into Awwtomation's Rewardful form and click Connect. Awwtomation checks it with Rewardful and labels the connection with your default campaign's name.

Screen: https://developers.rewardful.com/rest-api/overview

### 4. Check it is connected

The Rewardful card in Awwtomation reads Connected, with your default campaign's name. New connections start read-only, so adding affiliates, recording sales and marking payouts as paid wait until an owner or admin allows write actions in Awwtomation.

## Fields Awwtomation asks for

- API Secret (apiSecret) [required]: In Rewardful: Company settings, then copy the API Secret. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Rewardful, then follow "Connect Rewardful".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Rewardful" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Rewardful connector as Connected, labelled with your default campaign's name, after one read of your campaigns.

## Troubleshooting

### Rewardful did not accept this

Cause: The API Key was copied instead of the API Secret, or the secret was copied only in part, or it has been rotated.

Fix: Open Company settings in Rewardful and copy the API Secret in full, then connect again.

### Rewardful is limiting requests

Cause: Rewardful allows about 45 requests per 30 seconds, shared by everything using this secret.

Fix: Wait a minute and try again. If your own scripts use the same secret, space them out.

### Creating an extra affiliate link is refused

Cause: Rewardful's API docs limit extra links to Growth and Enterprise plans, or the code is already in use.

Fix: Check your plan in Rewardful, or try another code. Codes can hold only letters, numbers and dashes.

### Creating a campaign is refused

Cause: Rewardful's Starter plan allows one campaign and no invite-only campaigns, and its API docs limit a Stripe coupon on a campaign to Growth and Enterprise.

Fix: Check your plan in Rewardful, or change the existing campaign instead.

### Creating an affiliate coupon is refused

Cause: The affiliate's campaign has no campaign coupon yet.

Fix: Add a coupon to the campaign in the Rewardful dashboard. The code you assign must match the one in Stripe exactly.

### A sale cannot be changed

Cause: Sales from a payment processor such as Stripe or Paddle cannot be changed by hand.

Fix: Refund it at the processor. Only sales you recorded yourself can be edited.

### A payout says processing after marking it paid

Cause: This is normal. Rewardful queues the change.

Fix: Read the payout again shortly. It moves to paid on its own.

### You think the API Secret has leaked

Cause: Rewardful rotates the secret on request.

Fix: Contact Rewardful to rotate it, then connect again in Awwtomation with the new one.

---

Source: https://www.docs.awwtomation.com/docs/integrations/rewardful/