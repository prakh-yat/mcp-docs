# Luma setup for Awwtomation

Nothing has to be typed into Awwtomation. You click Authorize with Luma, sign in to Luma and approve Awwtomation. There is no developer app or callback URL to set up, and any Luma account works. Under More options you can use an API key instead, from a calendar on Luma Plus, for webhooks, cancelling events and organization tools.

- Auth: OAuth authorization
- Setup time: 1 min
- API base URL: https://mcp.luma.com
- Credentials screen: https://luma.com/calendar/manage/api-keys
- Provider docs: https://help.luma.com/p/mcp

## What you need

- A Luma account that manages the events or calendars you want to work with
- Pop-up blockers must allow the Luma sign-in window to open
- Only for the API key route: Luma Plus on the calendar
- Only if the AI should change anything: an owner or admin in Awwtomation to allow write actions

## Get your Luma credentials

### 1. Start the connection from Awwtomation

Open the Luma connector in Awwtomation and click Authorize with Luma. There are no fields to fill in: no API key, no developer app and nothing to register.

### 2. Sign in to Luma and approve

The window opens on luma.com. Sign in with the account that manages your events if you are not signed in already, then click Authorize. Luma may show an Unverified App notice with Awwtomation's address, because it has not reviewed the app. Your AI will see what this account can see in Luma, and changes are made as this account.

### 3. Use an API key instead, if you need one

Optional, and only if you need webhooks, cancelling events or organization tools. It needs Luma Plus on the calendar. Open luma.com/calendar/manage/api-keys, choose the calendar, generate an API key and copy it. Back in Awwtomation, open More options, paste it into API key and connect. A key replaces signing in, and each key reaches only the calendar it was made on.

Screen: https://luma.com/calendar/manage/api-keys

### 4. Check it is connected

The Luma card in Awwtomation reads Connected. New connections start read-only, so anything that changes Luma or contacts your guests waits until an owner or admin allows write actions in Awwtomation.

## Fields Awwtomation asks for

- How you connect (connectionType): Click Authorize, sign in to Luma and approve. There is nothing to copy or paste, and it works on any Luma account.
- API key (for webhooks, cancelling events and organizations) (apiKey): Optional, and it replaces signing in. Needs Luma Plus on the calendar. In Luma: open your calendar, Settings, Developer, then generate a key and copy it. A key reaches one calendar. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Luma, then follow "Connect Luma".
- Choose an existing workspace or create one.
- Click "Authorize with Luma" and approve at Luma. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

The Luma card in Awwtomation shows Connected. Asking the AI for the connection profile (`luma_connection_profile`) shows how it is connected and what it can reach, and asking for your upcoming events returns them rather than an authorization error.

## Troubleshooting

### The sign-in window never opens

Cause: A pop-up blocker is stopping the Luma window.

Fix: Allow pop-ups for Awwtomation in your browser and click Authorize with Luma again.

### Luma shows Page Not Found instead of the approval page

Cause: Luma has to read Awwtomation's sign-in details from its address, and could not reach them. This happens on a private or local Awwtomation address.

Fix: Connect from your public Awwtomation address, or use an API key under More options.

### "Your Luma sign-in has ended"

Cause: The sign-in expired, or Awwtomation's access was removed in Luma.

Fix: Reconnect Luma in Awwtomation. It takes one click and a sign-in.

### "Luma did not accept this API key"

Cause: The key was copied in part, or it was deleted or replaced.

Fix: Copy it again from your calendar's Developer settings in Luma, or generate a new one.

### "Luma refused this API key"

Cause: API keys need Luma Plus on the calendar.

Fix: Upgrade the calendar in Luma, or connect by signing in, which needs no plan.

### The AI says a tool needs an API key connection

Cause: Webhooks, cancelling events and organization tools are only on Luma's API.

Fix: Reconnect Luma with an API key from a calendar on Luma Plus, under More options.

### Luma answers 429

Cause: Luma allows 200 requests a minute per calendar, and 500 for an organization key. Going over blocks the key for one minute.

Fix: Wait a minute, then try again with a narrower request.

---

Source: https://www.docs.awwtomation.com/docs/integrations/luma/