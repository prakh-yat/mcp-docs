# Loop Returns setup for Awwtomation

You paste one API key from the Developer tools page in Loop admin. The key belongs to one shop, and the scopes you tick decide what the AI can do.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://api.loopreturns.com/api/2026-10
- Credentials screen: https://admin.loopreturns.com/settings/developers
- Provider docs: https://docs.loopreturns.com/api-reference/authentication

## Approval required before this works

No one reviews you, but Loop's help center says the Developers page, where API keys are made, may not be available on every plan. Loop's pricing page does not list which plans include it.

- Typical wait: None once your plan includes it. A key works as soon as you generate it.
- Cost: Loop does not publish API pricing. Ask your Merchant Success Manager or support@loopreturns.com.
- Blocked until approved: The whole connector if you cannot see Developer tools in Loop admin. On a plan that has it, Loop still has to turn on the Return Create API, Commerce Data and Checkout+ for your shop before those tools answer.
- Works meanwhile: Open Developer tools in Loop admin to check. If you can see API Keys there, you can connect today.

## What you need

- A Loop admin login for the shop you want to connect, at admin.loopreturns.com
- A Loop plan that includes the Developers page. Loop's help center says it may not be on every plan, so check that you can open Developer tools
- A decision on what the AI may do: the scopes you tick on the key are the outer limit

## Get your Loop Returns credentials

### 1. Open Developer tools in Loop

Sign in at admin.loopreturns.com. Open Returns management, then Tools & integrations, then Developer tools. Scroll past the webhooks to the API Keys section.

Screen: https://admin.loopreturns.com/settings/developers

### 2. Generate a key with the scopes you want

Click Generate API key and tick the scopes the AI should have. Returns and Orders cover most jobs. Give the key a name you will recognise, such as `Awwtomation`, then click Generate.

Screen: https://admin.loopreturns.com/settings/developers

### 3. Copy the key

Copy the new key from the API Keys section and keep it safe. Anyone with it can do what its scopes allow.

### 4. Paste it into Awwtomation

Open the Loop Returns connector in Awwtomation. Paste the key into API key and click Connect. Awwtomation checks it with Loop and shows your shop's name and the scopes on the key.

## Fields Awwtomation asks for

- API key (apiKey) [required]: Paste your Loop API key

## Connect in Awwtomation

- Open Marketplace, pick Loop Returns, then follow "Connect Loop Returns".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Loop Returns" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks Loop Returns Connected and shows your shop's name and the key's scopes. Asking for recent returns lists real return ids from that shop.

## Troubleshooting

### Loop did not accept this API key

Cause: The key was cut off when pasted, was deleted in Developer tools, or belongs to a different environment.

Fix: Copy the key again from Developer tools, or generate a new one, and paste the whole value.

### One tool says Unauthorized while others work

Cause: Loop answers 401 both for a wrong key and for a good key missing a scope.

Fix: Ask the AI to run get_api_key_info to see the key's scopes. Add the missing scope to the same key in Developer tools.

### You cannot find Developer tools in Loop admin

Cause: Loop's help center says the Developers page may not be on every plan.

Fix: Ask your Merchant Success Manager or support@loopreturns.com about adding it.

### Draft return tools answer draft-returns-not-enabled

Cause: The Return Create API is not turned on for your shop.

Fix: Ask your Loop point of contact to enable it, and add the Draft Returns scopes to the key.

### A return was processed but still shows as open

Cause: Loop queues processing, so a successful answer means it was accepted, not finished.

Fix: Read the return again in a moment. It closes when processing finishes. A return.processing.failed webhook reports a failure.

---

Source: https://www.docs.awwtomation.com/docs/integrations/loop-returns/