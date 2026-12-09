# Linnworks setup for Awwtomation

The Application ID and Application Secret of a System Integration app you create at developer.linnworks.com, and the installation token Linnworks shows when you install that app on your account.

- Auth: API credentials
- Setup time: 5 min
- API base URL: https://eu-ext.linnworks.net/api
- Credentials screen: https://developer.linnworks.com
- Provider docs: https://apidocs.linnworks.net/docs/generating-an-api-key

## What you need

- A Linnworks account, signed in as the account holder
- Access to developer.linnworks.com with the same login

## Get your Linnworks credentials

### 1. Create a System Integration app

Sign in at developer.linnworks.com with your Linnworks account holder email. Create a new application, give it a name such as Awwtomation, choose System Integration as the type and save.

Screen: https://developer.linnworks.com

### 2. Copy the Application ID and Secret

The application page shows the Application ID and Application Secret. Copy both.

Screen: https://developer.linnworks.com

### 3. Install the app and copy the token

Open the application's Installation URL, sign in to Linnworks and install it. Linnworks shows an installation token at the end: copy it.

### 4. Paste all three into Awwtomation

In Awwtomation, open the Linnworks connector, fill in Application ID, Application Secret and Installation token, then click Connect.

## Fields Awwtomation asks for

- Application ID (applicationId) [required]: At developer.linnworks.com create an application of type System Integration and copy its Application ID.
- Application Secret (applicationSecret) [required]: On the same application page, copy the Application Secret.
- Installation token (installationToken) [required]: Open the app's Installation URL, install it on your Linnworks account, and copy the token Linnworks shows at the end. All three are stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Linnworks, then follow "Connect Linnworks".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Linnworks" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Linnworks as Connected with your account's user. Asking for today's open orders lists them.

## Troubleshooting

### Linnworks did not accept the credentials

Cause: A value was copied from another app, or the installation token belongs to a different install.

Fix: Copy the ID and secret again from developer.linnworks.com, and reinstall the app from its Installation URL to get a fresh token.

### A value is not a GUID

Cause: Extra text was copied with the value.

Fix: Each value looks like 1a2b3c4d-1234-5678-9abc-0123456789ab. Paste just that.

### 429 Too Many Requests

Cause: Each Linnworks call has its own per-minute limit, shown in its description.

Fix: Wait a minute, and use bigger pages instead of many small calls.

---

Source: https://docs.awwtomation.com/docs/integrations/linnworks/