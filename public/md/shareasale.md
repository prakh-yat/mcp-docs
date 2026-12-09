# ShareASale setup for Awwtomation

ShareASale closed on 6 October 2025 and its accounts moved to Awin, so you connect your Awin login. You paste one value into Awwtomation: your personal Awin API token, from API Credentials in your user menu. If your login belongs to several publisher or advertiser accounts, you then choose which one the connection is for.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.awin.com
- Credentials screen: https://ui.awin.com/awin-api
- Provider docs: https://help.awin.com/docs/comparison-between-shareasale-and-awin-apis

## What you need

- An Awin login. Awin moved eligible ShareASale accounts across and sent an invitation email. If you did not get one, you can register with Awin directly
- Nothing to apply for as a publisher: your token works as soon as you show it
- As an advertiser, the Accelerate or Advanced plan, or an Access login listed on more than one programme
- Old ShareASale tokens and secrets are not used, and do not work

## Get your ShareASale credentials

### 1. Sign in to Awin, not ShareASale

ShareASale's site now redirects to Awin, and ShareASale logins no longer open anything. Sign in to Awin with the account Awin set up when it upgraded you. Then open your user menu at the top right and select API Credentials, or go straight to ui.awin.com/awin-api. If you see no account there, ask your admin to add you.

Screen: https://ui.awin.com/awin-api

### 2. Show and copy your token

Enter the password you use to sign in and select Show my API token. Awin creates the token the first time and shows it. Copy it. It works like a password and reaches every Awin account your login belongs to, so keep it out of chats and shared files.

Screen: https://help.awin.com/apidocs/api-authentication

### 3. Paste the token into Awwtomation and choose the account

In Awwtomation, open ShareASale, paste the token into API token and connect. Awwtomation checks it with Awin and lists the accounts your login belongs to; choose the one this connection is for. Your ShareASale merchant account is now an Awin advertiser account, and your affiliate account is now an Awin publisher account. The connection is then locked to that account.

### 4. Optional: add a product feed key

Only for publishers who want Awin's standard product feeds. Enhanced feeds need no key. In Awin, open Toolbox, then Create-a-Feed, choose a language and a feed, go through column selection, and copy the generated link. In Awwtomation, open More options and paste the whole link into Product feed key. Awwtomation takes the key out of it. This key is separate from your API token.

Screen: https://help.awin.com/developers/docs/downloading-feeds-using-create-a-feed

## Fields Awwtomation asks for

- API token (apiToken) [required]: In Awin, open your user menu at the top right, then API Credentials. Enter your password, choose Show my API token, then copy it. Stored encrypted. Your old ShareASale token and secret will not work here.
- Product feed key (optional) (feedApiKey): Only for publishers reading Awin's standard product feeds. In Awin, open Toolbox, then Create-a-Feed, and paste the download link. Enhanced feeds need no key. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick ShareASale, then follow "Connect ShareASale".
- After sign-in, choose the accounts to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect ShareASale" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the connection Verified with the Awin account's name, and records whether it is a publisher or an advertiser and your role in it. Asking the AI how much commission is pending returns totals by currency.

## Troubleshooting

### Awin did not accept this token

Cause: undefined

Fix: ShareASale tokens and secrets do not work here. Open API Credentials in Awin, enter your password, and copy your Awin API token. If it was revoked, a new one is made when you show it.

### I have no Awin login

Cause: undefined

Fix: Check your spam folder for Awin's invitation email. Awin says it upgraded publishers it approved who had registered after January 2023, been active since January 2024, or had five or more approved partnerships. Anyone else can register with Awin directly.

### My old merchant or affiliate id is refused

Cause: undefined

Fix: Upgraded advertisers received a new Awin id in place of their ShareASale Merchant ID. Use the account you chose when connecting: Awwtomation fills in its id.

### A date like 02/10/2025 is refused

Cause: undefined

Fix: ShareASale used month, day, year. Use a form like 2025-02-10. Transactions cover 31 days a call, and reports 400 days.

### An old ShareASale action has no tool

Cause: undefined

Fix: Ask the AI what the action became. Some, such as approving affiliates or reading a ledger, have no call in Awin's API, and the answer says so and where to go instead.

### Awin allows 20 API calls a minute

Cause: undefined

Fix: The limit is per person and covers everything using your token, including any other tool you connected with it. Wait a minute and try again.

### Advertiser tools are refused with 403

Cause: undefined

Fix: Awin offers its advertiser APIs on the Accelerate and Advanced plans. Check your plan with your Awin contact.

---

Source: https://www.docs.awwtomation.com/docs/integrations/shareasale/