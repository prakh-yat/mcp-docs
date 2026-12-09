# PrestaShop setup for Awwtomation

Your shop's address and a webservice key you create in the back office under Advanced Parameters, Webservice.

- Auth: API credentials
- Setup time: 3 min
- API base URL: https://{shop}/api
- Credentials screen: https://shop.example.com/admin (replace shop.example.com with your PrestaShop domain)
- Provider docs: https://devdocs.prestashop-project.org/9/webservice/tutorials/creating-access/

## What you need

- Back-office access with permission to manage webservice keys
- The webservice switched on (Advanced Parameters, Webservice) and the shop's /api address reachable

## Get your PrestaShop credentials

### 1. Turn on the webservice

In the back office open Advanced Parameters > Webservice, set Enable PrestaShop's webservice to Yes and save.

### 2. Add a key with the right permissions

Click Add new webservice key, click Generate!, describe it as Awwtomation, and tick GET for every resource the AI may read, plus POST, PUT and DELETE where it may change things. Save, and copy the key.

### 3. Paste the address and key into Awwtomation

In Awwtomation, open the PrestaShop connector, enter your shop's address (including any folder) and the key, then click Connect.

## Fields Awwtomation asks for

- Shop address (shopUrl) [required]: Your shop's public address, including any folder it lives in (for example https://example.com/shop).
- Webservice key (apiKey) [required]: In the back office open Advanced Parameters → Webservice, turn Enable PrestaShop's webservice on and save, then Add new webservice key: generate a key, tick the methods (GET, POST, PUT, DELETE) for each resource it may use, and save. Stored encrypted and used server-side only.

## Connect in Awwtomation

- Open Marketplace, pick PrestaShop, then follow "Connect PrestaShop".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect PrestaShop" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows PrestaShop as Connected with your shop's address. Asking for today's orders lists them.

## Troubleshooting

### 401 Unauthorized

Cause: The key is wrong or disabled.

Fix: Check the key under Advanced Parameters, Webservice, and that it is enabled.

### Webservice not found (404)

Cause: The webservice is off, or the /api address is not rewritten on the server.

Fix: Turn the webservice on; on Apache keep the .htaccess PrestaShop generates, on Nginx add the /api rewrite.

### Method not allowed on a resource

Cause: The key lacks that method for the resource.

Fix: Tick it for the resource in the key's permissions and save.

---

Source: https://docs.awwtomation.com/docs/integrations/prestashop/