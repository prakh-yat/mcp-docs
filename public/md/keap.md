# Keap setup for Awwtomation

A Service Account Key that a Keap admin creates under Settings, then API Settings.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.infusionsoft.com/crm/rest/v2
- Credentials screen: https://keap.app
- Provider docs: https://developer.keap.com/pat-and-sak

## What you need

- A Keap account and an admin user: only admins can create a Service Account Key, and it carries admin access

## Get your Keap credentials

### 1. Open Settings, then API Settings

Sign in to Keap as an admin, open Settings and choose API Settings.

Screen: https://keap.app

### 2. Add a key and copy it

Click + Add Key, name it Awwtomation, save, and copy the key straight away: Keap shows it once.

### 3. Paste it into Awwtomation

In Awwtomation, open the Keap connector, paste the key into Service Account Key and click Connect.

## Fields Awwtomation asks for

- Service Account Key (apiKey) [required]: In Keap open Settings → API Settings, click + Add Key, name it Awwtomation and save, then copy the key straight away (it is shown once). Only admins can create one, and it has admin access. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Keap, then follow "Connect Keap".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Keap" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Keap as Connected with your business name. Asking for this week's new contacts lists them.

## Troubleshooting

### 401 Unauthorized

Cause: The key was deleted, or copied incompletely.

Fix: Create a new key under Settings, API Settings, and paste it again.

### No API Settings in Settings

Cause: Your user is not an admin.

Fix: Ask an admin to create the key.

---

Source: https://docs.awwtomation.com/docs/integrations/keap/