# TikTok Shop setup for Awwtomation

You end up pasting three values from one TikTok Shop Partner Center app: the App Key, the App Secret, and the whole Copy authorization link URL that carries your service id and market domain.

- Auth: OAuth authorization
- Setup time: 30 min in Partner Center, plus developer onboarding and any app review
- API base URL: https://open-api.tiktokglobalshop.com
- Credentials screen: https://partner.tiktokshop.com/
- Provider docs: https://partner.tiktokshop.com/docv2/page/authorization-overview-202407

## Approval required before this works

TikTok Shop Partner Center requires a developer application per app, reviewed and approved by TikTok Shop, before the app goes Live and gains access to the products and scopes it requested - the docs are explicit that you do not have API access until the application is approved.

- Typical wait: Not published. TikTok Shop Partner Center states no SLA for the developer application, and its review docs are behind a JavaScript-rendered portal that publishes no turnaround figure. Plan for at least a week and budget for several, and treat any specific week-count quoted in third-party blog posts as unverified.
- Cost: No fee for Partner Center registration or the app application.
- Blocked until approved: Every production Shop API domain: products, inventory, orders, fulfilment, logistics, finance/settlements, returns, affiliate and customer service. A shop owner cannot complete the authorisation flow for an app that is not Live, so no shop_cipher or access token for a real shop exists until approval lands. Products and scopes are approved against your stated use case - finance and customer service APIs in particular - so an approved app still cannot call endpoints outside what it was granted. Higher order-volume rate limits are a separate request after go-live requiring proof of monthly order volume; TikTok publishes no turnaround for it.
- Works meanwhile: Register on TikTok Shop Partner Center, create the app and get an app key and app secret immediately, then develop against a development/test shop and the sandbox environment. The full OAuth handshake, payload shapes, HMAC request signing and webhook handling can all be built and verified before you submit.

## What you need

- A TikTok Shop Partner Center developer account with onboarding complete. Sign in to the Partner Center that matches your market, partner.us.tiktokshop.com for US and partner.tiktokshop.com for the rest of the world
- Market and Seller type decided before you create the app, because they may not be editable afterwards
- A backend-controlled Redirect URL to receive the authorization code
- A webhook URL, if the app needs order, product, fulfillment or authorization event notifications
- App review if the app is a Connector app, reaches 25 or more seller authorizations, or Partner Center flags it. US and UK compliance review can take three or more weeks

## Get your TikTok Shop credentials

### 1. Sign in to the Partner Center for your market

Open the Partner Center that matches your market, partner.us.tiktokshop.com for US shops and partner.tiktokshop.com everywhere else. Click Log in, or Join now to start developer onboarding.

Screen: https://partner.tiktokshop.com/

### 2. Create the app under App & Service

Open App & Service from the navigation panel and click Create app & service. Select Custom, set Service category, Default name, Market and Seller type, turn on Enable API, add your Redirect URL, then click Create.

Screen: https://partner.tiktokshop.com/docv2/page/create-your-app

### 3. Enable the API scopes the connector needs

Open App & Service > your app > Manage > Manage API and tick only the access scopes you need. Click Save.

Screen: https://partner.tiktokshop.com/docv2/page/access-scope

### 4. Copy the App Key and App Secret

Open App credentials / Basic information on the app detail page. Copy App Key into Awwtomation's App key field and App Secret into App secret.

### 5. Copy the authorization link into Awwtomation

Click Copy authorization link on the app page and paste the whole URL into Awwtomation's Authorization link field. Do not hand-edit the host.

Screen: https://partner.tiktokshop.com/docv2/page/seller-authorization-guide

## Fields Awwtomation asks for

- App key (clientId) [required]: Partner Center → App & Service → your app → App key. Public; it is sent on every API request.
- App secret (clientSecret) [required]: Same screen as the app key. Used server-side only to sign requests; stored encrypted and never sent to the browser or to any tool.
- Authorization link (serviceId) [required]: Partner Center → your app → 'Copy authorization link', pasted whole. It carries both the service id and the right consent domain for your market (US sellers get services.us.tiktokshop.com). A bare service id works too and is treated as non-US.

## Callback URL to register

https://app.awwtomation.com/api/providers/tiktok-shop/callback

## Connect in Awwtomation

- Open Marketplace, pick TikTok Shop, then follow "Connect TikTok Shop".
- The form opens with "Before you start"; click "Continue anyway" when ready.
- After sign-in, choose the shops to connect and a workspace for each; each becomes its own connection.
- Click "Authorize with TikTok Shop" and approve at TikTok Shop. An Owner or Admin must connect OAuth connectors.
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows TikTok Shop as Connected. Behind the scenes it exchanges the seller's auth_code at `https://auth.tiktok-shops.com/api/v2/token/get` and then calls Get Authorized Shops. When that returns your shop, the product, order and fulfilment tools appear.

## Troubleshooting

### The token exchange fails with an invalid grant type

Cause: TikTok Shop expects grant_type=authorized_code, not the standard OAuth authorization_code.

Fix: Awwtomation handles this. If you are testing by hand, use exactly authorized_code.

### The seller lands on the consent page but sees the wrong region or a domain error

Cause: The authorization link belongs to a different market than the seller's shop.

Fix: Re-copy the authorization link from the Partner Center that matches your market. US apps use services.us.tiktokshop.com and everywhere else uses services.tiktokshop.com.

### The pasted authorization link redirects to an unfamiliar host

Cause: TikTok currently 301-redirects the US entry to services.tiktokshops.us, and the redirect keeps the query string intact.

Fix: Paste the link exactly as Partner Center gives it. A bare service id also works and is treated as non-US.

### auth_code is rejected as expired or already used

Cause: The code is valid for 30 minutes and can only be redeemed once.

Fix: Have the seller reopen the authorization link and finish the Awwtomation connect step immediately.

### An endpoint returns a permission error after the seller authorized

Cause: The scope was added to the app after the seller granted access, so their token does not include it.

Fix: Enable the scope in Partner Center, then ask the seller to open the authorization link again. Check granted_scopes in the new token.

### No online seller can authorize the app

Cause: The app is still in the development stage.

Fix: Test with a Seller Center test account created under Development Shops in Partner Center, then follow the launch or review path for your app type.

### The connection stops working after about a week

Cause: The access token has a default validity of 7 days.

Fix: Awwtomation refreshes it automatically against https://auth.tiktok-shops.com/api/v2/token/refresh. If it still drops, the seller may have cancelled authorization under Seller Center > App Store > My apps and incidents, so ask them to reauthorize.

---

Source: https://www.docs.awwtomation.com/docs/integrations/tiktok-shop/