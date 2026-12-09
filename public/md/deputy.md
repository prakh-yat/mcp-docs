# Deputy setup for Awwtomation

You enter two things: your Deputy address, such as acme.au.deputy.com, and a permanent token you make inside Deputy. Deputy asks for an OAuth client before it gives you a token, so you make one first, even though only the token is used. There is nothing to apply for.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://{install}.{geo}.deputy.com/api
- Credentials screen: https://once.deputy.com/my/
- Provider docs: https://developer.deputy.com/docs/using-a-permanent-token

## What you need

- A Deputy account, on any plan or a trial
- Sign in as a System Administrator if every tool should work: a token acts as the person who made it, with that person's access level at each location
- Only if the AI should change anything: an owner or admin in Awwtomation to allow write actions

## Get your Deputy credentials

### 1. Copy your Deputy address

Sign in to Deputy and pick your business if you have several. Look at your browser's address bar and copy the first part, such as acme.au.deputy.com. The letters after your business name are your region: au, eu, uk or na. Awwtomation needs this because each Deputy business has its own address.

### 2. Open the OAuth clients page

Add /exec/devapp/oauth_clients to the end of your address and open it, for example https://acme.au.deputy.com/exec/devapp/oauth_clients. Then click New OAuth Client. Deputy wants a client before it issues a token, even though Awwtomation only uses the token.

Screen: https://{install}.{geo}.deputy.com/exec/devapp/oauth_clients

### 3. Fill in the form and save

For Name type Awwtomation, and for Description anything you like. Leave Logo Url empty. Redirect Uri has to be filled in but is not used for a token, so type http://localhost. Click Save this OAuth Client.

### 4. Get the permanent token

You land on the client's summary page. Click Get an Access Token. A window shows the permanent token. Copy it before you close the window: Deputy shows it only once. If you lose it, click the button again for a new one.

### 5. Connect it in Awwtomation

Open Deputy in Awwtomation. Paste your address into Deputy address and the token into Permanent token, then connect. Awwtomation asks Deputy who the token belongs to, stores the token encrypted and keeps this connection on that one business. New connections start read-only until an owner or admin allows write actions.

## Fields Awwtomation asks for

- Deputy address (address) [required]: Copy it from your browser's address bar while you are in Deputy. It looks like acme.au.deputy.com.
- Permanent token (permanentToken) [required]: In Deputy, add /exec/devapp/oauth_clients after your address and open it. Click New OAuth Client, give it a name and description, type http://localhost as the Redirect Uri, and save. Then click Get an Access Token and copy the token. Deputy shows it only once. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Deputy", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Deputy, then follow "Connect Deputy".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Deputy" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Deputy" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Deputy connection Verified under your business name and address and notes whose token it is. Asking the AI who is working right now, or for this week's shifts, returns your own people and areas.

## Troubleshooting

### "That is not a Deputy business address."

Cause: The address is another site, or Deputy's sign-in page at once.deputy.com, which is not your business.

Fix: Open your business in Deputy and copy the address from your browser. It looks like **acme.au.deputy.com**.

### "Deputy did not accept this permanent token at acme.au.deputy.com."

Cause: The token was copied incompletely, was made in a different Deputy business, or has been removed.

Fix: On **/exec/devapp/oauth_clients** in this business, open your client, click **Get an Access Token** and copy the new token.

### "Deputy could not be reached at acme.au.deputy.com."

Cause: The address has a typing mistake or the wrong region, or Deputy is having trouble.

Fix: Copy the address from your browser again. If it is right, check **status.deputy.com**.

### The page at /exec/devapp/oauth_clients will not open

Cause: Your Deputy login may not have the access level that manages clients.

Fix: Ask a System Administrator to make the token, or to raise your access level.

### A tool answers 403

Cause: The person who made the token is not allowed to do this in Deputy, at this location or at all.

Fix: Make the token as a System Administrator, or use the tools that person's access level allows.

---

Source: https://www.docs.awwtomation.com/docs/integrations/deputy/