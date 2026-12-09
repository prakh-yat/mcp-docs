# Wave setup for Awwtomation

You paste one value into Awwtomation: a Full Access Token from a small application you make in Wave's developer portal. It takes about three minutes and needs no review or paid plan. If your login has several businesses, you then pick the one to connect.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://gql.waveapps.com/graphql/public (GraphQL, Bearer token)
- Credentials screen: https://developer.waveapps.com/hc/en-us/articles/50869865197460-Manage-applications
- Provider docs: https://developer.waveapps.com/hc/en-us/articles/50682277703188-3-Authentication

## What you need

- A Wave account you can sign in to, with at least one business
- Nothing to install. The application you make is only a place for the token to live, so any name will do
- A minute to copy the token when it is created

## Get your Wave credentials

### 1. Open Manage Applications

Sign in to Wave, open Wave's developer portal and choose Manage Applications from the left navigation. If you already have an application there, skip to the step that creates the token.

Screen: https://developer.waveapps.com/hc/en-us/articles/50869865197460-Manage-applications

### 2. Create the application

Click Get started and complete the form. Any name works, such as Awwtomation. If it asks for a redirect URI, enter https://awwtomation.com: a Full Access Token never uses it. Accept the terms and click Create application. Wave then shows a Client ID and Client Secret, which you do not need here.

### 3. Create the token

Open your application from Manage Applications and click Create token. Copy the token and keep it private: it acts as you, with everything your Wave login can do, in every business you own. The Client ID and Client Secret on this page are not the token.

### 4. Paste the token into Awwtomation

In Awwtomation open Marketplace, find Wave, click Connect and paste the token into Full Access Token. Awwtomation checks it against Wave and stores it encrypted.

### 5. Choose your business

Awwtomation lists the businesses your login owns. Pick the one to connect and the workspace it belongs in. The connection stays locked to that business, even though the token could reach the others. To connect a second business, choose it for a different workspace.

## Fields Awwtomation asks for

- Full Access Token (fullAccessToken) [required]: In Wave's developer portal open Manage Applications. If you have no application yet, click Get started, fill in the form and click Create application. Then open the application and click Create token. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Wave", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Wave, then follow "Connect Wave".
- After sign-in, choose the businesses to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Wave" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Wave" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation reads your user and the business you picked, and names the connection after the business. It also notes when the business cannot email invoices yet. Asking the AI who owes you money confirms it works.

## Troubleshooting

### "Wave did not accept this token. In Wave's developer portal open Manage Applications, open your application, click Create token, and paste the new token. A revoked token stops working at once."

Cause: Part of the token was missed when copying, the token was revoked, or the Client ID or Client Secret was pasted instead.

Fix: Create a new token on your application, copy the whole value and paste it into Awwtomation.

### "Your Wave login cannot reach this business any more."

Cause: The business was removed, or the token belongs to a different Wave login.

Fix: Create a token while signed in to the login that owns the business, then reconnect Wave in Awwtomation.

### An invoice will not send

Cause: Wave sends only an approved invoice, and only if email sending is turned on for the business.

Fix: Ask the AI to approve the invoice first. If it still fails, the connection profile says whether the business can email invoices. Check that in Wave, or mark the invoice as sent and send it yourself.

### "Wave refused to renew this sign-in"

Cause: On a sign-in connection, the business no longer has an active Pro or Wave Advisor subscription.

Fix: Renew the subscription, or reconnect Wave with a Full Access Token.

### The AI cannot find bills, reports or past transactions

Cause: Wave's API does not offer them. It can add income and expenses but not read them back, and it reads vendors without changing them.

Fix: Do those in Wave itself.

---

Source: https://www.docs.awwtomation.com/docs/integrations/wave/