# DHL setup for Awwtomation

Any of three DHL logins: a free API key from an app in the DHL Developer Portal (tracking and service points), a DHL Paket business customer user and password (Parcel DE labels), and a MyDHL API username, password and account number from DHL Express.

- Auth: API credentials
- Setup time: 10 min
- Credentials screen: https://developer.dhl.com/user/apps
- Provider docs: https://developer.dhl.com/api-reference/shipment-tracking

## What you need

- A free DHL Developer Portal account (developer.dhl.com) for the API key
- For DHL Paket labels: a DHL Paket business customer contract and a user of the Post & DHL business customer portal. Production use needs DHL to approve your app for Parcel DE Shipping, usually within 1 to 3 working days. The sandbox works without a contract.
- For DHL Express: an active DHL Express account. DHL Express sends the MyDHL API username and password after you request access; they are separate from the portal API key.

## Get your DHL credentials

### 1. Create a DHL app for tracking

Sign in to the DHL Developer Portal (developer.dhl.com) or register for free. Open Shipment Tracking - Unified and click Get Access. Name the app, add Shipment Tracking - Unified and, for service point searches, Location Finder - Unified, then create it. Tracking access is granted at once with 250 calls a day.

Screen: https://developer.dhl.com/api-reference/shipment-tracking

### 2. Copy the DHL API key

Open My Apps, select your app and click Show under Credentials. Copy the API Key (the portal also calls it the Consumer Key). This is the DHL API key field. Stored encrypted and used only on our servers.

Screen: https://developer.dhl.com/user/apps

### 3. Optional: add Parcel DE Shipping for DHL Paket labels

On the Parcel DE Shipping (Post & Parcel Germany) page click Get Access and add the API to the same app. The sandbox is available straight away; production is approved by DHL by hand. In the connector fill in Parcel DE user name and Parcel DE password with a user of the Post & DHL business customer portal (a system user is best), and choose Production in Parcel DE environment. To try the sandbox instead, choose Sandbox and use the sandbox user and password shown on the Parcel DE Shipping page. Only if Parcel DE Shipping sits in a different app, put that app's key in Parcel DE API key under More options.

Screen: https://developer.dhl.com/api-reference/parcel-de-shipping-post-parcel-germany-v2

### 4. Optional: get MyDHL API access for DHL Express

On the MyDHL API (DHL Express) page click Get Access and follow the on-boarding with your DHL Express account number. Your DHL Express contact then sends a MyDHL API username and password, first for the test service and later for production. Fill in MyDHL API username, MyDHL API password and DHL Express account number, and choose Test or Production in MyDHL API environment to match the credentials.

Screen: https://developer.dhl.com/api-reference/dhl-express-mydhl-api

### 5. Paste it into Awwtomation

In Awwtomation, open the DHL connector, fill in the fields for the products you use (any one is enough) and click Connect. Awwtomation checks each product with DHL straight away.

## Fields Awwtomation asks for

- DHL API key (apiKey): API Key of your DHL app
- Parcel DE user name (parcelUsername): Optional, for DHL Paket labels. A user of the Post & DHL business customer portal (a system user is best). For the sandbox use user-valid.
- Parcel DE password (parcelPassword): The password of the business customer portal user. For the sandbox use the password shown on the Parcel DE Shipping page of the DHL Developer Portal.
- Parcel DE environment (parcelEnvironment): Real shipments, charged to your DHL Paket account.
- Parcel DE API key (parcelApiKey): Optional. Only when Parcel DE Shipping is in a different DHL Developer Portal app than the DHL API key above.
- MyDHL API username (expressUsername): Optional, for DHL Express. DHL Express sends the MyDHL API username and password to Express account holders after you request access in the DHL Developer Portal.
- MyDHL API password (expressPassword): MyDHL API password
- DHL Express account number (expressAccountNumber): Your DHL Express account number, usually 9 digits. Used as the shipper account on rates, shipments and pickups.
- MyDHL API environment (expressEnvironment): Real shipments, charged to your Express account.

## Connect in Awwtomation

- Open Marketplace, pick DHL, then follow "Connect DHL".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect DHL" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows DHL as Connected with the products it reached, for example DHL: Tracking, Location Finder, Parcel DE. Ask the AI to track a DHL parcel to try it.

## Troubleshooting

### DHL did not accept the API key

Cause: The key was copied incompletely, or the app does not include Shipment Tracking - Unified.

Fix: In My Apps open the app, check it lists Shipment Tracking - Unified, click Show under Credentials and copy the API Key again.

### DHL did not accept the Parcel DE user name, password or API key

Cause: The user or password is wrong for the chosen environment, or for production the app is not yet approved for Parcel DE Shipping.

Fix: Check Parcel DE environment, copy the business customer portal user and password again, and wait for DHL's approval email before using Production.

### DHL accepted the details but refused Parcel DE Shipping

Cause: The app does not include Parcel DE Shipping for this environment, or the portal user lacks the right for the billing number.

Fix: Add Parcel DE Shipping to the app in the DHL Developer Portal, and check the user's rights in the business customer portal.

### DHL Express did not accept the MyDHL API username and password

Cause: Test and production use different MyDHL API credentials, and the environment choice does not match them.

Fix: Choose Test or Production in MyDHL API environment to match the credentials DHL Express sent, then reconnect.

### DHL is limiting requests right now

Cause: The free tracking key allows 250 calls a day and one call every 5 seconds; the MyDHL API test service allows 500 calls a day.

Fix: Wait and try again. Ask DHL in the portal for a higher limit if you track many parcels.

---

Source: https://docs.awwtomation.com/docs/integrations/dhl/