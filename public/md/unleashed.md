# Unleashed setup for Awwtomation

Your Unleashed API ID and API Key from Integrations, Unleashed API Access. Only the account owner can open that page.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.unleashedsoftware.com
- Credentials screen: https://go.unleashedsoftware.com/v2
- Provider docs: https://apidocs.unleashedsoftware.com/AuthenticationHelp

## What you need

- An Unleashed account (trial accounts work too)
- The account owner's login: Unleashed only shows API credentials to the account owner

## Get your Unleashed credentials

### 1. Open Unleashed API Access

Sign in as the account owner, open Integrations in the menu and choose Unleashed API Access.

Screen: https://go.unleashedsoftware.com/v2

### 2. Copy the API ID and the API Key

Copy both values. They are a login for your Unleashed company, so keep them private.

Screen: https://go.unleashedsoftware.com/v2

### 3. Paste both into Awwtomation

In Awwtomation, open the Unleashed connector, put the API ID in API ID and the key in API Key, then click Connect.

## Fields Awwtomation asks for

- API ID (apiId) [required]: In Unleashed open Integrations → Unleashed API Access (account owners only) and copy the API ID.
- API Key (apiKey) [required]: The API Key on the same page. It signs each request and is never sent itself. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick Unleashed, then follow "Connect Unleashed".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Unleashed" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Unleashed as Connected with your company name. Asking for stock on hand returns your products and warehouses.

## Troubleshooting

### 403 Forbidden

Cause: The API ID and API Key do not match, or the key was regenerated after you copied it.

Fix: Copy both again from Integrations, Unleashed API Access as the account owner.

### You cannot find Unleashed API Access

Cause: Only the account owner sees API credentials.

Fix: Ask the account owner to open the page and connect, or to share the two values with you privately.

### A list shows only 200 records

Cause: Unleashed returns 200 records a page by default.

Fix: Ask for the next page, or a larger page size up to 1000.

---

Source: https://docs.awwtomation.com/docs/integrations/unleashed/