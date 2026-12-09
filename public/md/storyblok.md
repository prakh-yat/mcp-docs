# Storyblok setup for Awwtomation

You paste one value into Awwtomation: a Storyblok personal access token, made under My account, Account settings, Personal access tokens. You then choose which space the connection is for.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://mapi.storyblok.com/v1
- Credentials screen: https://app.storyblok.com/#/me/account?tab=token
- Provider docs: https://www.storyblok.com/docs/api/management

## What you need

- A Storyblok account with at least one space, on any plan, the free Starter plan included
- A role in that space that allows what you want the AI to do: the token can never do more than you can

## Get your Storyblok credentials

### 1. Open your personal access tokens

Sign in to [Storyblok](https://app.storyblok.com/#/me/account?tab=token), open My account, then Account settings, then Personal access tokens. The link above opens that page directly. This is your account's page, not the Access Tokens page inside a space's settings, whose tokens only read content.

Screen: https://app.storyblok.com/#/me/account?tab=token

### 2. Name the token and choose what it can reach

Click + Generate New Token and enter a name such as Awwtomation. For every tool to work, choose Full user permission, or All spaces with every scope ticked. To limit it, choose Only selected spaces and just the scopes you want, and keep Spaces, because Awwtomation uses it to list your spaces and read published content. An expiration date is optional: when it passes, you connect again with a new token.

Screen: https://app.storyblok.com/#/me/account?tab=token

### 3. Copy the token

Click Generate Token, then copy the token. Do this now: Storyblok shows it only once. After that you can rename it, and every other setting is read-only.

Screen: https://app.storyblok.com/#/me/account?tab=token

### 4. Paste the token into Awwtomation and choose the space

In Awwtomation, paste the token into Personal access token and connect. Awwtomation checks it, lists the spaces it reaches across Storyblok's regions, and you choose the space this connection is for (each one goes into its own Awwtomation workspace). The connection is then locked to it. You never need to pick a region.

## Fields Awwtomation asks for

- Personal access token (token) [required]: In Storyblok: My account, Account settings, Personal access tokens, Generate New Token. Give it a name, generate it, then copy it. This is not the Access Tokens page inside a space. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Storyblok, then follow "Connect Storyblok".
- After sign-in, choose the spaces to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Storyblok" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Storyblok connection Verified with your space's name and records its plan and data region. Asking the AI for an overview of the space returns its languages, how many stories and assets it holds, and its content types.

## Troubleshooting

### Storyblok did not accept this token

Cause: undefined

Fix: It expired, was revoked, or was not copied whole. Tokens cannot be viewed twice, so generate a new one and paste that. Make sure it is a personal access token from your account, not a token from a space's Access Tokens page.

### This token reaches no spaces

Cause: undefined

Fix: The token was limited to no space or left out the Spaces scope, or your account has no space yet. Generate a new token with the Spaces scope and at least one space.

### A tool says it needs a scope

Cause: undefined

Fix: Scopes cannot be changed on an existing token. Generate a new one that includes that scope and connect again.

### Reading published content says the token may not look it up

Cause: undefined

Fix: Awwtomation finds the space's own read-only token using your personal token, which needs the Spaces scope. Generate a new token with that scope. If the space has no Preview token, create one under Settings, Access Tokens.

### Storyblok is limiting requests

Cause: undefined

Fix: The Management API allows 3 requests a second on the Starter plan and 6 on paid plans. Wait a few seconds and try again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/storyblok/