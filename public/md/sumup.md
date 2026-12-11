# SumUp setup for Awwtomation

A secret API key (starts with sup_sk_) from the SumUp Dashboard, and optionally a merchant code.

- Auth: API credentials
- Setup time: 3 min
- Credentials screen: https://me.sumup.com/settings/api-keys
- Provider docs: https://developer.sumup.com/tools/authorization/api-keys/

## What you need

- A SumUp merchant account you can sign in to at me.sumup.com, as the owner or an admin
- Optional: a sandbox merchant account, if you want to try things without real money

## Get your SumUp credentials

### 1. Open API Keys in the SumUp Dashboard

Sign in at me.sumup.com. Open your profile, then Settings, For Developers, Toolkit, API Keys. If this is your first key, the page only shows your public key (sup_pk_); that one cannot be used here.

Screen: https://me.sumup.com/settings/api-keys

### 2. Create a secret API key

Select Create, give the key a name such as Awwtomation, and copy the secret key that starts with sup_sk_. Copy it straight away and keep it private: it acts for your whole merchant account, with full access.

Screen: https://developer.sumup.com/tools/authorization/api-keys/

### 3. Want to test first? Use a sandbox merchant account

In the SumUp Dashboard open Settings, For Developers, Sandboxes and create a sandbox merchant account. Switch to it and make an API key there in the same way. A sandbox key uses the same address as a live key, but its payments move no real money and SumUp's test cards work. Refunds and reader payments on a live key move real money.

Screen: https://me.sumup.com/settings/developer?tab=sandboxes

### 4. Paste it into Awwtomation

In Awwtomation, open the SumUp connector, paste the key into API key and click Connect. Leave Merchant code (under advanced) empty unless your key reaches several merchant accounts and you want a different one by default. Awwtomation checks the key with SumUp straight away and shows your business name.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In the SumUp Dashboard (me.sumup.com) open your profile, then Settings, For Developers, Toolkit, API Keys, and select Create. Copy the secret key (it starts with sup_sk_) when it is shown. A key from a sandbox merchant account moves no real money. Stored encrypted and used only on our servers.
- Merchant code (merchantCode): Optional. Leave empty to use the merchant account the key belongs to. Fill it in (like MK10CL2A) only when the key reaches several accounts and you want another one by default.

## Connect in Awwtomation

- Open Marketplace, pick SumUp, then follow "Connect SumUp".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect SumUp" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows SumUp as Connected with your business name (and "sandbox" for a sandbox account). Ask the AI to list your latest transactions to try it.

## Troubleshooting

### 401 Unauthorized

Cause: SumUp did not accept the key: it was deleted, copied incompletely, or it is the public key (sup_pk_) instead of a secret one.

Fix: Create a new secret key (sup_sk_) under Settings, For Developers, API Keys and reconnect.

### 403 Forbidden

Cause: The account or your role does not include the feature, for example online payments, card readers or team management.

Fix: Make the key while signed in as the owner or an admin, or ask SumUp to enable the feature, then reconnect.

### The key does not reach that merchant code

Cause: The merchant code typed under advanced belongs to an account this key cannot act for.

Fix: Leave Merchant code empty, or make the key while signed in to the right merchant account.

### Payments in the sandbox do not show in the live account

Cause: Sandbox and live merchant accounts are separate, each with its own keys.

Fix: Connect the live account's key for real data, or keep the sandbox key for testing.

### 429 Too Many Requests

Cause: SumUp is limiting requests for the account.

Fix: Wait a minute and try again.

---

Source: https://docs.awwtomation.com/docs/integrations/sumup/