# Google BigQuery setup for Awwtomation

You end up pasting a service account's JSON key file, then picking the Google Cloud project where BigQuery queries run and are billed. If your organization blocks service account keys, you paste the OAuth Client ID and Client Secret of a Web application client you create instead.

- Auth: OAuth authorization
- Setup time: 5 min
- API base URL: https://bigquery.googleapis.com/bigquery/v2
- Credentials screen: https://console.cloud.google.com/iam-admin/serviceaccounts
- Provider docs: https://cloud.google.com/bigquery/docs/reference/rest

## What you need

- A Google Cloud project with BigQuery, and a role that can create service accounts and grant roles there, such as Owner or Editor
- Billing on the project queries run in, or the BigQuery sandbox. The sandbox gives 1 TiB of queries a month and 10 GiB of storage, but no DML, no streaming inserts and no Data Transfer Service, so scheduled queries need billing
- An organization created on or after May 3, 2024 blocks service account keys by default. If yours does, ask an admin to allow them, or use the OAuth client steps at the end of this guide, which need the Awwtomation callback URL from the connect form
- Personal gmail.com accounts have no organization, so keys are not blocked. For the OAuth client steps they can only use the External audience

## Get your Google BigQuery credentials

### 1. Create a service account

Open IAM & Admin → Service Accounts, pick your project in the top bar and click Create service account. Enter a Service account name such as Awwtomation. Google fills in the ID from it. Click Create and continue.

Screen: https://console.cloud.google.com/iam-admin/serviceaccounts/create

### 2. Give it BigQuery roles

Under Permissions, add BigQuery Job User so it can run queries, then add BigQuery Data Viewer so it can read data. Use BigQuery Data Editor in place of Data Viewer if the AI should change data too. Click Continue, then Done. To limit it to some data, leave the data role off here and share just those datasets with the account's email address.

### 3. Download a JSON key

Click the new account's email address in the list. Open the Keys tab, click Add key, then Create new key. Choose JSON and click Create. Your browser downloads the file. Anyone with it can use this account, so keep it safe and delete it once it is connected. If Google says key creation is blocked by an organization policy, go to the steps below that start with "If keys are blocked".

Screen: https://console.cloud.google.com/iam-admin/serviceaccounts

### 4. Paste the key into Awwtomation and pick the project

Open the downloaded file in any text editor and copy everything in it. On Awwtomation's Google BigQuery connect form, paste it into Service account key and click Continue. No consent screen follows. Choose the project to run queries in, which is where they are billed. To manage scheduled queries, also turn on the BigQuery Data Transfer API under APIs & Services → Library.

### 5. If keys are blocked: check the BigQuery APIs are enabled

Pick the project in the top bar and open APIs & Services → Library. Search for BigQuery API: Google turns it on automatically in new projects, so click Enable only if an older project shows it off. If the AI should work with scheduled queries and transfers, open BigQuery Data Transfer API and click Enable as well.

Screen: https://console.cloud.google.com/apis/library/bigquerydatatransfer.googleapis.com

### 6. If keys are blocked: fill in the Google Auth Platform branding

Open Google Auth Platform → Branding. If it says Google Auth platform not configured yet, click Get Started. Enter an App name and a User support email, choose External under Audience unless every user sits in your Workspace organisation, add an Email address under Contact Information, agree to the user data policy, then click Continue and Create.

Screen: https://console.cloud.google.com/auth/branding

### 7. If keys are blocked: publish the app

Open Google Auth Platform → Audience. If Publishing status reads Testing, click Publish app and confirm. Publishing needs no review from Google; it only means the consent screen will show a one-time unverified-app warning.

Screen: https://console.cloud.google.com/auth/audience

### 8. If keys are blocked: create a Web application OAuth client

Open Google Auth Platform → Clients and click Create client. Set Application type to Web application, name it `Awwtomation BigQuery`, click Add URI under Authorized redirect URIs, paste the callback URL from the Awwtomation connect form exactly as shown, and click Create. If you already made a client here for another Awwtomation Google connector, the same one works.

Screen: https://console.cloud.google.com/auth/clients/create

### 9. If keys are blocked: copy the Client ID and Client Secret

Copy the Client ID and Client secret from the OAuth client created dialog before you close it. If the dialog is already gone, open the client from Clients and click Add secret to mint a new one.

Screen: https://console.cloud.google.com/auth/clients

### 10. If keys are blocked: paste the values into Awwtomation, authorize, and pick the project

On Awwtomation's Google BigQuery connect form, open More options and paste the values into OAuth Client ID and OAuth Client Secret. Under Extra permissions, tick Query Google Sheets and Drive tables only if a table reads from a Sheet or Drive file, and Use the BigQuery Migration API only if the AI should translate SQL from another warehouse. Click Continue, click Advanced on the Google hasn't verified this app screen and continue, leave every box ticked, then choose the project to run queries in.

## Fields Awwtomation asks for

- Service account key (serviceAccountKey): Google Cloud Console → IAM & Admin → Service Accounts → Create service account. Give it the BigQuery Job User role, plus BigQuery Data Viewer to read or BigQuery Data Editor to change data. Then open it → Keys → Add key → Create new key → JSON, and paste the whole file here. It is stored encrypted, and it can reach only what those roles allow. If Google says key creation is blocked by an organization policy, use an OAuth client under More options, or ask your admin.
- OAuth Client ID (clientId): Instead of a key: Google Cloud Console → Google Auth Platform → Clients → Create client → Web application, with the callback URL above under Authorized redirect URIs. If you already made a client for another Google connector here, the same one works. The BigQuery API is on by default in new projects.
- OAuth Client Secret (clientSecret): Shown once, in the popup right after you create the client. If you closed that popup, open the client and add a new secret. Stored encrypted here, used server-side only. IMPORTANT: in Google Auth Platform → Audience, if the status says "Testing", click "Publish app" first. Testing-mode apps get a refresh token that Google expires after exactly 7 days, so the connection would work for a week and then stop. Publishing does not require Google's review. It only adds a one-time "Google hasn't verified this app" screen, where you click Advanced and continue.
- Extra permissions (OAuth client only) (extraAccess): Leave both off unless you need them. Without them the connection asks Google for BigQuery access only. A service account key needs neither.

## Callback URL to register

https://app.awwtomation.com/api/providers/google/callback

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Google", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Google BigQuery, then follow "Connect Google BigQuery".
- After sign-in, choose the projects to connect and a workspace for each; each becomes its own connection.
- Click "Continue" and approve at Google BigQuery. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Google BigQuery" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Scopes requested

- https://www.googleapis.com/auth/bigquery

## Verify

After you paste the key or finish the consent, Awwtomation lists the projects the account holds a role on. Pick one and the connector shows Connected with the project's name and id. Awwtomation checks it by listing the project's datasets and dry-running SELECT 1, so nothing is billed. Ask the AI to list your datasets and their names come back.

## Troubleshooting

### Key creation is not allowed on this service account, or an organization policy blocks it

Cause: Google enforces iam.disableServiceAccountKeyCreation by default on organizations created on or after May 3, 2024.

Fix: Ask an organization admin to lift that policy for the project, or follow the steps in this guide that start with "If keys are blocked".

### Awwtomation says Google refused the service account key

Cause: The key or the service account was deleted or disabled in the Google Cloud console.

Fix: Create a new JSON key under the account's Keys tab and reconnect Google BigQuery.

### Awwtomation says the service account has no BigQuery access in the project

Cause: It has no role in the project you picked.

Fix: In IAM & Admin → IAM, give the account's email address BigQuery Job User and BigQuery Data Viewer, or pick another project.

### Error 400: redirect_uri_mismatch

Cause: The Authorized redirect URI on the client does not exactly match the callback URL Awwtomation sends, usually a trailing slash or http instead of https.

Fix: Open the client under Google Auth Platform → Clients and paste the callback URL straight from the Awwtomation connect form. Changes can take a few minutes to take effect.

### The connection works for about a week, then stops with invalid_grant

Cause: The app is still in Testing on the Audience page, so Google expired the refresh token 7 days after consent. Awwtomation reports it as Google's 7 day Testing-mode expiry.

Fix: Go to Google Auth Platform → Audience, click Publish app, then reconnect Google BigQuery in Awwtomation.

### Access Denied: Project PROJECT_ID: User does not have bigquery.jobs.create permission in project PROJECT_ID

Cause: The Google account can see data but has no role that runs jobs in the project you picked, so every query fails.

Fix: Grant the account BigQuery Job User (or BigQuery User) on that project in IAM & Admin → IAM, or reconnect and pick a project where it can run jobs. Tables elsewhere stay readable by their full project.dataset.table name.

### The project you want is missing from the picker

Cause: The picker only lists projects where the account holds a project-level role, plus a service account's own project. A dataset shared with you directly does not make its project appear.

Fix: Pick a project you can run jobs in, then query the shared tables by their full project.dataset.table name.

### Access Denied: BigQuery BigQuery: Permission denied while getting Drive credentials

Cause: The table reads from a Google Sheet or Drive file, and the connection was made without the Drive permission, or the Google account cannot open that file.

Fix: On an OAuth client connection, disconnect, then connect again with Query Google Sheets and Drive tables ticked and both boxes left ticked on the consent screen, and make sure the file is shared with that Google account. On a service account key, share the file with the service account's email address.

### Query exceeded limit for bytes billed: 107374182400

Cause: Awwtomation sends a 100 GiB maximumBytesBilled with every query by default, and BigQuery refused this one before running it, at no charge.

Fix: Run dry_run_query to see the size, select fewer columns or filter on a partition, or pass a higher maximumBytesBilled when you really mean to scan that much.

---

Source: https://www.docs.awwtomation.com/docs/integrations/google-bigquery/