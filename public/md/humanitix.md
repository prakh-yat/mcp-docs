# Humanitix setup for Awwtomation

You paste one value into Awwtomation: a Humanitix API key, found under Account, Advanced, Public API key. One key belongs to one host account, so there is nothing else to choose.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.humanitix.com/v1
- Credentials screen: https://console.humanitix.com/console/account/advanced/integrations
- Provider docs: https://api.humanitix.com/v1/documentation

## What you need

- A Humanitix host account, the login you use to run your events at console.humanitix.com
- A verified email address on that account: Humanitix refuses the key until it is verified
- If you already use a key in another tool, copy that same key instead of generating a new one: generating a new key stops the old one working

## Get your Humanitix credentials

### 1. Open Advanced in your Humanitix account

Sign in to the [Humanitix console](https://console.humanitix.com), click Account in the top menu bar and choose Advanced. The link above goes straight there.

Screen: https://console.humanitix.com/console/account/advanced/integrations

### 2. Copy your key, or generate one

Open Public API key (some accounts show it as API key). If a key is already there, copy it. If there is none, generate one and copy it. Generating a new key stops any older key working, so if another tool uses the old one, copy that key instead, or update that tool afterwards.

Screen: https://console.humanitix.com/console/account/advanced/integrations

### 3. Paste the key into Awwtomation

In Awwtomation, paste the key into API key and connect. Awwtomation checks it against Humanitix and stores it encrypted. The key never reaches your AI client.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Humanitix: Account, Advanced, Public API key. Copy the key shown there, or generate one if there is none yet. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Humanitix, then follow "Connect Humanitix".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Humanitix" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Humanitix connection Verified, labels it with your account's market, and notes how many events the account has. Asking the AI to list your upcoming events returns them.

## Troubleshooting

### Humanitix does not recognise that as an API key

Cause: undefined

Fix: The key was not copied whole. Copy it again from Account, Advanced, Public API key, on its own, with nothing before or after it.

### Humanitix did not accept this API key

Cause: undefined

Fix: A newer key has probably replaced it, because generating a key stops the old one. Copy the current key from Account, Advanced, Public API key.

### This Humanitix account has not verified its email address

Cause: undefined

Fix: Verify the address in Humanitix, then connect again.

### The AI cannot find an event you can see in the console

Cause: undefined

Fix: The event may be in another Humanitix market than your account. Tell the AI which one, such as NZ, US, GB, or DE for the EU. A newer key also reaches only its own account's events, not events another host shares with you.

### A ticket cannot be checked in

Cause: undefined

Fix: Humanitix refuses a cancelled ticket. Ask the AI to open the ticket and show its status.

### Humanitix is limiting requests

Cause: undefined

Fix: Humanitix allows 200 API requests a minute. Wait a minute and ask again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/humanitix/