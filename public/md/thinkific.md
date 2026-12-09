# Thinkific setup for Awwtomation

You paste one value into Awwtomation: a Thinkific API Access Token, made under Settings, Code & Analytics, API Access Tokens. No subdomain, no app to install.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.thinkific.com/api/public/v1
- Credentials screen: https://www.thinkific.com/
- Provider docs: https://developers.thinkific.com/api/api-documentation

## Approval required before this works

No one reviews you, but Thinkific includes the API only on the Grow plan and above: its pricing page lists API access from Grow, and its developer docs say sites below that get a 401 even with a good token.

- Typical wait: None. A token can be made straight away once the site is on Grow or higher
- Cost: Per thinkific.com/pricing: Grow is $164 a month billed annually or $219 billed monthly. Start ($82 annual, $109 monthly) does not include the API. Older plans call the equivalent tier Pro + Growth.
- Blocked until approved: Everything. Without the API on the plan, Thinkific refuses every call.
- Works meanwhile: You can read the API docs and plan what the AI should do. Nothing can be connected until the site is on Grow or higher.

## What you need

- A Thinkific site on the Grow plan or above (Pro + Growth on some older plans). The Start plan does not include the API
- A site owner or admin login, to reach Settings
- A few features are limited further: multi-item checkout and subscription changes need Plus with Thinkific Payments

## Get your Thinkific credentials

### 1. Open Code & Analytics in your site's settings

Sign in to your Thinkific site's admin, click Settings, then open the Code & Analytics tab and scroll to the API Access Tokens section. If you see only an API section with a key, keep scrolling: Awwtomation needs an API Access Token, not that older API key.

### 2. Add a token and choose its expiry

Click Add API access token, enter a name such as Awwtomation, choose an expiry date and click Save. The token stops working on that date, so pick one that suits you and note it somewhere: you will make a new one then.

### 3. Copy the token

Copy the value under API Access Token now. Thinkific shows it only once; afterwards only the name and expiry date are listed.

### 4. Paste the token into Awwtomation

In Awwtomation, paste the token into API Access Token and connect. Awwtomation checks it and shows your site's name. The token reaches only that one site, so there is nothing more to choose.

## Fields Awwtomation asks for

- API Access Token (accessToken) [required]: In Thinkific: Settings, Code & Analytics, API Access Tokens, Add API access token. Give it a name, choose an expiry date, Save, then copy the value. Thinkific shows it only once. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Thinkific, then follow "Connect Thinkific".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Thinkific" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Thinkific connection Verified with your site's name and records its web address and currency. Asking the AI to list your courses returns them.

## Troubleshooting

### Thinkific did not accept this token

Cause: undefined

Fix: The token was removed, has passed its expiry date, or was not copied whole; or you copied the older API key rather than an API Access Token. A site below the Grow plan gets the same answer. Check the plan, make a new token under Code & Analytics and paste that.

### A course is missing, or a course id says not found

Cause: undefined

Fix: Courses made with the new course builder are not in Thinkific's REST API. Ask the AI to use list_courses_graphql and get_course_graphql, which reach them.

### A student only has the free preview

Cause: undefined

Fix: Thinkific treats an enrollment with no activation date as a preview. Awwtomation's tools give full access unless asked otherwise; for an existing enrollment, ask the AI to activate it with update_enrollment.

### A call says the API rate limit was exceeded

Cause: undefined

Fix: Thinkific allows 120 REST requests a minute per site, 10 at a time, and 2000 GraphQL points a minute. Wait a minute, and ask for fewer rows at a time.

### A feature is refused as forbidden

Cause: undefined

Fix: Thinkific limits some features by plan, and enrollment changes need Grow or above. Check which plan the site is on.

### A beta tool stopped working or changed

Cause: undefined

Fix: Tools marked Beta use Thinkific's beta GraphQL API, which it may change without notice. Tell Awwtomation support which tool it was.

---

Source: https://www.docs.awwtomation.com/docs/integrations/thinkific/