# Square setup for Awwtomation

You end up pasting the access token of an app in your Square Developer Console. Making the app is free, takes a minute and Square reviews nothing; Awwtomation works out on its own whether the token is a production or a sandbox one.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://connect.squareup.com
- Credentials screen: https://developer.squareup.com/apps
- Provider docs: https://developer.squareup.com/docs/build-basics/access-tokens

## What you need

- The Square account of the business you want to connect (any Square plan, including the free one)
- Sign-in to the Square Developer Console with that account; it is free and needs no approval
- Taking real card payments needs the Square account activated for payments (squareup.com/activation); reading sales, orders and customers does not

## Get your Square credentials

### 1. Sign in to the Developer Console

Go to `developer.squareup.com/apps` and sign in with the Square account of the business you want to connect. The Applications page lists the apps on that account; a new developer account may already have one from sign-up.

Screen: https://developer.squareup.com/apps

### 2. Create an application for Awwtomation

On the Applications page, create a new application and give it an Application name such as `Awwtomation` (you can change it later). Square opens the new application. Creating it is free and nothing is sent for review.

Screen: https://developer.squareup.com/apps

### 3. Copy the Production access token

In the application's left pane choose Credentials. At the top of the page choose Production, then in the Production Access token box choose Show and copy the token (it starts with `EAAA`). To connect Square's test account instead, choose Sandbox at the top and copy the Sandbox Access token.

Screen: https://developer.squareup.com/apps

### 4. Connect in Awwtomation

Paste the token into Awwtomation's Square form and click Connect Square. Awwtomation checks it with Square, finds out whether it is a production or a sandbox token, and shows the business it belongs to with its active locations.

Screen: https://developer.squareup.com/docs/build-basics/access-tokens

## Fields Awwtomation asks for

- Access token (accessToken) [required]: At developer.squareup.com/apps, sign in with your Square account, create an app (any name, free) or open one, choose Credentials, keep Production selected at the top, then Show and copy the Access token. For Square's test account use the Sandbox access token instead. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Square", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Square, then follow "Connect Square".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Square" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Square" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Square connector as Connected with the business name (marked sandbox for a sandbox token) and how many active locations the business has.

## Troubleshooting

### Square did not accept this access token

Cause: Only part of the token was copied, it was replaced in the Developer Console, or it belongs to a different Square account.

Fix: Open the application's Credentials page, choose Show next to the Production Access token and copy all of it again.

### The form says it is an Application ID or Application secret

Cause: The Application ID (sq0idp-) sits on the same page, and the Application secret (sq0csp-) on the OAuth page; neither is the token.

Fix: Copy the value in the Production Access token box (or the Sandbox Access token box) instead.

### Nothing with that id was found

Cause: Production and the sandbox are separate: a payment, order or customer id from one does not exist in the other.

Fix: Check whether the connection is the sandbox (its name ends in sandbox), and connect the production token for real business data.

### Card payments are refused on a new Square account

Cause: The Square account is not activated for payments yet.

Fix: Activate it at squareup.com/activation, then try again. Recording cash or other outside payments works without it.

### Creating a booking is refused

Cause: Writing bookings for any team member through an app needs Square Appointments Plus or Premium.

Fix: Upgrade the Appointments plan in the Square Dashboard, or create the booking in Square Appointments directly.

---

Source: https://www.docs.awwtomation.com/docs/integrations/square/