# Impact.com setup for Awwtomation

You paste two values into Awwtomation: the Account SID and the Auth Token of an access token you create in impact.com. Awwtomation works out whether the account is a brand, a partner or an agency. An agency then chooses the whole agency or one brand it manages.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.impact.com
- Credentials screen: https://app.impact.com/
- Provider docs: https://integrations.impact.com/rest-apis/api-quick-start/create-an-api-key

## What you need

- An impact.com brand, partner or agency account
- Access to Settings, Technical, API in that account
- Nothing to apply for: a token works as soon as you create it

## Get your Impact.com credentials

### 1. Open the API settings

Sign in to impact.com. On a brand or partner account, select your user profile at the top, then Settings. On an agency account, open the menu on the left, then Settings. In the settings list, go to *Technical* and select API.

Screen: https://app.impact.com/

### 2. Create an access token

Select Create Access Token. Give it a name such as Awwtomation and a short description, and leave API Version on the latest one, which is the default. Select Next, choose a Primary Contact, and select Next again.

Screen: https://integrations.impact.com/rest-apis/api-quick-start/create-an-api-key

### 3. Choose what the token can do

Switch on the API categories and access scopes you want this token to have, then select Create. For everything to work, turn on read and write in each area. For reports and lookups only, choose read. Keep read access to company information on if you can: Awwtomation uses it to find your account's name.

Screen: https://integrations.impact.com/rest-apis/api-quick-start/create-an-api-key

### 4. Copy the Account SID and Auth Token

Select your new token's card, then API Credentials on the left. Copy the Account SID and the Auth Token. The Auth Token works like a password, so keep it out of chats and shared files.

Screen: https://integrations.impact.com/rest-apis/api-quick-start/create-an-api-key

### 5. Connect in Awwtomation

Open the Impact.com card in Awwtomation, paste the Account SID and the Auth Token, and select Connect. Awwtomation checks them with impact.com and finds out what kind of account this is. Then choose the account to connect. An agency sees Whole agency and each brand it manages: choosing a brand keeps this connection on that one brand.

### 6. Check it is connected

The Impact.com card in Awwtomation reads Connected, with your company's name. New connections start read-only, so reversing actions, submitting conversions and other changes wait until an owner or admin allows write actions in Awwtomation.

## Fields Awwtomation asks for

- Account SID (accountSid) [required]: On the token's API Credentials page. It is like a username, and it usually starts with IR.
- Auth Token (authToken) [required]: Paste your Auth Token
- Account type (optional) (accountType): We find this out for you. Only fill it in if we say we could not tell, which can happen with a token that has very few scopes.

## Connect in Awwtomation

- Open Marketplace, pick Impact.com, then follow "Connect Impact.com".
- After sign-in, choose the accounts to connect and a workspace for each; each becomes its own connection.
- The form checks the key live; "Connect Impact.com" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows the Impact.com connector as Connected, labelled with your company's name, after one read of your company information.

## Troubleshooting

### impact.com did not accept that Account SID and Auth Token

Cause: One was copied only in part, or the token was reset, disabled or deleted. Resetting a token keeps the Account SID but replaces the Auth Token.

Fix: Copy both again from the token's API Credentials page, then connect again.

### Awwtomation says it could not tell what kind of account this is

Cause: The token works, but none of the areas Awwtomation checks are switched on for it.

Fix: Turn on read access for company information on the token, or type brand, partner or agency under More options on the form.

### A tool says the token is not allowed

Cause: That API category is off for this token, or the token is disabled.

Fix: Under Settings, Technical, API, open the token and switch on the matching scope.

### A report or click export is refused for today

Cause: impact.com allows 100 report exports and 10 click exports a day, and about 1,000 other calls an hour, with fewer for partner actions, clicks and reports.

Fix: Wait for the limit to reset. Asking for the same export again returns the same job, so check the earlier job rather than starting a new one.

### A list of actions is refused

Cause: impact.com needs both ends of a date range, at most 45 days apart and no more than three years back.

Fix: Ask for a shorter period. The AI can use the tool that splits a longer one for you, impact_list_actions_range.

---

Source: https://www.docs.awwtomation.com/docs/integrations/impact-com/