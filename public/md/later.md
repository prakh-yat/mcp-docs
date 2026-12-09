# Later Influence setup for Awwtomation

You paste a Client ID and Client secret that Later issues by hand for the Later Influence Reporting API. There is no self-serve page.

- Auth: API credentials
- Setup time: 2 min of work, plus however long Later takes to send the credentials
- API base URL: https://reporting.api.later.com/v2
- Credentials screen: https://docs.reporting.api.later.com/getting-started
- Provider docs: https://docs.reporting.api.later.com/getting-started

## Approval required before this works

Later's own team must provision Reporting API credentials for your Later Influence instance; there is no self-serve console that issues a clientId/clientSecret.

- Typical wait: not published
- Cost: Not published. Later documents no separate API fee, and states no pricing or plan requirement for Reporting API access; confirm commercial terms with your Later account team.
- Blocked until approved: Everything. The Reporting API is JWT-based: you exchange a clientId and clientSecret for a bearer token, and Later only hands those out on request, so no endpoint (instances, campaigns, platforms, creators, posts) can be called until they arrive.
- Works meanwhile: You can read the public docs at docs.reporting.api.later.com and build/test your client against the documented request and response shapes, but no live call will authenticate.

## What you need

- A Later Influence subscription, formerly Mavrck. The Reporting API covers influencer marketing reports, not Later Social scheduling plans
- Someone at Later to ask: your account team, or the Reporting API contact in Later's docs
- Read-only expectations. The API reports on campaigns, creators and posts and cannot publish or schedule

## Get your Later Influence credentials

### 1. Check that you are on Later Influence

The API Later documents is the read-only Later Influence Reporting API, which returns campaign, creator and post analytics. We found no public API for Later Social, the scheduling product. If you only use Later for scheduling, this connection has nothing to read.

Screen: https://docs.reporting.api.later.com/getting-started

### 2. Ask Later for Reporting API access

Email your Later account team, or urvash.chheda@later.com, with the subject Reporting API access. Say which instances, meaning your Later Influence workspaces, the connection should read. Later sets this up by hand and sends back a `clientId` and a `clientSecret`.

Screen: https://docs.reporting.api.later.com/getting-started

### 3. Paste the pair into Awwtomation

Put the values in Client ID and Client secret, then click connect. Awwtomation checks them with Later straight away and tells you what to do if something is wrong. There is nothing else to set up: it signs in for you and keeps access fresh.

### 4. Ask your first question

Try How did my influencer program do last month compared with the month before? or Who were my top creators this quarter? Your agent can also find a campaign by name, so you don't need any ids.

## Fields Awwtomation asks for

- Client ID (clientId) [required]: Later sends this with your Client secret.
- Client secret (clientSecret) [required]: Stored encrypted and only used on our server.

## Connect in Awwtomation

- Open Marketplace, pick Later Influence, then follow "Connect Later Influence".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Later Influence" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks Later Influence as Connected and shows how many instances it can read. It checks by signing in with your Client ID and Client secret and listing your instances.

## Troubleshooting

### Later did not accept this Client ID and Client secret

Cause: One of the two values is wrong or incomplete. Later answered 401 with type ANL_00401.

Fix: Copy both again exactly as Later sent them. If it still fails, ask Later to check them or issue a new pair.

### This API client is turned off

Cause: The values are right but Later has deactivated the client. Later answered 403 with the title Client Disabled.

Fix: Trying again will not help. Ask your Later account team to turn it back on.

### No Later Influence instances are linked

Cause: The values are right but no instances are attached to them. Later answered 403 with the title No Accessible Instances.

Fix: Trying again will not help. Ask your Later account team to link your instances.

### A report refuses one of the instances

Cause: That instance is not linked to these credentials. Later answered 403 with the title Forbidden.

Fix: Leave the instance out, or ask Later to add it to your credentials.

### A report comes back empty

Cause: By default a date range means content published in that range, and nothing went out in those days.

Fix: Widen the dates, or ask for activity recorded in the range, which uses Later's performance date view.

### Too many requests

Cause: Later allows 120 requests a minute from one server address, and answered 429.

Fix: Wait a minute and try again. Asking for one report instead of many small ones also helps.

### You expected to schedule or publish posts

Cause: The Reporting API is read-only analytics for Later Influence. Later documents no API for Later Social scheduling.

Fix: Use the Later app for scheduling. Awwtomation can only read reporting data.

---

Source: https://www.docs.awwtomation.com/docs/integrations/later/