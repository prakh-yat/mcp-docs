# Karbon setup for Awwtomation

The Application ID and Access Key of your firm's API application, from Settings, API Applications in Karbon.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.karbonhq.com
- Credentials screen: https://app2.karbonhq.com
- Provider docs: https://developers.karbonhq.com/guides/authentication/

## What you need

- A Karbon Business or Enterprise plan, which includes API access
- A Karbon admin who can open Settings, API Applications. Firms have one API application

## Get your Karbon credentials

### 1. Open Settings, then API Applications

In Karbon, open Settings and choose API Applications. API access is self-service on Business and Enterprise plans.

Screen: https://app2.karbonhq.com

### 2. Copy the Application ID and Access Key

Copy both values. Together they give full API access to your firm's Karbon, so keep them private.

Screen: https://app2.karbonhq.com

### 3. Paste both into Awwtomation

In Awwtomation, open the Karbon connector, fill in Application ID and Access Key, then click Connect.

## Fields Awwtomation asks for

- Application ID (applicationId) [required]: In Karbon open Settings → API Applications. The Application ID identifies your firm's API application.
- Access Key (accessKey) [required]: On the same page, copy the Access Key for the application. Both are stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Karbon, then follow "Connect Karbon".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Karbon" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Karbon as Connected with your firm name. Asking for work items due this week lists them.

## Troubleshooting

### 401 Unauthorized

Cause: The Application ID and Access Key do not match, or the plan lacks API access.

Fix: Copy both again from Settings, API Applications, and check the plan.

### Filter returns nothing

Cause: OData filters need exact field names and quoted strings.

Fix: Use forms like $filter=PrimaryStatus eq 'In Progress' or contains(FullName,'Lee').

---

Source: https://docs.awwtomation.com/docs/integrations/karbon/