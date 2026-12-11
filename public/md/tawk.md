# tawk.to setup for Awwtomation

You end up pasting a single tawk.to REST API key, created under Edit Profile, Rest API Keys once tawk.to has enabled REST API access for your account.

- Auth: API credentials
- Setup time: 5 min, after tawk.to enables REST API access for your account
- API base URL: https://api.tawk.to/v1
- Credentials screen: https://dashboard.tawk.to/
- Provider docs: https://help.tawk.to/article/rest-api

## Approval required before this works

tawk.to's REST API is in Alpha and key creation is enabled on request: ask through tawk.to's REST API access request form or support, and the REST API Keys screen appears in your account once it is turned on.

- Typical wait: Not published. tawk.to gives no turnaround for enabling REST API access; once it is on, there is no further wait.
- Cost: No charge is stated. Neither the REST API help article nor the beta access request form names a fee or a plan requirement, and tawk.to publishes no API pricing.
- Blocked until approved: Everything on the REST API: properties, chats, tickets, contacts, members, widgets, webhooks, metrics and the Knowledge Base. Until access is enabled the REST API Keys item does not appear under Edit Profile.
- Works meanwhile: The tawk.to JavaScript API (Tawk_API) works immediately on any account with no approval - widget control, visitor attributes, tags, and event hooks such as onChatStarted/onChatEnded. Webhooks configured per property in Administration also work without applying, so inbound event-driven integrations can be built while you wait.

## What you need

- A tawk.to account (the REST API is free, but key creation is enabled on request)
- REST API access enabled by tawk.to. You submit the REST API access request form (or ask tawk.to support) and wait for approval
- Desktop or laptop browser. tawk.to says the REST API Keys screen is not available in the mobile apps
- The tawk.to email address of the user who will hold the key (asked for on the request form)

## Get your tawk.to credentials

### 1. Request REST API access

tawk.to's REST API is in Alpha and creating keys is off until tawk.to enables it. Open the REST API access request form and fill in the tawk.to email address of the user requiring access. Pick Internal purposes, then click Request access. You can also ask tawk.to support in live chat.

Screen: https://www.tawk.to/rest-api-beta-access-request/

### 2. Open Edit Profile in the dashboard

Sign in at dashboard.tawk.to and click your profile image in the lower-left corner. Click Edit Profile.

Screen: https://dashboard.tawk.to/

### 3. Create a key under Rest API Keys

In the left menu of Edit Profile, click Rest API Keys. Click Create Key. The new key appears in the list.

### 4. Copy the key into Awwtomation

Copy the new key from the list. Paste it into the REST API key field on the Awwtomation tawk.to connect form. Keep the key on the server side only: anyone who has it can call the API as you.

## Fields Awwtomation asks for

- REST API key (apiKey) [required]: First request REST API access through the request form linked from help.tawk.to/article/rest-api; once approved, Rest API Keys appears in your profile. In the tawk.to dashboard click your profile image (lower left), then Edit Profile, Rest API Keys, Create Key, and paste the key here. It acts as your user, with your access. Sent as HTTP Basic auth (key as username, empty password), stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick tawk.to, then follow "Connect tawk.to".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect tawk.to" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows tawk.to as Connected, labelled with your first property, and the chat, ticket, contact, member, widget, tab, Knowledge Base, webhook and metrics tools appear. Under the hood Awwtomation calls POST https://api.tawk.to/v1/agent.me and then property.list.

## Troubleshooting

### There is no Rest API Keys tab in Edit Profile

Cause: REST API access has not been enabled for your account yet, or you are signed in as a different tawk.to user than the one named on the request form.

Fix: Wait for tawk.to's approval, sign in as the exact tawk.to email you listed on the request form, or ask tawk.to support in live chat to enable REST API key creation.

### 401 Unauthorized on every call

Cause: The key was deleted, or it is being sent as a bearer token instead of HTTP Basic with the key as the username.

Fix: Confirm the key still exists under Rest API Keys and re-paste it into Awwtomation. Awwtomation handles the Basic auth encoding, so paste the raw key with no 'Bearer' prefix and no trailing spaces.

### 429 Too Many Requests even though the key is correct

Cause: Either the user's points budget is used up (all their keys and OAuth apps share it), or tawk.to has blocked the IP address after repeated calls with a wrong or deleted key.

Fix: Wait the number of seconds in the Retry-After header. An IP block lifts by itself within 15 minutes and tawk.to cannot lift it sooner, so delete old keys only after switching every integration to the new one.

### Calls work for one website but not another

Cause: tawk.to scopes data by property, and the key inherits the properties of the agent who created it.

Fix: Add that agent as a Property Member on the missing property, or create the key from an account that is a member of every property you need.

### The REST API Keys screen will not open on mobile

Cause: tawk.to documents the REST API key flow as desktop and laptop only.

Fix: Open dashboard.tawk.to in a desktop browser.

### The key stops working after an agent leaves

Cause: A key inherits the permissions of the agent who created it, so removing that agent removes the key's access.

Fix: Create the key from a long-lived admin account rather than an individual agent's account, then re-paste the new key into Awwtomation.

---

Source: https://docs.awwtomation.com/docs/integrations/tawk/