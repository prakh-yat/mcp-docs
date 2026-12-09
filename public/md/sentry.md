# Sentry setup for Awwtomation

You paste one value into Awwtomation: a Sentry personal token, made under Settings, Account, Personal Tokens. If you belong to several organizations, you then choose which one the connection is for.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://us.sentry.io/api/0 and https://de.sentry.io/api/0, chosen by your organization's data region. Some integration routes are on https://sentry.io/api/0.
- Credentials screen: https://sentry.io/settings/account/api/auth-tokens/
- Provider docs: https://docs.sentry.io/api/auth/

## What you need

- A Sentry account on any plan, the free Developer plan included
- To change settings or delete things, a role in the organization that allows it: a token can only do what the person who made it can
- For a self-hosted Sentry, its address, reachable from the internet over https

## Get your Sentry credentials

### 1. Open Personal Tokens

Sign in to [Sentry](https://sentry.io), click your name at the top of the sidebar and choose User settings, then Personal Tokens under API. The link above opens the page directly. Click Create New Token.

Screen: https://sentry.io/settings/account/api/auth-tokens/

### 2. Name the token and choose its permissions

Enter a name such as Awwtomation. For reading only, set Project, Team, Issue & Event, Organization, Member and Alerts to Read. So the AI can also resolve issues and make releases, set them to Admin, Release to Admin and Alerts to Read & Write. Sentry does not let you edit a personal token later. Click Create Token.

Screen: https://sentry.io/settings/account/api/auth-tokens/new-token/

### 3. Copy the token

Copy the token now. It starts with sntryu_, and Sentry shows it only once.

Screen: https://sentry.io/settings/account/api/auth-tokens/

### 4. Paste the token into Awwtomation and choose the organization

In Awwtomation, paste the token into Personal token and connect. Awwtomation checks it and lists your organizations from Sentry's US and EU regions. Choose the organization this connection is for (each one goes into its own Awwtomation workspace). The connection is then locked to it. For a self-hosted Sentry, make the token there and enter the address under More options first.

## Fields Awwtomation asks for

- Personal token (authToken) [required]: In Sentry, open Settings, Account, Personal Tokens, then Create New Token. Sentry shows it only once. Stored encrypted.
- Sentry address (self-hosted only) (sentryUrl): Leave empty for sentry.io, in any region. For a self-hosted Sentry, enter its address and paste a token made there.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Sentry", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Sentry, then follow "Connect Sentry".
- After sign-in, choose the organizations to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Sentry" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Sentry" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Sentry connection Verified with your organization's name and records its region, your name, and the permissions the token holds. Asking the AI what is going wrong in Sentry today returns your most frequent unresolved issues.

## Troubleshooting

### Sentry did not accept this token

Cause: undefined

Fix: The token was revoked, or was not copied whole. Sentry shows a token only once, so make a new one under Personal Tokens and paste that.

### That is a DSN

Cause: undefined

Fix: A DSN looks like a link and only sends errors to Sentry. Make a personal token under Personal Tokens instead.

### That is an organization token

Cause: undefined

Fix: Tokens starting with sntrys_ only work for uploading releases and source maps. Make a personal token instead. Tokens from an internal integration also work, and last when the person who made them leaves.

### This token cannot read organizations

Cause: undefined

Fix: Make a new token with Organization set to Read or higher: personal tokens cannot be edited.

### A call answers that it needs a permission

Cause: undefined

Fix: The answer names the permission. Make a new token with it, then reconnect in Awwtomation. If the token already has it, your role, your plan or single sign-on is the reason.

### Your own Sentry cannot be reached

Cause: undefined

Fix: Awwtomation connects from the internet over https, so a self-hosted Sentry must be reachable from outside with a valid certificate. Addresses on a private network are refused.

---

Source: https://www.docs.awwtomation.com/docs/integrations/sentry/