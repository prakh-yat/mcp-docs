# Zoho Books setup for Awwtomation

You paste the Client ID and Client secret of a Server-based Application you register in the Zoho API Console, then sign in with Zoho and pick the Zoho Books organization to connect.

- Auth: OAuth authorization
- Setup time: 6 min
- API base URL: https://www.zohoapis.com/books/v3
- Credentials screen: https://api-console.zoho.com/
- Provider docs: https://www.zoho.com/books/api/v3/oauth/

## What you need

- A Zoho Books organization on any plan.
- A Zoho Books user role that can see what the AI should work with. An admin reaches everything.
- Knowing which Zoho data center your account lives in: the domain you sign in at, such as zoho.com, zoho.eu, zoho.in or zoho.com.au.
- Awwtomation's callback URL from the connect form: https://app.awwtomation.com/api/providers/zoho-books/callback

## Get your Zoho Books credentials

### 1. Open the API Console for your data center

Sign in at api-console.zoho.com as the Zoho user whose Zoho Books access the AI should have. If your Zoho account lives in another data center, use that data center's console instead, for example api-console.zoho.eu, api-console.zoho.in or api-console.zoho.com.au. Click Get Started on your first visit, or Add Client if you already have clients.

Screen: https://api-console.zoho.com/

### 2. Choose Server-based Applications

Pick Server-based Applications and click Create Now. Awwtomation signs you in through a redirect, so the other client types, Self Client included, cannot complete the connection.

Screen: https://api-console.zoho.com/

### 3. Name the client and add Awwtomation's redirect URI

Enter a Client Name such as `Awwtomation` and any Homepage URL, for example `https://app.awwtomation.com`. Paste `https://app.awwtomation.com/api/providers/zoho-books/callback` into Authorized Redirect URI, then click Create.

Screen: https://api-console.zoho.com/

### 4. Copy the Client ID and Client Secret

Open the Client Secret tab and copy Client ID (it starts with `1000.`) and Client Secret. You only need the Settings tab if people in other data centers will sign in through this client: there you can turn on Multi-DC and tick their data centers.

Screen: https://api-console.zoho.com/

### 5. Paste both values into Awwtomation, sign in and pick the organization

In Awwtomation, paste the values into Client ID and Client secret. Only if you created the client outside zoho.com, open More options and type that data center into Zoho data center, for example `EU`, `IN` or `AU`. Click Sign in with Zoho and accept the permissions. Awwtomation then lists your Zoho Books organizations: pick the one to connect and the workspace it belongs in.

## Fields Awwtomation asks for

- Client ID (clientId) [required]: The "Client ID" on your app's Client Secret tab.
- Client secret (clientSecret) [required]: The "Client Secret" on the same tab. Stored encrypted and used only on the server.
- Zoho data center (dataCenter): Leave empty for zoho.com

## Callback URL to register

https://app.awwtomation.com/api/providers/zoho-books/callback

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Zoho", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Zoho Books, then follow "Connect Zoho Books".
- After sign-in, choose the organizations to connect and a workspace for each; each becomes its own connection.
- Click "Sign in with Zoho" and approve at Zoho Books. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Zoho Books" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- ZohoBooks.accountants.READ
- ZohoBooks.banking.READ
- ZohoBooks.bills.READ
- ZohoBooks.categories.READ
- ZohoBooks.contacts.READ
- ZohoBooks.creditnotes.READ
- ZohoBooks.customerpayments.READ
- ZohoBooks.debitnotes.READ
- ZohoBooks.deliverychallans.READ
- ZohoBooks.estimates.READ
- ZohoBooks.expenses.READ
- ZohoBooks.fixedasset.READ
- ZohoBooks.invoices.READ
- ZohoBooks.items.READ
- ZohoBooks.projects.READ
- ZohoBooks.purchaseorders.READ
- ZohoBooks.purchasereturns.READ
- ZohoBooks.salesorders.READ
- ZohoBooks.settings.READ
- ZohoBooks.vendorpayments.READ
- ZohoBooks.accountants.ALL
- ZohoBooks.banking.ALL
- ZohoBooks.bills.ALL
- ZohoBooks.categories.CREATE
- ZohoBooks.categories.UPDATE
- ZohoBooks.categories.DELETE
- ZohoBooks.contacts.ALL
- ZohoBooks.creditnotes.ALL
- ZohoBooks.customerpayments.ALL
- ZohoBooks.custommodules.ALL
- ZohoBooks.debitnotes.ALL
- ZohoBooks.deliverychallans.CREATE
- ZohoBooks.deliverychallans.UPDATE
- ZohoBooks.deliverychallans.DELETE
- ZohoBooks.estimates.ALL
- ZohoBooks.expenses.ALL
- ZohoBooks.fixedasset.CREATE
- ZohoBooks.fixedasset.UPDATE
- ZohoBooks.fixedasset.DELETE
- ZohoBooks.invoices.ALL
- ZohoBooks.items.CREATE
- ZohoBooks.items.UPDATE
- ZohoBooks.items.DELETE
- ZohoBooks.projects.ALL
- ZohoBooks.purchaseorders.ALL
- ZohoBooks.purchasereturns.CREATE
- ZohoBooks.purchasereturns.UPDATE
- ZohoBooks.purchasereturns.DELETE
- ZohoBooks.salesorders.ALL
- ZohoBooks.settings.ALL
- ZohoBooks.vendorpayments.ALL

## Verify

Awwtomation shows Zoho Books as Connected under your organization's name, and zoho_books_get_organization returns that organization with its currency and time zone while zoho_books_list_contacts lists its customers and vendors.

## Troubleshooting

### "Zoho did not accept the Client ID and Client secret for the United States data center"

Cause: The client was created in another data center's console, such as api-console.zoho.eu, while **Zoho data center** was left empty, or one of the values was mistyped.

Fix: Type that data center (EU, IN, AU, JP, CA, SA, UK, AE, SG or CN) into **Zoho data center** under **More options**, or turn on Multi-DC on the client's **Settings** tab. Recopy both values from the **Client Secret** tab.

### "Zoho rejected the redirect URI"

Cause: The client's **Authorized Redirect URI** does not exactly match Awwtomation's callback.

Fix: Open the client in the API Console, correct **Authorized Redirect URI** on the **Client Details** tab to `https://app.awwtomation.com/api/providers/zoho-books/callback`, save, and connect again.

### "The Zoho sign-in expired before it could be completed"

Cause: Zoho's authorization codes last two minutes, and the consent screen was left open too long.

Fix: Click **Sign in with Zoho** again and accept the consent screen without waiting.

### "This Zoho account has no Zoho Books organization"

Cause: You signed in with a Zoho account that has no Zoho Books organization in that data center.

Fix: Sign in with the Zoho account you use for Zoho Books, or start a Zoho Books organization first.

### "Zoho Books refused to list your organizations"

Cause: The permissions were not all accepted, or your Zoho Books role cannot see settings.

Fix: Connect again and accept every permission on the consent screen, or ask an admin to connect.

### A working connection stops with "Zoho no longer accepts this connection's authorization"

Cause: The refresh token was revoked, the password changed, or more than 20 connections were made for the same Zoho user, which makes Zoho retire the oldest.

Fix: Disconnect and reconnect Zoho Books.

### A tool answers that it exceeded a call limit

Cause: Zoho Books counts calls per organization: 100 a minute, a daily limit that depends on the plan, and a limit on calls at the same time.

Fix: Wait a minute for the per-minute limit, or until tomorrow for the daily one. Filter lists and use larger pages to spend fewer calls.

---

Source: https://www.docs.awwtomation.com/docs/integrations/zoho-books/