# Stability AI setup for Awwtomation

You paste one value into Awwtomation: a Stability AI API key.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.stability.ai
- Credentials screen: https://platform.stability.ai/dashboard/api-keys
- Provider docs: https://docs.stability.ai/getting-started

## What you need

- A Stability AI account. Signing up with a Google account gives you 25 free credits
- Credits on the account, if your AI will make anything. One credit is one US cent, and you buy them on the Billing page. Checking your balance needs no credits

## Get your Stability AI credentials

### 1. Open your API keys in Stability AI

Sign in to Stability AI and open platform.stability.ai/dashboard/api-keys. A key reaches everything on its account and has no permission options, so sign in to the account whose credits you want to spend.

Screen: https://platform.stability.ai/dashboard/api-keys

### 2. Create a key for Awwtomation and copy it

You could copy a key you already have. A new one is better, because you can later delete it without touching your other apps. Create a key, then copy it rather than retyping it, since some characters look alike.

Screen: https://platform.stability.ai/dashboard/api-keys

### 3. Paste the key into Awwtomation

In Awwtomation, paste the key into API key and connect. Awwtomation checks it by reading your account and credit balance from Stability AI, which costs nothing. New connections start read-only, so your AI can check your balance and fetch finished results, but cannot make anything or spend credits until an owner or admin allows write actions.

## Fields Awwtomation asks for

- API key (apiKey) [required]: In Stability AI open your account, then API keys, and copy a key. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Stability AI, then follow "Connect Stability AI".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Stability AI" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Stability AI connection Verified, labels it with your account email and shows your credit balance. Asking the AI how many Stability AI credits you have returns the real number at no cost.

## Troubleshooting

### "Stability AI did not accept this API key..."

Cause: The key was copied incompletely or has been deleted.

Fix: Open platform.stability.ai/dashboard/api-keys and copy a key that is still active, or create a new one.

### The AI says it cannot make an image

Cause: The connection is read-only, which is how new connections start.

Fix: An owner or admin can allow write actions on the connection in Awwtomation.

### The AI says the account is out of credits

Cause: Stability AI answered 402, because the balance is too low for that call. Nothing was charged.

Fix: Buy credits at platform.stability.ai/dashboard/billing, then try again.

### A download link says the file has expired

Cause: Awwtomation keeps each finished file for one hour, then deletes it.

Fix: Save files when you get them. A job that gave a generation id can be fetched again for 24 hours. Anything else needs to be made again, which spends credits.

### The AI says it cannot read a file on my computer

Cause: Awwtomation runs on a server, so a path on your computer means nothing to it.

Fix: Give your AI a public link to the file, a download link from an earlier result, or the file as base64. Files can be up to 10 MiB.

### The result came back blurred

Cause: Stability AI's content moderation filtered the result. The answer shows finish_reason CONTENT_FILTERED.

Fix: Change the prompt and try again.

---

Source: https://www.docs.awwtomation.com/docs/integrations/stability-ai/