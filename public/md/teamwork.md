# Teamwork setup for Awwtomation

You paste one value into Awwtomation: your Teamwork API key, copied from your avatar, Edit my details, API & Mobile. Awwtomation finds your site from the key.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://{site}.teamwork.com (US) or https://{site}.eu.teamwork.com (EU)
- Credentials screen: https://www.teamwork.com/launchpad/login
- Provider docs: https://support.teamwork.com/projects/your-profile/locating-your-api-key

## What you need

- A Teamwork.com account with an active seat on the site you want to connect. Any user with a seat can use the API, including client users and collaborators
- To manage webhooks or change the site owner, the matching administrator rights on the site

## Get your Teamwork credentials

### 1. Open Edit my details

Sign in to [Teamwork](https://www.teamwork.com/launchpad/login), click your avatar (your profile picture) and choose Edit my details.

Screen: https://www.teamwork.com/launchpad/login

### 2. Show your API key

In the window that opens, go to the API & Mobile tab and click Show your token.

### 3. Copy the Key

Copy the Key that appears. It acts as you, so treat it like a password.

### 4. Paste the key into Awwtomation

In Awwtomation, paste it into API key and connect. Awwtomation checks it, finds your site on Teamwork's US and EU services and locks the connection to that site. Only if it cannot find the site, open More options and enter the address from your browser, such as `acme.teamwork.com` or `acme.eu.teamwork.com`.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Teamwork click your avatar, then Edit my details, API & Mobile, Show your token, and copy the Key. Stored encrypted. It acts as you, with your permissions.
- Site address (site): Usually not needed: Awwtomation finds your site from the key. Only if it cannot, enter the address from your browser, like acme.teamwork.com or acme.eu.teamwork.com.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Teamwork", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Teamwork, then follow "Connect Teamwork".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Teamwork" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Teamwork" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Teamwork connection Verified with your site's name and your name, and records your site's address and region. Asking the AI what is overdue on your plate returns your late tasks with their projects.

## Troubleshooting

### Teamwork did not accept that API key

Cause: undefined

Fix: It was reset, or was not copied whole. Copy it again from your avatar, Edit my details, API & Mobile, Show your token. If it is right, add your site address under More options.

### Teamwork did not accept that API key on this site

Cause: undefined

Fix: The key belongs to another site, or the address is wrong. Check the address in your browser: an EU site is on acme.eu.teamwork.com.

### Enter your Teamwork address

Cause: undefined

Fix: The Site address field takes a name on teamwork.com, like acme.teamwork.com. On a custom domain, leave it empty and Awwtomation finds the site from the key.

### Teamwork asked us to slow down

Cause: undefined

Fix: Your site allows 150 requests a minute (300 on the Scale plan), shared with everyone using the API there. Wait a minute and try again.

### A call is refused with 403

Cause: undefined

Fix: Your role on that project does not allow it, or your plan does not include the feature. Ask a site administrator.

---

Source: https://www.docs.awwtomation.com/docs/integrations/teamwork/