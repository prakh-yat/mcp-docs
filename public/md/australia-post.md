# Australia Post setup for Awwtomation

A free PAC API key for postage prices, and for contract shipping a Shipping and Tracking API key, its password and your account number. Either one is enough.

- Auth: API credentials
- Setup time: 5 min
- Credentials screen: https://developers.auspost.com.au
- Provider docs: https://developers.auspost.com.au/apis/shipping-and-tracking/info/integration/creating-key

## What you need

- For postage prices: an email address to register for a free PAC API key
- For shipments, labels, orders and tracking: an Australia Post eParcel, StarTrack or MyPost Business contract with Shipping and Tracking API access. Australia Post first issues a testbed key, then a production key once it has checked your integration

## Get your Australia Post credentials

### 1. Get a free PAC API key (optional)

Open the Postage Assessment Calculator registration page in the Australia Post Developer Centre, fill in your details and submit. The key arrives by email. Copy it into the PAC API key field. Skip this if you only want contract shipping.

Screen: https://developers.auspost.com.au/apis/pacpcs-registration

### 2. Get your Shipping and Tracking key (optional)

This needs a business contract. For the testbed, use the key, password and account number from the welcome pack Australia Post emailed you. For production, accept the invitation email, log in to the Developer Centre, open the Projects tab and select Create API Key. Name the key and create a secret: the secret is the password. Copy both into Shipping and Tracking API key and Shipping and Tracking API password.

Screen: https://developers.auspost.com.au/apis/shipping-and-tracking/info/integration/creating-key

### 3. Add your account number and environment

Enter your charge account number in Account number: 10 digits for Australia Post (leading zeros are added for you), 8 digits for StarTrack. Under Environment choose Testbed for a testbed key or Production for a production key.

### 4. Paste it into Awwtomation

In Awwtomation, open the Australia Post connector, fill in the fields for the products you use and click Connect. Awwtomation checks each product with Australia Post straight away. Stored encrypted and used only on our servers.

## Fields Awwtomation asks for

- PAC API key (pacApiKey): Postage calculator key
- Shipping and Tracking API key (apiKey): Optional. Needs an eParcel, StarTrack or MyPost Business contract. Australia Post emails the testbed key; make a production key under Projects in the Developer Centre (developers.auspost.com.au) once Australia Post has checked your integration.
- Shipping and Tracking API password (password): The secret you set when you made the key (for the testbed it is in the welcome pack).
- Account number (accountNumber): Your charge account number. Australia Post numbers are 10 digits (leading zeros are added for you); StarTrack numbers are 8 digits.
- Environment (environment): Real shipments and charges.

## Connect in Awwtomation

- Open Marketplace, pick Australia Post, then follow "Connect Australia Post".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Australia Post" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Australia Post as Connected, with your account name and number and which products are connected (Shipping and Tracking, Postage calculator, or both). Ask the AI for a postage quote or your recent shipments to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Australia Post did not accept the Shipping and Tracking key and password. Testbed and production keys are different, so a testbed key with Production selected (or the other way round) fails.

Fix: Check the Environment choice, copy the key and password again, and reconnect.

### Account not found or refused

Cause: The account number is wrong, unpadded for a StarTrack account, or not linked to this key's organisation.

Fix: Use the 10 digit Australia Post number or the 8 digit StarTrack number for the contract this key belongs to. On the testbed use the number from the welcome pack.

### Postage calculator tools say the PAC key is missing

Cause: The connection only has Shipping and Tracking credentials.

Fix: Register for a free PAC API key and reconnect with it in the PAC API key field.

### 429 Too Many Requests

Cause: Australia Post limits how often shipments, labels and tracking can be read.

Fix: Wait a minute and retry, asking for several ids in one call.

---

Source: https://docs.awwtomation.com/docs/integrations/australia-post/