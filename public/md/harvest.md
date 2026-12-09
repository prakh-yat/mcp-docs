# Harvest setup for Awwtomation

Nothing is typed into Awwtomation. You click Connect Harvest, sign in to Harvest and approve Awwtomation, then choose which Harvest account to connect if your login has several. Awwtomation is already registered with Harvest ID, so there is no developer app, callback URL or Account ID to deal with. If you prefer a token, a personal access token from id.getharvest.com/developers can be pasted under More options instead.

- Auth: OAuth authorization
- Setup time: 1 min
- API base URL: https://api.harvestapp.com/v2
- Credentials screen: https://id.getharvest.com/developers
- Provider docs: https://help.getharvest.com/api-v2/authentication-api/authentication/authentication/

## What you need

- A Harvest account. A login that only has Forecast cannot be used: this connector needs a Harvest account
- Your role in Harvest decides what the AI can reach: Administrators reach everything, Managers what they manage, Members their own time and expenses
- Pop-up blockers must allow the Harvest sign-in window to open
- Only if the AI should log time or change anything: an owner or admin in Awwtomation to allow write actions

## Get your Harvest credentials

### 1. Start the connection from Awwtomation

Open the Harvest connector in Awwtomation and click Connect Harvest. There are no fields to fill in: no token, no Account ID and no developer app.

### 2. Sign in to Harvest in the pop-up

The sign-in window opens on id.getharvest.com. Sign in with the Harvest login the AI should work as. What it can reach follows that login's role in Harvest.

### 3. Approve Awwtomation

Harvest asks you to authorize Awwtomation and which account or accounts it may use. Approve it. Forecast accounts can be left out: this connector only works with Harvest accounts.

### 4. Choose the Harvest account in Awwtomation

Back in Awwtomation, pick the Harvest account this connection is for. With one account there is just one row to choose. The connection is locked to it, and every request goes to that account. To work with another account, connect it as a second connection.

### 5. Or paste a personal access token instead

Prefer a token? Open Developers at id.getharvest.com, click Create new personal access token, give it any name, and copy the Your Token value. In Awwtomation open More options, paste it into Personal access token and connect. Leave the Account ID where it is: Awwtomation finds your accounts by itself. A token lasts until you revoke it, and it reaches every account your login can, so the same account step follows.

Screen: https://id.getharvest.com/developers

### 6. Check the connection in Awwtomation

The Harvest card in Awwtomation reads Connected, with the company name. The everyday tools load at once, and the whole API is one search away. Logging time and every other change wait until an owner or admin allows write actions in Awwtomation.

## Fields Awwtomation asks for

- How you connect (connectionType): Click Connect Harvest, sign in and approve. If your login has several Harvest accounts, you choose which one next. Your Harvest password is never shared with us.
- Personal access token (instead of signing in) (personalAccessToken): Only if you prefer not to sign in. Paste it and the sign-in step is skipped. At id.getharvest.com/developers click Create new personal access token, give it any name, and copy the Your Token value. It reaches everything your Harvest login can, and lasts until you revoke it. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Harvest, then follow "Connect Harvest".
- After sign-in, choose the accounts to connect and a workspace for each; each becomes its own connection.
- Click "Connect Harvest" and approve at Harvest. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

The Harvest card in Awwtomation shows Connected with the company name. Asking the AI for the connection profile (`harvest_connection_profile`) names the account and whether it tracks time by duration or by start and end time, and asking how many hours you logged this week (`harvest_get_time_summary`) returns totals rather than an authorization error.

## Troubleshooting

### The sign-in window never opens

Cause: A pop-up blocker is stopping the Harvest sign-in window.

Fix: Allow pop-ups for Awwtomation in your browser and click Connect Harvest again.

### "This login has no Harvest account that Awwtomation can use"

Cause: The login only has Forecast accounts, or no Harvest account was ticked on Harvest's approval page.

Fix: Connect again and tick a Harvest account, or sign in with a login that has one.

### "Harvest did not accept this token"

Cause: The token was copied in part, was revoked, or the Account ID was pasted by mistake.

Fix: At id.getharvest.com/developers copy the Your Token value of a personal access token, or create a new one, and paste it again.

### "Your Harvest login cannot reach this account any more"

Cause: The login was removed from the Harvest account after connecting.

Fix: Reconnect with a login that belongs to the account, or choose another account.

### The AI gets a 403 on projects, invoices or reports

Cause: Harvest limits data by role: Members see only their own time and expenses, and Managers see what they manage. Some areas also need a feature on the account, such as approvals or Time Off.

Fix: Connect with an Administrator's login, or raise the person's role in Harvest.

### "This account tracks time by start and end time" or "by duration"

Cause: Harvest accounts use one way of tracking time, and the other fields would not be used.

Fix: Nothing to change: the AI retries with the right fields. harvest_log_time handles this by itself.

### A report answers 429

Cause: Harvest allows only 100 report requests per 15 minutes for the whole account, far fewer than its other requests.

Fix: Wait a few minutes. For plain time totals, harvest_get_time_summary does not use this limit.

---

Source: https://www.docs.awwtomation.com/docs/integrations/harvest/