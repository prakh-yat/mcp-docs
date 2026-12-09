# Drip setup for Awwtomation

You paste one Drip API token from your own User Settings page. There is no app to create and no approval to wait for. If you can open several Drip accounts, you choose which one each connection is for.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.getdrip.com
- Credentials screen: https://www.getdrip.com/user/edit
- Provider docs: https://developer.drip.com/#authentication

## What you need

- A Drip account you can sign in to
- If Drip says API access is not enabled for your account, ask support@drip.com to turn it on

## Get your Drip credentials

### 1. Open User Settings

Sign in to Drip, open Settings, then User Settings. The link below goes straight there once you are signed in.

Screen: https://www.getdrip.com/user/edit

### 2. Copy your API Token

Scroll to API Token near the bottom of the page and copy the token shown. Copy this one rather than generating a new one: a new token stops anything still using the old one, such as another integration you already run.

Screen: https://www.getdrip.com/user/edit

### 3. Paste the token into Awwtomation

Paste it into API token and connect. Awwtomation checks it with Drip and lists the accounts it can open. If there are several, choose which ones to connect; each becomes its own connection, bound to that account. You never type an account ID.

## Fields Awwtomation asks for

- API token (accessToken) [required]: In Drip: open Settings, then User Settings, and copy the API Token near the bottom of the page. Copy the one shown: generating a new one stops anything using the old one. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Drip", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Drip, then follow "Connect Drip".
- After sign-in, choose the accounts to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Drip" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Drip" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Drip as Verified with your account's name as the label. Ask for your account overview: drip_account_overview returns your active, unsubscribed and undeliverable people instead of an authentication error.

## Troubleshooting

### "Drip did not accept this API token"

Cause: The token was cut short, or someone generated a new one since you copied it, which cancels the old one.

Fix: Copy the API Token again from User Settings in Drip and paste it whole.

### "Drip refused this token. API access may be off for your account"

Cause: API access is not switched on for this Drip account.

Fix: Ask support@drip.com to turn on API access, then connect again.

### "This Drip login can no longer open the account"

Cause: Your Drip user was removed from that account after you connected it.

Fix: Ask the account's owner to add you again, or connect another account.

### A connection that worked stops working

Cause: A new API token was generated in Drip. That cancels the token Awwtomation holds.

Fix: Copy the new token from User Settings and reconnect Drip in Awwtomation.

### Drip refuses an email with a message about unsubscribe or postal address

Cause: Drip requires an unsubscribe tag and a postal address tag in the HTML itself. Filling in a postal address field is not enough.

Fix: Add {{ unsubscribe_link }} and {{ inline_postal_address }} to the email's footer.

### A person cannot be found, though they exist in Drip

Cause: Drip's person endpoints only work with active people, so an unsubscribed person can read as not found.

Fix: Use drip_list_subscribers with status=all to see them.

---

Source: https://www.docs.awwtomation.com/docs/integrations/drip/