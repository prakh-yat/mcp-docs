# PagerDuty setup for Awwtomation

A PagerDuty API key: a General Access key made by an Admin or the Account Owner, or a User Token made by any user.

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://app.pagerduty.com/
- Provider docs: https://docs.pagerduty.com/developer/authentication

## What you need

- A PagerDuty account
- An Admin or Account Owner role for a General Access key, or any user role for a User Token

## Get your PagerDuty credentials

### 1. Create a General Access key

Sign in to PagerDuty, open Integrations, then Developer Tools, then API Access Keys, and click Create New API Key. Give it a description such as Awwtomation. Leave Read-only API Key unticked if your AI may acknowledge, resolve or open incidents; tick it for a connection that only reads. Click Create Key and copy the key straight away: PagerDuty shows it only once. Only Admins and the Account Owner see this page.

Screen: https://docs.pagerduty.com/account-admin/api-access-keys

### 2. Or create a User Token

If you are not an Admin, open your user icon, then My Profile, then User Settings. Under API Access, click Create API User Token, give it a description, click Create Key and copy it. A User Token acts with your own role, and the changes your AI makes are recorded against you.

Screen: https://docs.pagerduty.com/account-admin/api-access-keys

### 3. Paste it into Awwtomation

In Awwtomation, open the PagerDuty connector, fill in the field and click Connect. Paste the key into API key. With a General Access key, also open the advanced options and enter Your PagerDuty email, the email you sign in with: PagerDuty needs it to record new incidents, notes and status updates against a person. Leave Region on Automatic: Awwtomation finds out whether your account is in the US or the EU. Awwtomation checks the connection with PagerDuty straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: An Admin or the Account Owner opens Integrations, then Developer Tools, then API Access Keys, and clicks Create New API Key. Give it a description, leave Read-only API Key unticked if your AI may make changes, and click Create Key. Copy it right away: PagerDuty shows it only once. Or any user opens their avatar, My Profile, User Settings and clicks Create API User Token, which acts with that user's role. Stored encrypted and used only on our servers.
- Your PagerDuty email (email): Only for a General Access key: the email you sign in to PagerDuty with. PagerDuty needs a user's email on writes it records against a person, such as new incidents, notes and status updates. A User Token uses its own user's email, so leave this empty.
- Region (region): Leave on Automatic: Awwtomation tries both PagerDuty service regions and keeps the one your account is in. EU accounts open PagerDuty at an address ending in .eu.pagerduty.com.

## Connect in Awwtomation

- Open Marketplace, pick PagerDuty, then follow "Connect PagerDuty".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect PagerDuty" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows PagerDuty as Connected with your account address (for example yourcompany.pagerduty.com), or your name on it for a User Token. Ask the AI which incidents are open, or who is on call right now, to try it.

## Troubleshooting

### 401 Unauthorized

Cause: PagerDuty did not accept the key: it was deleted, copied incompletely, or it is a service's Integration Key rather than an API key.

Fix: Create a new General Access key or User Token and reconnect. Integration Keys (32 characters) are only for sending events.

### 403 Forbidden

Cause: PagerDuty knows the key but refused the request: the key is read-only, the user's role cannot make that change, or the plan does not include the feature.

Fix: Create a key with Read-only API Key unticked, or a User Token for a user with a responder role or higher, then reconnect.

### No user on this PagerDuty account has the email

Cause: The email in Your PagerDuty email does not belong to a user on this account.

Fix: Enter the email you sign in to PagerDuty with, or leave the field empty.

### 400 Bad Request when creating incidents or notes

Cause: PagerDuty needs a user's email (the From header) on these changes, and a General Access key has none.

Fix: Reconnect with Your PagerDuty email filled in, or use a User Token.

### 404 Not Found

Cause: Region is set to the wrong PagerDuty region for this account.

Fix: Set Region to Automatic and reconnect.

### 429 Too Many Requests

Cause: PagerDuty limits each key to about 960 requests a minute.

Fix: Wait a minute and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/pagerduty/