# Workable setup for Awwtomation

Nothing has to be typed into Awwtomation. You click Connect Workable, sign in to Workable and approve Awwtomation, then choose which Workable account to connect if your login has several. Awwtomation is already registered with Workable, so there is no developer app, callback URL or subdomain to deal with. If you prefer a token, an access token an Admin makes under Settings, Integrations, Apps can be pasted under More options instead.

- Auth: OAuth authorization
- Setup time: 1 min
- API base URL: https://{subdomain}.workable.com/spi/v3
- Credentials screen: https://www.workable.com/backend/account/integrations
- Provider docs: https://workable.readme.io/reference/generate-an-access-token

## What you need

- A Workable account. Your role decides what a sign-in can reach
- Employees, time off, time tracking, reviews and surveys need Workable's HR product on the account. Requisitions need its Hiring Plan feature
- An access token, if you use one, can only be made by a Workable Admin
- Pop-up blockers must allow the Workable sign-in window to open
- Only if the AI should move candidates or change anything: an owner or admin in Awwtomation to allow write actions

## Get your Workable credentials

### 1. Start the connection from Awwtomation

Open the Workable connector in Awwtomation and click Connect Workable. There is nothing you have to fill in: no token, no subdomain and no developer app. To have comments and stage moves show under your name, open More options first and add Your Workable email.

### 2. Sign in to Workable in the pop-up

The sign-in window opens on workable.com. Sign in with the Workable login the AI should work as. What it can reach follows that login's role in Workable.

### 3. Approve Awwtomation

Workable lists the permissions Awwtomation is asking for, across recruiting and HR. Approve them. They set the most a connection could ever do: your role in Workable still decides what it can reach, and Awwtomation starts every connection read-only.

### 4. Choose the Workable account in Awwtomation

Back in Awwtomation, pick the Workable account this connection is for. With one account it is chosen for you. The connection is locked to it, and every request goes to that account. To work with another account, connect it as a second connection.

### 5. Or paste an access token instead

Prefer a token? A Workable Admin clicks the profile icon at the top right, opens Settings, then Integrations, then Apps. In API Access Tokens, click Generate API token, name it, choose an expiry (30 days, 90 days, 6 months, 1 year or 2 years), and tick what the AI may do. r_jobs is required, because Awwtomation uses it to find your account. Copy the token: Workable shows it only once. In Awwtomation open More options, paste it into Access token and connect. A token's scopes cannot be changed later, and it allows 10 requests every 10 seconds.

Screen: https://www.workable.com/backend/account/integrations

## Fields Awwtomation asks for

- How you connect (connectionType): Click Connect Workable, sign in and approve. If your login has several Workable accounts, you choose which one next. Your Workable password is never shared with us.
- Your Workable email (memberEmail): So comments, stage moves and ratings show under your name. Without it they show under the account's Admin when there is only one, and otherwise the AI asks who to record.
- Access token (instead of signing in) (apiAccessToken): Only if you prefer not to sign in. An Admin makes one in Workable under Settings, Integrations, Apps, Generate API token, ticks r_jobs and whatever else the AI may do, and copies it. Workable shows it once. It has its own expiry date and a lower request limit. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Workable, then follow "Connect Workable".
- After sign-in, choose the accounts to connect and a workspace for each; each becomes its own connection.
- Click "Connect Workable" and approve at Workable. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- r_candidates
- w_candidates
- r_jobs
- w_jobs
- r_offers
- w_offers
- r_requisitions
- w_requisitions
- w_comments
- r_account
- w_departments
- w_members
- r_employees
- w_employees
- r_timeoff
- w_timeoff
- r_time_tracking
- w_time_tracking
- r_reviews
- w_reviews
- r_reports
- r_surveys
- w_surveys

## Verify

The Workable card in Awwtomation shows Connected with the company name. Asking the AI for the connection profile (`workable_connection_profile`) names the account and whose name changes will show under, and asking how a job is going (`workable_job_pipeline`) returns stage counts rather than an authorization error.

## Troubleshooting

### The sign-in window never opens

Cause: A pop-up blocker is stopping the Workable sign-in window.

Fix: Allow pop-ups for Awwtomation in your browser and click Connect Workable again.

### "Workable did not accept this sign-in"

Cause: The sign-in could not be used on your account.

Fix: Connect Workable again. If it keeps failing, have an Admin make an access token and paste it under More options.

### "Workable did not accept this token"

Cause: The token was copied in part, was revoked, or has reached the expiry date chosen when it was made.

Fix: An Admin makes a new one under Settings, Integrations, Apps, Generate API token, and you paste it again.

### "This token cannot read your account because the r_jobs scope is not ticked"

Cause: Awwtomation finds your account with r_jobs, and a token's scopes cannot be changed afterwards.

Fix: Make a new token with r_jobs ticked, along with the other scopes you want.

### The AI says Workable records who did this, and asks for a member

Cause: Comments, stage moves and ratings carry a member's name, and Awwtomation could not tell which member you are because the account has several Admins.

Fix: Reconnect with Your Workable email under More options, or tell the AI whose name to use.

### HR or requisition tools answer not found or not available

Cause: The account does not have Workable's HR product or Hiring Plan feature, or your role cannot reach them.

Fix: Check with your Workable Admin. Recruiting tools keep working either way.

### "Workable allows 10 requests per 10 seconds on an access token"

Cause: An access token has a lower request limit, shared by everything using that token.

Fix: Wait ten seconds and ask again, or connect by signing in instead.

---

Source: https://www.docs.awwtomation.com/docs/integrations/workable/