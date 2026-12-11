# Revolut Merchant setup for Awwtomation

A Secret API key with Merchant access, made in the Revolut API Console.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://developer.revolut.com/console
- Provider docs: https://developer.revolut.com/docs/guides/api-console/create-key

## Approval required before this works

Production keys need a Revolut Business account with a Merchant account that Revolut has reviewed and approved for accepting payments. The sandbox works without approval.

- Typical wait: Revolut reviews Merchant account applications and publishes no fixed time. For an approved merchant, there is no wait.
- Cost: No fee for API access. Revolut's card processing fees apply to payments.
- Blocked until approved: Production payments, refunds and payouts. Sandbox keys work for testing in the meantime.
- Works meanwhile: Make a sandbox account in the Revolut Business sandbox and connect it with the Sandbox environment.

## What you need

- A Revolut Business account with a Merchant account (approved for accepting payments) for production, or a free Revolut sandbox account for testing
- The Manage API permission on the Revolut Business account

## Get your Revolut Merchant credentials

### 1. Open the API Console

Sign in at developer.revolut.com/console with your Revolut Business account. Use the account switcher in the top right corner to pick your Production account, or your Sandbox account for testing.

Screen: https://developer.revolut.com/console

### 2. Create a Secret API key

Open API keys and click New. Select the Merchant products and set them to Read, or to Write if your AI should take, capture and refund payments. Click Continue, name the key and click Create, then copy the key straight away: it is shown only once. Sandbox accounts also come with a ready-made full-access key. Stored encrypted and used only on our servers.

Screen: https://developer.revolut.com/docs/guides/api-console/create-key

### 3. Paste it into Awwtomation

In Awwtomation, open the Revolut Merchant connector, paste the key into Secret API key and click Connect. Leave Environment on Automatic: Awwtomation tries the key on production, then on the sandbox. Only if you added a signing key to this API key, paste its private key file into Signing private key under More options.

## Fields Awwtomation asks for

- Secret API key (secretKey) [required]: In the Revolut API Console (developer.revolut.com/console) pick Production or Sandbox at the top right, open API keys and click New. Choose the Merchant products with Read, or Write to take and refund payments, name the key and click Create, then copy it: it is shown once. Sandbox accounts also have a ready-made key.
- Environment (environment): Leave on Automatic: we try your key on production, then on the sandbox. Choose one to skip the check.
- Signing private key (only if the key has one) (signingKey): Only if you added a signing key to this API key in the API Console: paste the Ed25519 private key file (private.pem). It is stored encrypted and used only to sign requests. Merchant keys do not need one unless you added it.

## Connect in Awwtomation

- Open Marketplace, pick Revolut Merchant, then follow "Connect Revolut Merchant".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Revolut Merchant" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Revolut Merchant as Connected, labelled production or sandbox. Ask the AI to list your latest Revolut orders to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Revolut did not accept the key: it was revoked, expired, copied incompletely, or it has a signing key and no private key was given.

Fix: Create a new key in the Revolut API Console and reconnect, adding the private signing key under More options if the key has one.

### 403 Forbidden

Cause: The key does not have permission for the Merchant products.

Fix: In the API Console give the key Read or Write on the Merchant products, or create a new key, then reconnect.

### 404 Not Found

Cause: The key does not belong to an account with a Merchant account.

Fix: Check the Merchant account is set up and approved in Revolut Business, then create the key from that account.

### 429 Too Many Requests

Cause: Revolut is limiting requests from this key.

Fix: Wait a minute and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/revolut-merchant/