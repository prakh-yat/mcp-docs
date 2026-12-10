# Fathom setup for Awwtomation

An API key from your Fathom account (the AI meeting notetaker at fathom.video, not Fathom Analytics).

- Auth: API credentials
- Setup time: 2 min
- Credentials screen: https://fathom.video/customize#api-access-header
- Provider docs: https://developers.fathom.ai

## What you need

- A Fathom account on any plan (API access is included on all plans)
- An active Fathom user: a key stops working when its user is deactivated

## Get your Fathom credentials

### 1. Open API Access in Fathom

Sign in to Fathom (fathom.video), open User Settings and go to the API Access section.

Screen: https://fathom.video/customize#api-access-header

### 2. Generate an API key

Generate an API key and copy it. The key belongs to you: it sees the meetings you recorded and the ones shared with you or your team, never other people's private meetings. For every meeting shared across the company, use the key of an admin with view access to all shared calls.

Screen: https://developers.fathom.ai/quickstart

### 3. Paste it into Awwtomation

In Awwtomation, open the Fathom connector, paste the key into API key and click Connect. Awwtomation checks the connection with Fathom straight away.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Fathom open User Settings, find the API Access section, and generate an API key. Copy it. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Fathom, then follow "Connect Fathom".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Fathom" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Fathom as Connected, named after your company's email domain. Ask the AI to list your meetings from last week to try it.

## Troubleshooting

### 401 Unauthorized

Cause: Fathom did not accept the key: it was revoked, copied incompletely, or belongs to a user who was deactivated.

Fix: Generate a new key in User Settings, API Access and reconnect.

### 403 Forbidden

Cause: Fathom accepted the key but refused access, usually because its user was deactivated or removed from the team.

Fix: Ask a Fathom admin to reactivate the user, or connect with a key from an active user.

### 400 Bad Request or 422 Unprocessable

Cause: Fathom refused the key as entered, for example with extra text or spaces around it.

Fix: Copy the API key again on its own and reconnect.

### 429 Too Many Requests

Cause: Fathom allows 60 calls a minute per key, and 30 a minute for summaries and transcripts.

Fix: Wait a minute and connect again.

### Connected, but no meetings

Cause: The key sees only meetings its user recorded or that are shared with them or their team.

Fix: Record a call, share meetings with this user, or connect with an admin's key.

---

Source: https://docs.awwtomation.com/docs/integrations/fathom/