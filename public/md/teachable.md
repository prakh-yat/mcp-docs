# Teachable setup for Awwtomation

You paste one value into Awwtomation: an API key the school owner makes under Settings, API in the Teachable admin. The key belongs to one school, so there is nothing else to choose.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://developers.teachable.com/v1
- Credentials screen: https://www.teachable.com/login
- Provider docs: https://docs.teachable.com/docs/authentication

## Approval required before this works

No one reviews you, but Teachable only offers its API on the Growth plan and above: the developer docs say "you must have a Teachable account on the Growth plan or higher".

- Typical wait: None. A key can be made straight away once the school is on Growth or higher
- Cost: Per teachable.com/pricing: Growth is $139 a month billed annually or $189 billed monthly, with 10,000 API requests a month and 100 a minute. Custom is by contacting sales. Starter ($29 annual, $39 monthly) and Builder ($69 annual, $89 monthly) do not list the API.
- Blocked until approved: Everything. Without the API on the plan there is no key to connect with.
- Works meanwhile: You can read the API docs and plan what the AI should do. Nothing can be connected until the school is on Growth or higher.

## What you need

- A Teachable school on the Growth plan or higher. Teachable does not offer the API on lower plans
- You are the school owner. Only the owner can open Settings, API
- No OAuth app, redirect URL or review is needed: the key is the whole setup

## Get your Teachable credentials

### 1. Sign in as the school owner

Sign in to Teachable and open your school's admin. The API page is only there for the school owner, so use that account. If you run several schools, open the one you want to connect: a key only ever works for the school it was made in.

Screen: https://www.teachable.com/login

### 2. Open Settings, then API

In the admin sidebar open Settings, then the API tab. The page lists your school's API keys. Click Create API Key.

### 3. Name the key and create it

In the popup window type a Name you will recognise, such as Awwtomation, and click Create. Then copy the key.

### 4. Paste the key into Awwtomation

In Awwtomation, paste the key into API key and connect. Awwtomation checks it with one small request and the connection is ready. New connections start read-only: allow write actions when you want the AI to create users or enroll students.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In your school's admin open Settings, then API, click Create API Key, name it Awwtomation, click Create and copy the key. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Teachable, then follow "Connect Teachable".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Teachable" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Teachable connection Verified and names it after one of the school's courses, because the Teachable API has no call that returns the school's own name. Asking the AI to list your courses, or for last month's sales, returns them from that school.

## Troubleshooting

### "Teachable did not accept this API key. Copy it again from Settings, then API, or create a new one. Only the school owner can see that page."

Cause: The key was copied only in part or has been revoked.

Fix: Open **Settings**, **API** as the school owner, create a new key and paste the whole of it.

### "Teachable refused this key. The API needs the Growth plan or higher, so check the school's plan in Teachable."

Cause: The school is not on a plan that includes the API, for example after a downgrade.

Fix: Move the school to Growth or higher, then connect again.

### "Teachable is limiting requests for this school right now. Try again in a minute."

Cause: The school went over 100 requests a minute. On Growth there is also a limit of 10,000 requests a month.

Fix: Wait a minute and try again. If it keeps happening, ask the AI for summaries and filtered lists rather than reading everything, or check whether the month's allowance has run out.

### There is no API tab under Settings.

Cause: You are not signed in as the school owner, or the school's plan does not include the API.

Fix: Sign in with the owner's account and check the plan.

---

Source: https://www.docs.awwtomation.com/docs/integrations/teachable/