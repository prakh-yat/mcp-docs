# Memberful setup for Awwtomation

You paste two values into Awwtomation: your Memberful site address, ending in .memberful.com, and the API key of a custom application, which you make under Settings, Custom applications in your Memberful dashboard.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://YOUR-SITE.memberful.com/api/graphql
- Credentials screen: https://YOUR-SITE.memberful.com/admin (replace YOUR-SITE with your Memberful site)
- Provider docs: https://memberful.com/docs/api-reference/memberful-api

## What you need

- A Memberful account you can sign in to, with access to Settings in the dashboard
- Your site address, the one you sign in to, ending in .memberful.com. You use it even if members see your own domain

## Get your Memberful credentials

### 1. Find your site address

Sign in to your Memberful dashboard and look at the address bar. Your site address is the part ending in `.memberful.com`, for example `acme.memberful.com`. Copy it, or just remember the first part.

Screen: https://YOUR-SITE.memberful.com/admin (replace YOUR-SITE with your Memberful site)

### 2. Open Custom applications

In the dashboard go to Settings, then Custom applications, and click Add a new Custom Application.

### 3. Create the application

Enter `Awwtomation` as the Application name. Leave Include OAuth tokens with this application unticked: Awwtomation only needs the API key. Click Create Custom Application.

### 4. Copy the API key

The application's page shows its API Key. Click Copy next to it. You can come back to this page later, and Delete Application turns the key off for good.

### 5. Paste both values into Awwtomation and connect

In Awwtomation open Memberful, enter your Site address and paste the API key, then click Connect Memberful. Awwtomation checks the key with a small read of your site and names the connection after your site address.

Screen: https://app.awwtomation.com/marketplace

## Fields Awwtomation asks for

- Site address (site) [required]: The address you sign in to Memberful with, ending in .memberful.com. Use it even if members see your own domain.
- API key (apiKey) [required]: In Memberful: Settings, Custom applications, Add a new Custom Application. Name it Awwtomation, leave the OAuth box unticked, choose Create Custom Application, then copy the API Key. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Memberful, then follow "Connect Memberful".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Memberful" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation sends one small read to your site, which returns no member details, and marks the connection Verified under your site address. Asking the AI how many active members you have on each plan then returns your real numbers.

## Troubleshooting

### "Memberful refused this key ..."

Cause: The key was copied incompletely, its custom application was deleted, or it belongs to a different Memberful site.

Fix: Open **Settings**, **Custom applications**, open your application, click **Copy** next to **API Key**, and reconnect with the address of that same site.

### "We could not find a Memberful site at ..."

Cause: The address is mistyped, or it is your own domain rather than your Memberful address.

Fix: Use the address you sign in to, ending in `.memberful.com`, even if members see your own domain.

### "That is not a Memberful site address ..."

Cause: The address entered is your own custom domain or a link to another site.

Fix: Enter only your address ending in `.memberful.com`, for example `acme.memberful.com`.

### The AI says a plan does not exist when you can see it in Memberful

Cause: The words are crossed: what the dashboard calls a Plan is a pass in Memberful's API, and what the dashboard calls a Price is a plan in the API.

Fix: Ask the AI to look in Memberful's passes. The connector's descriptions already tell it this, so naming the plan usually works.

### A custom field is missing from an answer

Cause: Memberful's API only includes custom fields enabled before July 2021.

Fix: Read newer custom fields in the Memberful dashboard, or receive them with the custom_fields.updated webhook. This is a limit in Memberful's API.

---

Source: https://www.docs.awwtomation.com/docs/integrations/memberful/