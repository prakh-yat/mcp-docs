# Ashby setup for Awwtomation

You paste one value into Awwtomation: an API key that an Organization Admin makes under Admin, Integrations, API Credentials, with the permissions you tick. A key belongs to one Ashby organization, so there is nothing to choose afterwards.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.ashbyhq.com
- Credentials screen: https://app.ashbyhq.com/admin/api/credentials
- Provider docs: https://docs.ashbyhq.com/how-do-i-generate-an-api-key

## What you need

- An Ashby account. Ashby lists API keys on its Foundations, Legacy Plus, Plus and Enterprise plans
- An Organization Admin login: only admins can make API keys
- Nothing to apply for: the key works as soon as it is made and has permissions
- Audit log only: Ashby's audit log API is in a closed beta
- Interview transcripts only: Ashby's AI Notetaker add-on

## Get your Ashby credentials

### 1. Open API Credentials

Sign in to Ashby as an Organization Admin. Open Admin, then under Integrations choose API Credentials. Click + New.

Screen: https://app.ashbyhq.com/admin/api/credentials

### 2. Name the key

Enter a name such as `Awwtomation`. Leave the version on the one Ashby suggests, and leave Integration Partner empty. Click Create API Key.

Screen: https://app.ashbyhq.com/admin/api/credentials

### 3. Tick what the AI may do

A new key has no permissions, so this step matters. For reading, tick read on Candidates, Jobs, Interviews, Hiring Process and Organization. Add Offers, Reports and others if you want them, and write only where the AI should change things. Under Other Permissions you can allow confidential jobs and projects, non-offer private fields, and on-behalf-of requests. Click Save and Continue. You can change these any time without connecting again.

Screen: https://app.ashbyhq.com/admin/api/credentials

### 4. Copy the key

Ashby shows the key on the last step. Copy it now: you cannot see it again after closing this screen. If you lose it, make a new key.

Screen: https://app.ashbyhq.com/admin/api/credentials

### 5. Connect in Awwtomation

Paste the API key into Awwtomation's Ashby form and click Connect. Awwtomation checks the key with Ashby, shows your organization's name when the key can read it, and tells you if Candidates or Jobs are not ticked. Under More options you can name a person for changes to appear under. Most people leave it empty.

Screen: https://docs.ashbyhq.com/how-do-i-generate-an-api-key

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Ashby: Admin, Integrations, API Credentials, New. Name it Awwtomation, tick the permissions, save, and copy the key on the last step. Stored encrypted.
- Act as this user (actAsUserId): Leave empty and changes show under the API key. To show them under a person, enter that person's Ashby user id, and tick Allow on-behalf-of requests on the key.

## Connect in Awwtomation

- Open Marketplace, pick Ashby, then follow "Connect Ashby".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Ashby" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Ashby connector as Connected with your organization's name or the key's name, and notes when Candidates or Jobs are not ticked or when only read permissions are on.

## Troubleshooting

### Ashby did not accept this API key

Cause: The key was copied with something extra or cut short, or it was disabled.

Fix: Ashby cannot show a key again. Make a new one under Admin, Integrations, API Credentials, then connect again.

### This API key has no permissions yet

Cause: Ashby keys start with nothing ticked.

Fix: Open the key under API Credentials, tick what the AI may do, save, then connect again.

### A tool says the key does not have a permission turned on

Cause: That module is not ticked on the key.

Fix: An Organization Admin can tick it on the key in Ashby and save. There is no need to connect again: the next call picks it up.

### A job or candidate you can see in Ashby does not come back

Cause: It is on a confidential job or project, or the field is private. API keys cannot see those by default.

Fix: Tick Allow access to confidential jobs and projects, or Allow access to non-offer private fields, on the key.

### Acting as a person is refused

Cause: The key does not allow on-behalf-of requests, or the user is disabled or in another organization.

Fix: Tick Allow on-behalf-of requests on the key, and check the person is active in this organization.

### The AI says a cursor or sync token expired

Cause: Ashby's cursors and sync tokens last 14 days.

Fix: Nothing to change on your side. The AI starts the list again from the beginning.

### An interview transcript is refused

Cause: Transcripts need Ashby's AI Notetaker add-on, and free-tier transcripts expire.

Fix: Check the add-on with your Ashby contact, and tick Notetaker read on the key.

---

Source: https://www.docs.awwtomation.com/docs/integrations/ashby/