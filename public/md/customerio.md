# Customer.io setup for Awwtomation

You paste one Customer.io service account token starting with sa_live_, then pick which Customer.io workspace to connect. An App API key is optional and only adds the classic App API tools.

- Auth: API credentials
- Setup time: 4 min
- API base URL: https://us.fly.customer.io (EU accounts: https://eu.fly.customer.io); Track and transactional calls use track.customer.io or track-eu.customer.io
- Credentials screen: https://fly.customer.io/settings/api_credentials?keyType=service_accounts
- Provider docs: https://docs.customer.io/ai/cli/service-accounts/

## What you need

- A Customer.io account in the US or EU data center. Awwtomation detects which one.
- Access to Account Settings, API Credentials. A user service account only reaches the workspaces its creator can open; only admins can create a system service account, which covers every workspace.
- The Customer.io workspace you want connected. Each one maps to its own Awwtomation workspace.

## Get your Customer.io credentials

### 1. Quickest path: copy a token from fly.customer.io/cli

Open `https://fly.customer.io/cli`, sign in to Customer.io and copy the token it shows. It starts with `sa_live_`. Then jump to the last step. Prefer to create and name the token yourself? Follow the next three steps instead.

Screen: https://fly.customer.io/cli

### 2. Create a service account

Go to Account Settings then API Credentials and open the Service Accounts tab. Click Create Service Account, enter a name such as `Awwtomation`, choose the type (a user account inherits your permissions; a system account takes a role and covers every workspace) and click Create.

Screen: https://fly.customer.io/settings/api_credentials?keyType=service_accounts

### 3. Create a token with No expiration

Expand the service account and click Create Token. Enter a Name, set Expiration to No expiration, and for a system account choose a Role. Leave Read-only unticked unless the AI should only read (it permanently limits a user token to GET requests). Click Create.

Screen: https://fly.customer.io/settings/api_credentials?keyType=service_accounts

### 4. Copy the token

Copy the `sa_live_` value straight away and keep it somewhere safe. Customer.io shows it only once; if it's lost, create another token on the same service account.

Screen: https://fly.customer.io/settings/api_credentials?keyType=service_accounts

### 5. Optional: create an App API key

Skip this unless you want the classic App API tools (the `app_` tools). Transactional sends and the Track API already work through the token. On the App API Keys tab, click Create App API Key for the workspace you will connect and copy the key.

Screen: https://fly.customer.io/settings/api_credentials

### 6. Paste the token into Awwtomation

Paste the token into Service account token and, if you made one, the key into App API key (optional). Awwtomation tries Customer.io's US data center and then the EU one, lists every workspace the token can open, and lets you assign each to a Awwtomation workspace.

## Fields Awwtomation asks for

- Service account token (serviceAccountToken) [required]: Quickest: open fly.customer.io/cli, sign in, and copy the token it shows. Or in Customer.io: Settings → API Credentials → Service Accounts → Create Service Account → Create Token (choose No expiration). A user service account token gets your own permissions; a system one with an Admin role reaches every workspace. Stored encrypted, used server-side only.
- App API key (optional) (appApiKey): Leave empty unless you want the classic App API tools (app_*): everything else, including transactional sends and the Track API, works without it. Settings → API Credentials → App API Keys → Create App API Key, for the workspace you're connecting.

## Connect in Awwtomation

- Open Marketplace, pick Customer.io, then follow "Connect Customer.io".
- After sign-in, choose the workspaces to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Customer.io" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Customer.io as Verified, labelled with your account and workspace name, such as `Acme · Production`. Ask for the five most recently updated people: customerio_list_customers returns real profiles from that workspace instead of a 401.

## Troubleshooting

### "Customer.io didn't accept that service account token in its US or EU data center"

Cause: The token was copied incompletely, or it was revoked, deleted or has expired.

Fix: Create a new token on the Service Accounts tab with Expiration set to No expiration, and paste the whole sa_live_ value.

### "That looks like an App API key" when you paste into the first field

Cause: An App API key or Track API key was pasted instead of a service account token.

Fix: Put a service account token (starts with sa_live_) in Service account token. The App API key can go in App API key (optional).

### "This service account token can't see any Customer.io workspace"

Cause: A user service account only reaches the workspaces its creator can open, and that person has none, or the account has no workspace access yet.

Fix: Give the creator access to the workspace, or have an admin create a system service account with a role.

### Tools start failing with "Customer.io no longer accepts this connection's service account token"

Cause: The token reached its expiration date, or someone revoked it or deleted the service account.

Fix: Create a new token with No expiration and reconnect Customer.io in Awwtomation.

### An edit answers 428 capability_required, or 403 agent_editing_disabled

Cause: Customer.io wants a person to approve some live changes (deleting an automation, merging profiles, editing a running automation), or the workspace blocks agent edits to live data. A read-only token also gets 403 on writes.

Fix: Make that change in Customer.io yourself, or use a token without Read-only. Awwtomation can't grant Customer.io's approval for you.

### Track tools say the workspace has no Track API key yet

Cause: Awwtomation reads the workspace's Track API Site ID and key through the token, and this workspace has never had one.

Fix: Create one under Account Settings, API Credentials, Track API Keys (or ask the AI to run customerio_create_api_credential), then retry.

### "That App API key belongs to a different Customer.io workspace"

Cause: The optional App API key was created for another workspace than the one you picked.

Fix: Create an App API key for the connected workspace, or leave the field empty.

---

Source: https://www.docs.awwtomation.com/docs/integrations/customerio/