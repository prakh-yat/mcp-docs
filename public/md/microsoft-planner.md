# Microsoft Planner setup for Awwtomation

You register an app in the Microsoft Entra admin center, copy its Application (client) ID and a client secret Value into Awwtomation, then sign in with your work or school Microsoft account and approve access to your Planner tasks. When Awwtomation's own Microsoft app is switched on for Planner, you just sign in.

- Auth: OAuth authorization
- Setup time: 5 min
- API base URL: https://graph.microsoft.com/v1.0
- Credentials screen: https://entra.microsoft.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade
- Provider docs: https://learn.microsoft.com/en-us/graph/planner-concept-overview

## What you need

- A work or school Microsoft account on Microsoft 365 with a license that includes Planner. Personal Microsoft accounts do not work: Planner is part of Microsoft 365 for organizations.
- Plans you can already open in Planner or Teams. The connection sees the plans of the Microsoft 365 groups you belong to.
- A Microsoft Entra tenant you can register apps in: your organization's (members can register apps unless an admin turned that off, and the Application Developer role always can).
- Awwtomation's Redirect URI from the connect form: https://app.awwtomation.com/api/providers/microsoft/callback

## Get your Microsoft Planner credentials

### 1. Open App registrations

Go to entra.microsoft.com and sign in. If you belong to several tenants, use the Settings icon in the top bar to switch to the one that should own the app. Open Entra ID > App registrations and select New registration.

Screen: https://entra.microsoft.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade

### 2. Register the app

Enter a Name people will recognize, such as `Awwtomation`: Microsoft shows it when asking for access. Under Supported account types pick Multiple Entra ID tenants, then select Register. Planner works only with work or school accounts, so personal accounts are not needed. Single tenant only works too for your own organization, but then the app's Directory (tenant) ID goes into Awwtomation as well.

Screen: https://entra.microsoft.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade

### 3. Add Awwtomation's Redirect URI

On the new app, open Authentication under Manage. On the Redirect URI configuration tab select Add Redirect URI, choose the Web tile, enter `https://app.awwtomation.com/api/providers/microsoft/callback` exactly as Awwtomation shows it, and select Configure.

### 4. Create a client secret

Open Certificates & secrets, stay on Client secrets and select New client secret. Enter a description such as `Awwtomation`, choose when it expires (24 months at most; Microsoft recommends less than 12) and select Add. Copy the Value column straight away: Microsoft never shows it again. The Secret ID beside it is not the secret.

### 5. Copy the Application (client) ID

Open Overview and copy the Application (client) ID. You only need the Directory (tenant) ID if you chose Single tenant only.

### 6. Fill in Awwtomation and sign in

In Awwtomation put the ID in Application (client) ID and the secret's Value in Client secret Value (the Directory (tenant) ID under More options only for a Single tenant only app). Select Sign in with Microsoft, pick your work or school account and select Accept. If Microsoft says Need admin approval, your organization lets only administrators approve apps: ask one to approve it, then sign in again.

## Fields Awwtomation asks for

- Application (client) ID (clientId) [required]: Only for your own app. In the Microsoft Entra admin center (entra.microsoft.com) open Entra ID, App registrations, New registration, pick Multiple Entra ID tenants under Supported account types (or Single tenant only, and fill in the Directory (tenant) ID below) and select Register, then copy the Application (client) ID from Overview. Under API permissions add Microsoft Graph delegated Tasks.ReadWrite.
- Client secret Value (clientSecret) [required]: In the app registration open Certificates & secrets, Client secrets, New client secret, then Add, and copy the Value column right away (it is shown once). Stored encrypted and used only on our server.
- Directory (tenant) ID (tenant): Only for an app registered as Single tenant only. Copy it from the app's Overview page.

## Callback URL to register

https://app.awwtomation.com/api/providers/microsoft/callback

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Microsoft", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Microsoft Planner, then follow "Connect Microsoft Planner".
- Choose an existing workspace or create one.
- Click "Sign in with Microsoft" and approve at Microsoft Planner. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Microsoft Planner" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Microsoft Planner as Connected under your sign-in address, and asking for your Planner tasks lists the ones assigned to you.

## Troubleshooting

### "The app's redirect URI does not match"

Cause: Microsoft answered AADSTS50011: Awwtomation's callback is not registered as a Web redirect URI on the app, or differs by a character.

Fix: Open **Authentication**, select **Add Redirect URI**, choose **Web**, enter `https://app.awwtomation.com/api/providers/microsoft/callback` and select **Configure**, then connect again.

### "Microsoft did not accept the app's client secret"

Cause: The **Secret ID** was pasted instead of the secret's **Value** (AADSTS7000215), or the Value was cut short when copying.

Fix: Under **Certificates & secrets** create a new client secret, copy its **Value** right away and paste it into Awwtomation.

### "The app's client secret has expired"

Cause: Client secrets last at most 24 months (AADSTS7000222).

Fix: Create a new client secret under **Certificates & secrets** and reconnect Microsoft Planner with its Value.

### "Your app is registered for one organization only"

Cause: A Single tenant only app was used without its tenant (AADSTS50194).

Fix: Copy the **Directory (tenant) ID** from the app's **Overview**, enter it under **More options** in Awwtomation and connect again.

### "Microsoft Planner works with work or school accounts only"

Cause: You signed in with a personal Microsoft account (Outlook.com, Hotmail, Live). Planner is only for Microsoft 365 organizations.

Fix: Connect again and sign in with a work or school account.

### No plans listed

Cause: Plans belong to Microsoft 365 groups. The account is not a member of a group that has a plan, or its license does not include Planner.

Fix: Open planner.cloud.microsoft with the same account to check, or ask to be added to the team's group.

---

Source: https://docs.awwtomation.com/docs/integrations/microsoft-planner/