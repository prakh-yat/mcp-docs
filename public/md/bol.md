# bol setup for Awwtomation

Connect your bol seller account with your own API keys. In the Seller Dashboard open Instellingen, then Diensten, then API instellingen. Fill in the technical contact if asked, then create a key in the Retailer API section and paste its client ID and secret here. To include advertising, create a second key in the Advertising API section and paste that pair too. Awwtomation exchanges them for short-lived tokens on its servers. The connection starts read-only.

- Auth: API credentials
- Provider docs: https://api.bol.com/retailer/public/Retailer-API/authentication.html

## Fields Awwtomation asks for

- Auth type (connectionType): bol uses OAuth client credentials. Awwtomation stores the pairs encrypted and only ever sends them to login.bol.com.
- Retailer API client ID (clientId) [required]: Seller Dashboard, Instellingen, Diensten, API instellingen, Retailer API section.
- Retailer API secret (clientSecret) [required]: Shown once when the key is created. Stored encrypted.
- Advertising API client ID (optional) (adsClientId): Same page, Advertising API section. A different pair from the Retailer one. Needed for the bol_ads_* tools.
- Advertising API secret (optional) (adsClientSecret): The secret of the Advertising API key.
- Environment (environment): Leave on live. The demo answers every call with bol's fixed examples and still needs a real key.

## Connect in Awwtomation

- Open Marketplace, pick bol, then follow "Connect bol".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect bol" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

---

Source: https://www.docs.awwtomation.com/docs/integrations/bol/