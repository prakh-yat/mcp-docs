# Freshdesk setup for Awwtomation

You end up pasting your Freshdesk helpdesk domain and the personal API key revealed on your agent Profile Settings page. Awwtomation sends it as HTTP Basic auth with the key as the username.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://YOUR-DOMAIN.freshdesk.com/api/v2
- Credentials screen: https://YOUR-DOMAIN.freshdesk.com/a/profiles/edit (replace YOUR-DOMAIN with your Freshdesk domain)
- Provider docs: https://developers.freshdesk.com/api/

## What you need

- A Freshdesk account on any plan, including trials
- A verified agent login, because Freshdesk hides the API key until the agent's email is verified
- An agent whose role can see every group and ticket you want the AI to reach, because the key inherits that agent's permissions

## Get your Freshdesk credentials

### 1. Note your helpdesk domain

Sign in to the agent portal and read the host in the address bar. In `https://acme.freshdesk.com` the domain is acme.

### 2. Open Profile Settings

Click your profile picture in the top-right corner of the agent portal and choose Profile Settings.

Screen: https://YOUR-DOMAIN.freshdesk.com/a/profiles/edit (replace YOUR-DOMAIN with your Freshdesk domain)

### 3. Click View API key

On the right pane of the profile page, below the change password block, click View API key and complete the captcha.

Screen: https://YOUR-DOMAIN.freshdesk.com/a/profiles/edit (replace YOUR-DOMAIN with your Freshdesk domain)

### 4. Paste the domain and key into Awwtomation

Copy the revealed key, then paste the domain into Freshdesk domain and the key into API key in Awwtomation. Click Connect.

## Fields Awwtomation asks for

- Freshdesk domain (domain) [required]: The first part of your Freshdesk URL: https://<your-company>.freshdesk.com. You can paste the full URL and we'll extract the domain. This is the account the MCP is locked to.
- API key (apiKey) [required]: In Freshdesk: click your profile picture (top-right) → Profile Settings → 'View API Key' (complete the captcha). The key inherits the permissions of that agent. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Freshdesk, then follow "Connect Freshdesk".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Freshdesk" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Freshdesk connection as Connected against your domain, and asking it to list recent tickets returns real ticket subjects and IDs from your helpdesk.

## Troubleshooting

### 401 Unauthorized on every call

Cause: The key was copied with surrounding whitespace, or it belongs to a different Freshdesk domain than the one entered.

Fix: Re-copy the key from Profile Settings on the same helpdesk and confirm the domain field matches the host in the address bar.

### The View API key button does not appear

Cause: The agent's email address has not been verified. Freshdesk only shows the key to verified agents.

Fix: Open the Freshdesk verification email for that agent, or resend it from Admin then Agents, verify, then reload Profile Settings.

### 403 Forbidden on some tickets or groups

Cause: The key inherits the creating agent's role, so a restricted-scope agent cannot see other groups' tickets.

Fix: Generate the key from an agent with a broader role, or widen that agent's ticket scope in Admin then Roles.

### 429 Too Many Requests

Cause: The hourly API call budget for your plan was exhausted, often by a bulk export.

Fix: Wait for the window to reset and space out bulk operations. The Retry-After response header says how long to wait.

---

Source: https://www.docs.awwtomation.com/docs/integrations/freshdesk/