# Cloudinary setup for Awwtomation

You paste three values into Awwtomation, all from Settings, API Keys in Cloudinary: your cloud name, an API key and its API secret. A key belongs to one product environment, so the connection stays on that cloud. Managing product environments and users takes a separate account management key, which is optional.

- Auth: API credentials
- Setup time: 1 min
- API base URL: https://api.cloudinary.com/v1_1/{cloud_name}
- Credentials screen: https://console.cloudinary.com/app/settings/api-keys
- Provider docs: https://cloudinary.com/documentation/admin_api

## What you need

- A Cloudinary account on any plan, the free one included
- The Master admin, Admin or Technical admin role, which is what shows the API Keys page
- Optional, for managing product environments, users and permissions: an account management key. Cloudinary offers that on Enterprise plans, on request

## Get your Cloudinary credentials

### 1. Open the API Keys page

Sign in to [Cloudinary](https://console.cloudinary.com) and open Settings, then API Keys. The link above opens the page directly. Your cloud name is at the top. If you have more than one product environment, switch to the one you want to connect first.

Screen: https://console.cloudinary.com/app/settings/api-keys

### 2. Choose a key

Use a key in the list, or click Generate New API Key to make one just for this, which you can cancel on its own later. Give it a Key Name such as Awwtomation, choose its Roles, pick AI Agent under How will you use this key?, and click Create. Cloudinary may ask you to confirm it is you. A key can only do what its roles allow, so choose an admin role for read and write tools.

Screen: https://console.cloudinary.com/app/settings/api-keys

### 3. Copy the cloud name, key and secret

Copy the cloud name, then the API Key. For the API Secret, click the eye icon to show it and copy it. Copy the separate values rather than the API environment variable, which Cloudinary shows with placeholders in it.

Screen: https://console.cloudinary.com/app/settings/api-keys

### 4. Paste the three values into Awwtomation

In Awwtomation, paste them into Cloud name, API key and API secret and connect. Awwtomation checks them straight away, finds your data region and locks the connection to that cloud.

### 5. Optional: add account management

If your account has Provisioning API access, open Settings, then Account Management Keys, and copy the account ID, key and secret into More options in Awwtomation. This adds tools for product environments, API keys, users, groups, roles and billing usage. Leave them empty if you do not need these: everything else works without them.

Screen: https://console.cloudinary.com/app/home/dashboard

## Fields Awwtomation asks for

- Cloud name (cloudName) [required]: At the top of the API Keys page. It is also in your image links: res.cloudinary.com/your-cloud-name/.
- API key (apiKey) [required]: On the same page, in the API Key column. Generate New API Key if you want one just for this.
- API secret (apiSecret) [required]: Beside the key. Choose the eye icon to show it, then copy. Stored encrypted.
- Account ID (accountId): Only to manage product environments, users and permissions by AI. Enterprise plans, on request. In Settings, Account Management Keys.
- Account management key (accountKey): From Settings, Account Management Keys.
- Account management secret (accountSecret): From Settings, Account Management Keys. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Cloudinary, then follow "Connect Cloudinary".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Cloudinary" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation marks the Cloudinary connection Verified with your cloud name and records its data region, folder mode and plan. Asking the AI how much of your plan you have used returns your credits, storage and bandwidth.

## Troubleshooting

### Cloudinary did not accept these details

Cause: undefined

Fix: The three values must come from the same product environment, and the key must be active. Copy them again from Settings, API Keys. If you copied the API environment variable, replace it with the separate values: it shows placeholders in place of your key and secret.

### Cloudinary refused this API key

Cause: undefined

Fix: The key's role does not allow API access. Choose another role for it, or make a new key, in Settings, API Keys.

### I cannot see the API Keys page

Cause: undefined

Fix: It takes the Master admin, Admin or Technical admin role. Ask someone with one of those roles to make a key for you.

### The AI says it has hit a rate limit

Cause: undefined

Fix: The Admin API allows 500 requests an hour on the free plan and from 2,000 on paid plans, and resets on the hour. Uploads, tags, context, metadata, renames and deletions through the Upload API have no such limit.

### An asset comes back as not found

Cause: undefined

Fix: An asset is named by its type too. Video and audio are video, documents are raw, and images and videos have no file extension in their public ID. Ask the AI to use get_asset_details, which tries each type.

### Provisioning API access is not on for this account

Cause: undefined

Fix: Account management keys come with Enterprise plans, on request. Leave those three fields empty to connect without them.

---

Source: https://www.docs.awwtomation.com/docs/integrations/cloudinary/