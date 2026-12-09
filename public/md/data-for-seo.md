# DataForSEO setup for Awwtomation

You paste two values into Awwtomation: the API login and the auto-generated API password shown on the DataForSEO **API Access** page. The API password is not the password you sign in to the dashboard with.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.dataforseo.com/v3
- Credentials screen: https://app.dataforseo.com/api-access
- Provider docs: https://docs.dataforseo.com/v3/auth/

## What you need

- A DataForSEO account. Registration is free, the sandbox is free, and live endpoints draw on your balance
- Permission to view the API password. Restricted sub-accounts see "You do not have permission to get API password" in place of the value
- If the account uses the IP Access whitelist on the API Settings page, Awwtomation's outbound IPs must be added or every call is rejected

## Get your DataForSEO credentials

### 1. Sign in to the DataForSEO dashboard

Go to app.dataforseo.com and sign in. Register first if you do not have an account.

Screen: https://app.dataforseo.com/login

### 2. Open API Access

Click API Access in the left menu, under the APIs block.

Screen: https://app.dataforseo.com/api-access

### 3. Copy the API login and API password

Click Click to Copy next to the credentials. If the password is hidden because registration was more than 24 hours ago, click Send by e-mail instead.

Screen: https://app.dataforseo.com/api-access

### 4. Check the IP Access whitelist is not blocking Awwtomation

Click API Settings in the left menu and open the IP Access section. Leave the list empty to accept requests from anywhere, or click Add IP and add Awwtomation's egress addresses.

Screen: https://app.dataforseo.com/api-settings

### 5. Paste both values into Awwtomation

Fill API Login and API Password in Awwtomation, then click Connect.

## Fields Awwtomation asks for

- API Login (login) [required]: Your DataForSEO API login, shown on app.dataforseo.com/api-access (usually your account email). Sent as the username half of an Authorization: Basic header.
- API Password (password) [required]: The separate auto-generated API password on the same API Access page, NOT your dashboard login password. Sent as the password half of the Basic header, stored encrypted, used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick DataForSEO, then follow "Connect DataForSEO".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect DataForSEO" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows DataForSEO as Connected and a first call, for example a SERP or Labs request, returns a task with status_code 20000 and your remaining balance rather than an authentication error.

## Troubleshooting

### 40101 Authentication failed

Cause: The dashboard sign-in password was pasted instead of the auto-generated API password.

Fix: Copy the API password field on app.dataforseo.com/api-access. If it is no longer shown, use Send by e-mail or Reset API password, then reconnect.

### Correct credentials are still rejected

Cause: The account's IP Access whitelist is populated and does not include Awwtomation's outbound IP.

Fix: Add the IP under IP Access on the API Settings page, or clear the list to remove the restriction.

### The API password field is blank or greyed out

Cause: More than 24 hours have passed since registration, or the signed-in user is a restricted sub-account.

Fix: Click Send by e-mail, or sign in as the account owner. Restricted users see a permission message in place of the value.

### Payment-required or insufficient-funds errors

Cause: Live endpoints are billed per call and the account balance has run out.

Fix: Top up under Payments, or point the connector at the free sandbox while testing.

### Sporadic failures under load

Cause: The 2,000 requests per minute ceiling or the 30-simultaneous-request cap on database-backed APIs was hit.

Fix: Batch up to 100 tasks per task_post request and back off on retries. Contact DataForSEO support for a higher limit.

---

Source: https://www.docs.awwtomation.com/docs/integrations/data-for-seo/