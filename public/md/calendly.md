# Calendly setup for Awwtomation

You end up pasting one Calendly personal access token, generated under Automations → Integrations & apps → API and webhooks and shown only once.

- Auth: API credentials
- Setup time: 4 min
- API base URL: https://api.calendly.com
- Credentials screen: https://calendly.com/integrations/api_webhooks
- Provider docs: https://developer.calendly.com/how-to-authenticate-with-personal-access-tokens

## What you need

- A Calendly account you can sign in to
- Access to the email inbox on that account, because Calendly sends a verification code before it issues the token
- A paid plan for the scheduling and webhook endpoints. Standard, Teams, Enterprise or legacy Professional all work
- An account that can already see the event types and scheduled events you want Awwtomation to reach, because the token inherits your own user's permissions

## Get your Calendly credentials

### 1. Open the API and webhooks integration

Click Automations in the left sidebar, then select the Integrations & apps tab. Find the API and webhooks tile and open it.

Screen: https://calendly.com/integrations/api_webhooks

### 2. Start a new personal access token

On the API and webhooks page, click Get a token now. If you already have tokens listed, click Generate new token instead.

Screen: https://calendly.com/integrations/api_webhooks

### 3. Name the token and create it

Under Choose a name for this token, type a name you will recognise later, such as `awwtomation`. Click Create token.

### 4. Enter the emailed authentication code

Calendly emails you an authentication code. Open the email, then type the code into the verification prompt to continue.

### 5. Copy the token into Awwtomation

Click Copy token and paste the value into Awwtomation's Personal Access Token field.

## Fields Awwtomation asks for

- Personal Access Token (accessToken) [required]: In Calendly: click your avatar → Integrations & apps → API & webhooks → Personal access tokens → Generate new token (name it, e.g. "awwtomation"). Copy the token; it's shown only once. Requires a paid plan (Standard/Teams/Enterprise or legacy Pro). Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Calendly, then follow "Connect Calendly".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Calendly" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the connector as Connected with your Calendly name and organization URI. A test call listing event types returns your booking pages.

## Troubleshooting

### 401 Unauthorized on every call

Cause: The token was truncated on copy, or a stale token from a deleted Calendly user is being reused.

Fix: Generate a fresh token from Automations → Integrations & apps → API and webhooks and paste the whole string with no leading or trailing spaces.

### You closed the token dialog before copying

Cause: Calendly does not store or redisplay the token value anywhere.

Fix: Delete the token from the Personal access tokens list and generate a new one.

### The verification code never arrives

Cause: Calendly sends the code to the account email, which may be filtered or delayed.

Fix: Check spam and any shared-inbox rules, then click Resend code. The code is tied to the sign-in email on the Calendly account, not to your Awwtomation login.

### 403 Forbidden on webhook or scheduling endpoints

Cause: The Calendly account is on a free plan, or your user role is not an admin or owner of the organization.

Fix: Upgrade to Standard or Teams and above, or create the token from an account with organization admin rights.

### 403 on the activity log or invitee-deletion tools

Cause: Those endpoints are Enterprise only regardless of token.

Fix: Skip those tools, or connect a token from an Enterprise organization.

### 429 Too Many Requests

Cause: Too many calls in a short window from the same token.

Fix: Wait out the Retry-After header. Awwtomation retries automatically, so space out large sync jobs.

---

Source: https://www.docs.awwtomation.com/docs/integrations/calendly/