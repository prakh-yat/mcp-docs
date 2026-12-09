# Gumroad setup for Awwtomation

You paste one value into Awwtomation: the access token from a small application you create under Settings, Advanced in Gumroad. Awwtomation finds out which account it belongs to, so there is nothing else to fill in.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://api.gumroad.com/v2
- Credentials screen: https://gumroad.com/settings/advanced
- Provider docs: https://gumroad.com/help/article/280-create-application-api.html

## What you need

- A Gumroad account. Every account can make an application, on any plan
- No review or approval is needed, and the Redirect URI is not used when you generate your own token

## Get your Gumroad credentials

### 1. Open Advanced settings

Sign in to Gumroad and open Settings, then the Advanced tab (the link below goes straight there). Scroll down to Create application. If you already have an application there for your own use, you can skip to the third step and use its token.

Screen: https://gumroad.com/settings/advanced#application-form

### 2. Create the application

Enter Awwtomation as the Application name and `http://127.0.0.1` as the Redirect URI. Gumroad's help page suggests that address when the token is only for your own account, because it is not used. The icon is optional. Click Create application.

Screen: https://gumroad.com/settings/advanced#application-form

### 3. Generate the access token

Gumroad opens the application's page with an Application ID and an Application Secret. You do not need those: all three values look alike, and only the token works here. Click Generate access token, then copy the value in the Access Token field.

Screen: https://gumroad.com/settings/advanced

### 4. Paste the token into Awwtomation

In Awwtomation, paste the token into Access token and connect. Awwtomation checks whose account it is by asking Gumroad for your profile, stores the token encrypted and locks the connection to your account. New connections start read-only until an owner or admin allows write actions.

## Fields Awwtomation asks for

- Access token (accessToken) [required]: In Gumroad open Settings, then Advanced. Under Create application, enter Awwtomation as the Application name and http://127.0.0.1 as the Redirect URI, and click Create application. Then click Generate access token and copy the Access Token. Stored encrypted.

## Connect in Awwtomation

- One click: if the form says "One click, no setup", click "Connect Gumroad", sign in and approve. If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".
- Open Marketplace, pick Gumroad, then follow "Connect Gumroad".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Gumroad" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- A one-click connection may need "Grant write access at Gumroad" before writes work.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Gumroad connection Verified under your Gumroad name. Asking the AI how your products sold in the last 30 days returns your sales by product.

## Troubleshooting

### "Gumroad did not accept this token. On your application under Settings, Advanced, click Generate access token and paste that value. The Application ID and Application Secret look similar but do not work here."

Cause: The Application ID or Application Secret was pasted instead of the token, the token was cut short, or the application has since been deleted.

Fix: Open the application under **Settings**, **Advanced**, click **Generate access token** and copy the **Access Token** field.

### "That does not look like a Gumroad access token."

Cause: Something other than the token was pasted, such as a link or a sentence.

Fix: Paste only the value from the **Access Token** field. Awwtomation never needs your Gumroad password.

### A tool answers that the token does not include what the call needs

Cause: The application was made before Gumroad added that permission.

Fix: Create a new application under **Settings**, **Advanced**, generate its token and update the connection in Awwtomation.

### A write tool is missing or refused

Cause: New connections start read-only.

Fix: Ask an owner or admin to allow write actions on the Gumroad connection in Awwtomation.

### A product is not found by its link name

Cause: Gumroad finds products by id or by their short permalink. A custom link name you chose is not an id.

Fix: Ask the AI to list your products first, so it uses the product's id.

---

Source: https://www.docs.awwtomation.com/docs/integrations/gumroad/