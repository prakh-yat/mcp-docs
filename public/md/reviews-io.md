# REVIEWS.io setup for Awwtomation

Your REVIEWS.io Store ID and API Key from Integrations, API in the REVIEWS.io dashboard.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.reviews.io
- Credentials screen: https://dash.reviews.io
- Provider docs: https://developer.reviews.io/

## What you need

- A REVIEWS.io account
- A dashboard user who can open Integrations

## Get your REVIEWS.io credentials

### 1. Open Integrations, then API

In the REVIEWS.io dashboard, open Integrations and choose API.

Screen: https://dash.reviews.io

### 2. Copy the Store ID and API Key

Copy both values. The API Key works like a password.

Screen: https://dash.reviews.io

### 3. Paste both into Awwtomation

In Awwtomation, open the REVIEWS.io connector, fill in Store ID and API Key, then click Connect.

## Fields Awwtomation asks for

- Store ID (store) [required]: In the REVIEWS.io dashboard open Integrations → API. The Store ID is shown at the top.
- API Key (apiKey) [required]: On the same page, copy the API Key. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick REVIEWS.io, then follow "Connect REVIEWS.io".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect REVIEWS.io" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows REVIEWS.io as Connected with your Store ID. Asking for your latest product reviews returns them.

## Troubleshooting

### 401 Unauthorized

Cause: The Store ID and API Key do not match.

Fix: Copy both again from Integrations, API.

### Invitation rejected

Cause: That order_id was already invited.

Fix: Each order can be invited once; check list_product_invitations.

---

Source: https://docs.awwtomation.com/docs/integrations/reviews-io/