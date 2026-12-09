# Brandwatch setup for Awwtomation

You enter the username and password of a Brandwatch user. Awwtomation swaps them for an access token straight away and keeps only the token. Then you choose one project or all of them. A token you already have can go in instead.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.brandwatch.com
- Credentials screen: https://app.brandwatch.com
- Provider docs: https://developers.brandwatch.com/docs/authenticate

## Approval required before this works

No one reviews you, but you need a Brandwatch Consumer Research subscription, which its site offers through a demo with sales, and a user with the Regular or Admin role.

- Typical wait: None on an account you already have. Otherwise it depends on Brandwatch's sales team.
- Cost: Awwtomation adds nothing. Ask your Brandwatch account manager about pricing and whether your package includes API access.
- Blocked until approved: Without a Regular or Admin user nothing connects. Uploading your own documents and the Analysis API need those features on your account, and their tools answer with an error until they are.
- Works meanwhile: Brandwatch's own app works on its own. Nothing in Awwtomation works until the user is accepted.

## What you need

- A Brandwatch Consumer Research subscription
- A Brandwatch user with the Regular or Admin role. Use a separate user made for this rather than your own login

## Get your Brandwatch credentials

### 1. Set up a separate Brandwatch user

Awwtomation asks for a Brandwatch password, so give it a user made for this and not your own login. A Brandwatch admin opens Admin settings, then Users and Clients, and invites a new user with the Regular or Admin role. Brandwatch emails that address a link to set a name and password. The AI can reach whatever this user can open, so keep its access to what the AI should see.

Screen: https://app.brandwatch.com

### 2. Enter the username and password in Awwtomation

In Awwtomation, enter that user's email as Brandwatch username and its Brandwatch password, then connect. Awwtomation sends them to Brandwatch once to get an access token, and does not keep the password. If the login belongs to several Brandwatch organizations, open More options and add the Organization client ID, which Brandwatch support can give you.

### 3. Choose a project

Awwtomation lists the projects this user can open. Choose one to hold the connection to it, or choose All projects to let the AI name the project each time. Each choice goes in its own Awwtomation workspace.

### 4. Prefer not to enter a password?

If you already have an access token from Brandwatch's /oauth/token call, open More options, paste it into Access token, and leave the username and password empty.

Screen: https://developers.brandwatch.com/docs/authenticate

## Fields Awwtomation asks for

- Brandwatch username (username): The email address this user signs in to Brandwatch with.
- Brandwatch password (password): Used once to get an access token, then thrown away. If your company signs in through single sign-on, ask your admin for a separate user with its own password.
- Organization client ID (platformClientId): For a login that switches between Brandwatch organizations. Brandwatch support gives you this ID.
- Access token (accessToken): Already have a token from Brandwatch's /oauth/token call? Paste it here and leave the username and password empty.

## Connect in Awwtomation

- Open Marketplace, pick Brandwatch, then follow "Connect Brandwatch".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- After sign-in, choose the projects to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Brandwatch" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Brandwatch connection Verified with your project or company name, and notes your rate limit and the date the token ends. Asking the AI who is connected returns the user, role and client.

## Troubleshooting

### Brandwatch did not accept that username and password

Cause: undefined

Fix: Check both, and that the user can sign in at app.brandwatch.com. If the login belongs to several organizations, add the organization's client ID under More options. A login that uses single sign-on may have no password to use here, so ask your Brandwatch admin for a separate user.

### Brandwatch refused this user

Cause: undefined

Fix: Only Regular and Admin users can use the API. Ask your Brandwatch admin to change the role.

### This user has no projects yet

Cause: undefined

Fix: Ask your Brandwatch admin to share a project with this user, or create one in Brandwatch, then connect again.

### Brandwatch no longer accepts this connection's token

Cause: undefined

Fix: Tokens last a year by default, and Awwtomation does not keep the password that could renew one. Connect Brandwatch again with the username and password.

### Brandwatch's rate limit is used up

Cause: undefined

Fix: By default Brandwatch allows 30 API calls in any 10 minutes for your whole company, counting other tools that use the API. Wait a few minutes. Ask your account manager about a higher limit if this happens often.

### X or LinkedIn mentions have no text

Cause: undefined

Fix: That is Brandwatch's licensing. X posts come without text or author, and LinkedIn without text. Online news stops at 256 characters. The link and metadata are still there.

### A new tag or category does not show on older mentions

Cause: undefined

Fix: They only reach new mentions at first. Ask the AI to backfill the tag or category from a date.

---

Source: https://www.docs.awwtomation.com/docs/integrations/brandwatch/