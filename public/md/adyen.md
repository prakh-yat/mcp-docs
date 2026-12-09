# Adyen setup for Awwtomation

You paste one Adyen API key from your Customer Area. Awwtomation works out whether it is test or live, reads your live URL prefix, and lists the merchant accounts it reaches for you to pick from.

- Auth: API credentials
- Setup time: 3 min
- API base URL: Test: https://checkout-test.adyen.com and https://management-test.adyen.com. Live: https://[prefix]-checkout-live.adyenpayments.com and https://management-live.adyen.com. Other Adyen APIs have their own hosts, and Awwtomation picks the right one.
- Credentials screen: https://ca-test.adyen.com/
- Provider docs: https://docs.adyen.com/development-resources/api-credentials

## What you need

- An Adyen test or live account. Test and live each have their own Customer Area and keys: ca-test.adyen.com and ca-live.adyen.com.
- A Customer Area user with the Manage API credentials or Merchant admin role, or you won't see the API credentials page.
- For balance platform, issuing, Capital or onboarding APIs, a company Adyen has set up for them. Their API users have their own keys, which go under More options.

## Get your Adyen credentials

### 1. Open API credentials

Sign in to the Customer Area for the environment you want: `ca-test.adyen.com` for test, `ca-live.adyen.com` for live. Select your Company account, then open Developers, then API credentials. Stay on the Payments tab. A key made at company level can reach all of the company's merchant accounts, and you pick one later.

Screen: https://ca-test.adyen.com/

### 2. Open or create a credential

Open an existing credential you can spare, or select Create new credential. In the Create API credential dialog, under Credential type, select Web service user, then continue. A new credential just for Awwtomation is the safest choice, because you can switch it off on its own.

Screen: https://ca-test.adyen.com/

### 3. Check the roles

On the Configure API credential page, expand the categories under Permissions. For payments keep Checkout webservice role, and keep Management API - Account read so Awwtomation can list your merchant accounts. Add others for what you want the AI to do, for example Management API - Webhooks read and write or Cloud Device API role. When a call lacks a role, Awwtomation's answer names it, so you can start small.

Screen: https://ca-test.adyen.com/

### 4. Generate the API key

Under Server settings, then Authentication, open the API key tab and select Generate API key. Select the copy icon, then Save changes. You can't copy the key again after you leave the page. Generating a new key on a credential already in use retires the old one after 24 hours, so make sure nothing else depends on it.

Screen: https://ca-test.adyen.com/

### 5. Paste the key into Awwtomation

Paste it into Adyen API key and connect. Awwtomation tries it on Adyen's test and live hosts and remembers which one knows it. There is nothing to choose: a test key can only ever touch test.

### 6. Pick the merchant account

Awwtomation lists the merchant accounts the key reaches. Pick the one for this workspace. To use another, pick it for another workspace. Each connection stays on its own merchant account and refuses others, so nothing happens on the wrong one by accident.

### 7. Only if you need them: More options

Most people leave these empty. Live URL prefix: only when Awwtomation says it couldn't read it. It is in the live Customer Area under Developers, API URLs, Prefix. Merchant account: only for a key without Management API - Account read. Data center: EU, US, AU, APSE or NEA, for a company on several, or terminals outside Europe. Balance platform key and Legal entity key: for Adyen for Platforms and issuing. They are the keys of the `ws@BalancePlatform` and `ws@Scope.Company` users on the Platforms tab of API credentials.

Screen: https://ca-live.adyen.com/

## Fields Awwtomation asks for

- Adyen API key (apiKey) [required]: Paste your API key
- Merchant account (optional) (merchantAccountCode): AcmeECOM
- Live URL prefix (optional) (livePrefix): 1797a841fbb37ca7-AdyenDemo
- Data center (optional) (region): EU, US, AU, APSE or NEA, if your company uses more than one or your terminals are outside Europe.
- Balance platform key (optional) (platformApiKey): For Adyen for Platforms and issuing, under the Platforms tab of API credentials. Used for balance accounts, transfers and capital.
- Legal entity key (optional) (legalEntityApiKey): For onboarding with the Legal Entity Management API, under the Platforms tab of API credentials.

## Connect in Awwtomation

- Open Marketplace, pick Adyen, then follow "Connect Adyen".
- After sign-in, choose the merchant accounts to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Adyen" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Adyen as Verified, named with your merchant account and TEST or LIVE. Ask whether the connection is on test or live and what is set up: adyen_get_account_overview answers with the environment, the key's roles, the merchant account, its webhooks, payment methods and stores.

## Troubleshooting

### "Adyen didn't accept this API key on test or live"

Cause: The key was copied incompletely, or it was replaced more than 24 hours ago.

Fix: Adyen can't show a key twice, so generate a new one on the credential's page and paste that.

### "This key can't list merchant accounts"

Cause: The credential lacks the role Management API - Account read.

Fix: Turn it on under the credential's Permissions and try again, or type the merchant account under More options.

### "This API credential is switched off"

Cause: The credential's active setting is off.

Fix: Turn it on under Developers, API credentials, then connect again.

### A tool answers 403 and names a role

Cause: The key's roles don't allow that call.

Fix: Add the role under the credential's Permissions and save, then try the call again.

### "This call needs your company's live URL prefix"

Cause: Awwtomation couldn't read the prefix, because the key can't read the merchant account.

Fix: Copy it from Developers, API URLs, Prefix in the live Customer Area, then reconnect and add it under More options.

### Balance account, transfer or legal entity tools answer 401 or 403

Cause: These APIs use their own API users, not the Payments credential.

Fix: Generate a key for the ws@BalancePlatform or ws@Scope.Company user on the Platforms tab, then reconnect and add it under More options.

### "Awwtomation does not accept card numbers or security codes"

Cause: The call carried card data, which Awwtomation refuses on purpose.

Fix: Use a payment link, or a stored token from the shopper's saved payment details.

### A refund or capture says received, but nothing has changed

Cause: Adyen handles these in the background, and the result comes by webhook.

Fix: Add a webhook, or check the payment in the Customer Area. Don't send it again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/adyen/