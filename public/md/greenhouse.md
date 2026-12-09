# Greenhouse setup for Awwtomation

You paste two values into Awwtomation: the Client ID and Client secret of a Harvest V3 (OAuth) credential, which a Site Admin makes under Configure, Dev Center, API Credentials, then tick what the AI may do under Manage scopes. A credential belongs to one Greenhouse organization, so there is nothing to choose afterwards.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://harvest.greenhouse.io/v3
- Credentials screen: https://app.greenhouse.io/configure/dev_center/credentials
- Provider docs: https://harvestdocs.greenhouse.io/docs/authentication

## What you need

- A Greenhouse Recruiting account. Greenhouse lists Harvest API access for its Core, Plus and Pro tiers
- A Site Admin login, or a user with the permission to manage all of the organization's API credentials
- Nothing to apply for: the credential works as soon as it is made and has scopes
- Audit log only: Greenhouse sells the audit log as a paid add-on

## Get your Greenhouse credentials

### 1. Open API Credentials

Sign in to Greenhouse as a Site Admin. Click the Configure icon in the top bar, then Dev Center, then API Credentials.

Screen: https://app.greenhouse.io/configure/dev_center/credentials

### 2. Create a Harvest V3 credential

Click Create new API credentials. Set the API type to `Harvest V3 (OAuth)` and enter a description such as `Awwtomation`. If you are asked for a partner, choose the unlisted or custom option. Then click View and store credentials.

Screen: https://app.greenhouse.io/configure/dev_center/credentials

### 3. Copy the Client ID and Client secret

Greenhouse shows the Client key, which is the Client ID, and the Client secret. Copy both now: the secret is shown only once. Then click I have stored the client credentials, which opens the credential's page.

Screen: https://app.greenhouse.io/configure/dev_center/credentials

### 4. Tick what the AI may do

On the credential's page, scroll to Manage scopes and open the sections. For reading, start with List on Applications, Candidates, Job interview stages, Jobs and Users. Add Notes, Interviews, Scorecards, Offers and Attachments if you want them, and the create, update, move or reject scopes only if the AI should change things. Click Save. You can change these any time without connecting again.

Screen: https://app.greenhouse.io/configure/dev_center/credentials

### 5. Connect in Awwtomation

Paste the Client ID and Client secret into Awwtomation's Greenhouse form and click Connect. Awwtomation gets a token from Greenhouse, shows your organization's name, and tells you if a core scope is not ticked. Under More options you can name a Site Admin to act as, or add a Job Board API key if you want to submit applications to a job board. Most people need neither.

Screen: https://harvestdocs.greenhouse.io/docs/authentication

## Fields Awwtomation asks for

- Client ID (clientId) [required]: In Greenhouse: Configure, Dev Center, API Credentials, Create new API credentials. Set the API type to Harvest V3 (OAuth), then choose View and store credentials. Greenhouse may call this the Client key.
- Client secret (clientSecret) [required]: Shown next to the Client ID, only once. Afterwards open Manage scopes on the same page, tick what the AI may do, and save. Stored encrypted.
- Act as this user (userId): Leave empty for most setups. Changes then show under the credential's own service user. To show them under a person, enter that person's user id, the number in the address of their page under Configure, Users. They must be a Site Admin.
- Job Board API key (jobBoardApiKey): Only needed to submit applications the way your careers page does. Make a credential with the API type Job Board. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Greenhouse, then follow "Connect Greenhouse".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Greenhouse" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Greenhouse connector as Connected with your organization's name, and notes any core scope that is not ticked or that only read scopes are on.

## Troubleshooting

### Greenhouse did not accept this Client ID and Client secret

Cause: A value was copied with something extra or cut short, the secret was rotated, or the credential was deleted.

Fix: Copy the Client key again from the credential's page. The secret cannot be shown again: rotate it on the Client secret tab, or make a new credential, then connect again.

### This credential cannot be used this way

Cause: The credential is another API type, such as Harvest v1/v2 or Job Board.

Fix: Create a new credential with the API type Harvest V3 (OAuth).

### This credential has no permissions yet

Cause: No scopes are ticked on the credential.

Fix: Open the credential, tick what the AI may do under Manage scopes, click Save, then connect again.

### A tool answers 403 and names a scope

Cause: That scope is not ticked on the credential.

Fix: Tick it under Manage scopes and click Save. There is no need to connect again: the next call picks it up.

### Offers, salaries or private notes come back empty

Cause: The connection acts as a named user who lacks Greenhouse's private-data permission.

Fix: Give that user the advanced permission to see private notes, private fields and salary info, or clear the user id so the connection uses the credential's own service user.

### The AI is told Greenhouse is limiting requests

Cause: Greenhouse counts requests in 30-second windows, across everything that uses the same kind of credential.

Fix: Wait 30 seconds. For large exports ask for bigger pages rather than many small calls.

### Submitting an application says it needs a Job Board API key

Cause: That one action uses a separate key.

Fix: Create a credential with the API type Job Board, then connect Greenhouse again and add it under More options. To add someone as a recruiter, the create candidate tool needs no extra key.

---

Source: https://www.docs.awwtomation.com/docs/integrations/greenhouse/