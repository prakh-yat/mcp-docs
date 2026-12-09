# PartnerStack setup for Awwtomation

If you run a partner program, you paste two values into Awwtomation: the public key and the secret key from Settings, Integrations in PartnerStack. If you earn as a partner, you paste one partner API key instead. A key belongs to one PartnerStack account, so there is nothing to choose afterwards.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.partnerstack.com/api
- Credentials screen: https://app.partnerstack.com/settings/integrations
- Provider docs: https://docs.partnerstack.com/reference/auth

## What you need

- A PartnerStack account, as a company running a program (vendor) or as a partner
- Access to Settings in your PartnerStack dashboard
- Nothing to apply for: the keys are already on your settings page, and no developer app or review is needed
- Tracking tool only: a tracking token, made on the same Integrations page

## Get your PartnerStack credentials

### 1. Open your API keys

Running a program? Sign in to PartnerStack, open Settings, then Integrations, then Partnerstack API Keys. Earning as a partner? Skip to the partner step below.

Screen: https://app.partnerstack.com/settings/integrations

### 2. Copy the public key and secret key

Copy both keys from the Production box for your real program. Use the Test box to try things safely: customers made with test keys are marked as test, and transactions for them pay no rewards. The public key starts with `pk_` and the secret key with `sk_`. Do not mix keys from the two boxes. The secret key can do a lot in your account, so do not share it anywhere else.

Screen: https://app.partnerstack.com/settings/integrations

### 3. If you earn as a partner: copy your partner API key

Sign in to your partner dashboard, open Settings, then API. Click Reveal on a key and copy it, or click Create new key. Partner keys are one value, and they reach the programs you have joined, your customers, transactions, rewards, payouts and the marketplace.

Screen: https://docs.partnerstack.com/reference/partner-api-authentication

### 4. Connect in Awwtomation

Open Awwtomation's PartnerStack form. Vendors paste the Public key and Secret key. Partners leave those empty, open More options, and paste the Partner API key. Click Connect PartnerStack. Awwtomation checks the keys with PartnerStack straight away.

Screen: https://docs.partnerstack.com/reference/auth

### 5. Optional: add a tracking token

You only need this to record click signups from your own server. At the bottom of Settings, Integrations, find your tracking tokens and click Create New key. Paste it into Tracking token under More options in Awwtomation. Everything else works without it, and partner accounts do not use it.

Screen: https://docs.partnerstack.com/docs/step-2-create-token-to-authorize-s2s-requests

### 6. Check it is connected

The PartnerStack card in Awwtomation reads Connected, labelled with your partner groups, or your team's name for a partner. New connections start read-only, so adding partners, paying rewards and recording transactions wait until an owner or admin allows write actions in Awwtomation.

## Fields Awwtomation asks for

- Public key (publicKey): In PartnerStack: Settings, Integrations, PartnerStack API Keys. Partners leave this empty.
- Secret key (secretKey): From the same box as the public key. Stored encrypted. Partners leave this empty.
- Partner API key (partnerApiKey): For partner accounts, in place of the two keys above. In PartnerStack: Settings, API, then Reveal on a key or Create new key. Stored encrypted.
- Tracking token (trackingToken): Only to record click signups from the server. At the bottom of Settings, Integrations, click Create New key.

## Connect in Awwtomation

- Open Marketplace, pick PartnerStack, then follow "Connect PartnerStack".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect PartnerStack" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the PartnerStack connector as Connected, labelled with your partner groups or your partner team's name, after one read of your groups or partnerships.

## Troubleshooting

### PartnerStack did not accept these keys

Cause: A key was copied only in part, the two keys came from different boxes, or a partner key is in the vendor fields.

Fix: Copy both keys again from the same box under Settings, Integrations, Partnerstack API Keys, then connect again.

### PartnerStack did not accept this partner API key

Cause: The key was changed, or it is a vendor key.

Fix: Open Settings, API in your partner dashboard, click Reveal on a key or make a new one, and connect again. If you run a program, use the public and secret keys instead.

### A tool says it needs vendor keys, or a partner key

Cause: PartnerStack has separate APIs for companies running a program and for partners, and this connection has the other kind of key.

Fix: Connect PartnerStack again with the kind of key that tool needs. Payouts and the marketplace need a partner key. Groups, leads, deals, webhooks and reports need vendor keys.

### A transaction is refused for a test customer

Cause: Transactions for test customers have to be recorded with test keys.

Fix: Check which box the connected keys came from. Connect the Test keys to work with test customers, and the Production keys for your real program.

### A report export is refused for 2 hours

Cause: PartnerStack allows one export per report and person every 2 hours, and 20 per person.

Fix: Wait, or use another teammate's email. The person's email also holds the finished export.

### The tracking token was not accepted

Cause: It was copied only in part, or it was removed.

Fix: Make a new one at the bottom of Settings, Integrations, or leave the field empty if you do not need server-to-server tracking.

---

Source: https://www.docs.awwtomation.com/docs/integrations/partnerstack/