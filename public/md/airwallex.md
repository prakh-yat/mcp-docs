# Airwallex setup for Awwtomation

You end up pasting a Client ID and an API key from the Airwallex web app. Awwtomation works out on its own whether the key is a live or a sandbox one, and the connection says which it is on.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.airwallex.com
- Credentials screen: https://www.airwallex.com/app/
- Provider docs: https://www.airwallex.com/docs/developer-tools/api/manage-api-keys

## What you need

- An Airwallex account you can sign in to, with the Owner, Admin or Developer role. Sandbox accounts are free and ready at once
- For live data, a business account Airwallex has verified
- Some products, such as Issuing, Billing and connected accounts, have to be on for your account

## Get your Airwallex credentials

### 1. Open API keys

Sign in to the Airwallex web app, open Settings, then Developer, then API keys. The page shows your Client ID and your keys. To try Awwtomation with test money first, do this at `www.sandbox.airwallex.com` instead: sandbox keys are separate.

Screen: https://www.airwallex.com/app/

### 2. Create a scoped API key

Click New scoped API key and name it `Awwtomation`. Under Account-level permissions choose the account and tick Read and Write on what the AI should use, such as Balances, Transfers, Beneficiaries, Conversion and Payment Acceptance. Billing and Spend sit under Organization-level permissions. For a look-only connection, tick only Read. A tool that needs more later says which permission to add.

Screen: https://www.airwallex.com/app/

### 3. Copy the API key

Click Create and copy the API key straight away: Airwallex shows it once. If you lose it, choose Regenerate from the three dots beside the key, then enter your password.

Screen: https://www.airwallex.com/app/

### 4. Connect in Awwtomation

Paste the Client ID and the API key into Awwtomation's Airwallex form and click Connect Airwallex. Awwtomation checks them with Airwallex, finds out whether the key is live or sandbox, and shows the account it belongs to. If your key is linked to several accounts, open More options and add the one to use as Account ID (from Settings, then Account details).

Screen: https://www.airwallex.com/docs/developer-tools/api/manage-api-keys

## Fields Awwtomation asks for

- Client ID (clientId) [required]: In the Airwallex web app, open Settings, then Developer, then API keys. The Client ID is at the top of the page.
- API key (apiKey) [required]: Shown once when the key is made. If you no longer have it, use Regenerate from the key's menu. Stored encrypted and used only on our servers to get Airwallex access tokens.
- Account ID (accountId): Only for a scoped key linked to several accounts: the account to connect. It is in Settings, Account details.
- Connected account (connectedAccountId): Only for platforms: locks this connection to one connected account. Leave it empty to reach all of them.

## Connect in Awwtomation

- Open Marketplace, pick Airwallex, then follow "Connect Airwallex".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Airwallex" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Airwallex connector as Connected with your business name (marked sandbox for a sandbox key), and says whether payments and transfers move real money.

## Troubleshooting

### Airwallex did not accept this Client ID and API key

Cause: One of the values was cut short, the key was regenerated or deleted, or the key is limited to certain IP addresses.

Fix: Copy the Client ID again, regenerate the API key if you no longer have it, and remove any IP limit on the key.

### A tool says the API key is not allowed to do this

Cause: The key's scopes do not cover that product, or the product is not on for your account.

Fix: The message names the scope. Edit the key in Settings, Developer, API keys and add it; the change applies from the next call. Your Airwallex contact can switch a product on.

### Balances and transfers are refused, but Billing works

Cause: The key has no account-level access, which happens when it is linked to several accounts and the connection does not name one.

Fix: Connect again and, under More options, add the account as Account ID. It starts acct_ and is in Settings, Account details.

### Nothing with that id was found

Cause: Live and sandbox are separate: an id from one does not exist on the other.

Fix: Check which system the connection is on (its name says sandbox when it is) and use an id from there.

### A card number was refused

Cause: Awwtomation never accepts full card numbers or CVCs.

Fix: Use a saved payment consent, a card id for an issued card, a payment link or Airwallex's own checkout.

---

Source: https://www.docs.awwtomation.com/docs/integrations/airwallex/