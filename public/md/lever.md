# Lever setup for Awwtomation

You paste one value into Awwtomation: a Data API key, which a Super Admin makes under Settings, Integrations and API, API Credentials, ticking which endpoints it may use. A key belongs to one Lever account, and Awwtomation finds your data center by itself, so there is nothing to choose afterwards.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.lever.co/v1
- Credentials screen: https://hire.lever.co/settings/integrations?tab=api
- Provider docs: https://hire.lever.co/developer/documentation

## What you need

- A Lever account
- A Super Admin login with permission to manage API credentials
- Nothing to apply for: the key works as soon as it is made
- Audit log only: Lever sells audit events as a paid add-on
- Creating or changing requisitions only: a Super Admin must turn on API management in Lever's requisition settings

## Get your Lever credentials

### 1. Open API Credentials

Sign in to Lever as a Super Admin. Open Settings, then Integrations and API, then the API Credentials tab. On an EU account, sign in at `hire.eu.lever.co`.

Screen: https://hire.lever.co/settings/integrations?tab=api

### 2. Generate a Data API key

Under the Data API, click Generate New Key and name it `Awwtomation`. Do not use a Postings API key: it will not work here. Turn on access to confidential data only if the AI should see confidential roles. That choice cannot be changed later.

Screen: https://hire.lever.co/settings/integrations?tab=api

### 3. Tick what the AI may do, and copy the key

Lever lists every endpoint with a read and a write choice. For reading, start with Opportunities, Contacts, Postings, Stages, Archive Reasons, Users, Notes, Feedback and Interviews, or choose all of them. Add write access only where the AI should make changes. Copy the key now: Lever shows it only once. Then click Done.

Screen: https://hire.lever.co/settings/integrations?tab=api

### 4. Connect in Awwtomation

Paste the key into Awwtomation's Lever form and click Connect. Awwtomation finds whether your account is on Lever's global or EU data center and shows the account's name. Lever records most changes under a person: under More options you can enter the teammate they should go under, usually you. Leave it empty and Awwtomation uses your only Super Admin if there is one, or the AI asks you when it first needs a name.

Screen: https://hire.lever.co/developer/documentation#authentication

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Lever: Settings, Integrations and API, API Credentials. Under the Data API choose Generate New Key, name it Awwtomation, tick the endpoints, and copy the key. On an EU account, sign in at hire.eu.lever.co. Stored encrypted.
- Act as this user (performAs): Lever puts each change under a person's name. Enter the teammate it should be, usually you. Leave it empty and the AI asks when it needs one.

## Connect in Awwtomation

- Open Marketplace, pick Lever, then follow "Connect Lever".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Lever" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Lever connector as Connected with your account's name, says whose name changes will go under, and notes if the key may not read Users or Postings.

## Troubleshooting

### Lever did not accept this key

Cause: The key was copied with something extra or cut short, it was deleted, or it is a Postings API key.

Fix: Lever cannot show a key again. Generate a new one under the Data API and connect again.

### A tool answers 403 and names an endpoint

Cause: That endpoint is not ticked on this key.

Fix: Open the key under API Credentials, tick that endpoint, and try again. You do not need to connect again.

### A confidential role or candidate does not appear

Cause: Lever hides confidential records by default, and only a key made with confidential access can read them.

Fix: Ask the AI to include confidential records. If it still cannot, generate a new key with access to confidential data on, then connect again.

### The AI asks whose name to use

Cause: Lever needs a person's name on some changes, and Awwtomation does not guess between several Super Admins.

Fix: Tell it which teammate, or connect again with Act as this user set under More options.

### Creating a requisition answers 403

Cause: API management of requisitions is off on your account.

Fix: A Super Admin can turn it on in Lever's requisition settings.

### Lever has no user with that email

Cause: The address under Act as this user is not on your Lever account.

Fix: Check the address, or leave the field empty.

### A webhook never fires

Cause: Lever also needs a Super Admin to turn on that event group.

Fix: Open Settings, Integrations and API, Webhooks in Lever and turn it on.

---

Source: https://www.docs.awwtomation.com/docs/integrations/lever/