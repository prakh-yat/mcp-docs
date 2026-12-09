# Cin7 Core setup for Awwtomation

Your Cin7 Core Account ID and the Key of an API application you add under Integrations, API. Both sit on the same page.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://inventory.dearsystems.com/ExternalApi/v2
- Credentials screen: https://inventory.dearsystems.com/ExternalAPI
- Provider docs: https://dearinventory.docs.apiary.io/

## What you need

- A Cin7 Core account (trial accounts work too). This is Cin7 Core, formerly DEAR Inventory, not Cin7 Omni
- A Cin7 Core user who can open Integrations, usually an administrator

## Get your Cin7 Core credentials

### 1. Open Integrations, then API

In Cin7 Core, open Integrations and choose API. The direct link is `inventory.dearsystems.com/ExternalAPI`.

Screen: https://inventory.dearsystems.com/ExternalAPI

### 2. Add an API application for Awwtomation

Click +, name the application Awwtomation and save. Each application gets its own Key and its own rate limit, so a separate one keeps Awwtomation from slowing your other integrations.

Screen: https://inventory.dearsystems.com/ExternalAPI

### 3. Copy the Account ID and the Key

Copy the Account ID from the top of the page and the new application's Key. Treat both like a password: together they open your Cin7 Core company.

Screen: https://inventory.dearsystems.com/ExternalAPI

### 4. Paste both into Awwtomation

In Awwtomation, open the Cin7 Core connector, put the Account ID in Account ID and the Key in Application Key, then click Connect.

## Fields Awwtomation asks for

- Account ID (accountId) [required]: In Cin7 Core open Integrations → API. The Account ID is shown at the top of that page.
- Application Key (applicationKey) [required]: On the same page, click + to add an API application, name it Awwtomation, and copy its Key. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Cin7 Core, then follow "Connect Cin7 Core".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Cin7 Core" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Cin7 Core as Connected with your company name. Asking for stock on hand returns your products and locations.

## Troubleshooting

### 401 or 403 Incorrect credentials

Cause: The Account ID and Key come from different companies, or the API application was deleted.

Fix: Open Integrations, API in the company you want to connect and copy both values from that one page again.

### Account ID rejected before connecting

Cause: Something other than the Account ID was pasted, such as the company name.

Fix: The Account ID is a GUID like 704ef231-cd93-49c9-a201-26b4b5d0d35b, shown at the top of Integrations, API.

### 429 Too Many Requests

Cause: Cin7 Core allows 60 calls a minute per API application, and another integration may be sharing the same key.

Fix: Give Awwtomation its own API application. Requests that hit the limit are retried automatically.

### You use Cin7 Omni

Cause: Cin7 Omni is a different product with a different API.

Fix: Use the Cin7 Omni connector in Awwtomation instead.

---

Source: https://docs.awwtomation.com/docs/integrations/cin7-core/