# Shopware setup for Awwtomation

Your shop address and the Access key ID and Secret access key of a Shopware integration.

- Auth: API credentials
- Setup time: 4 min
- Credentials screen: https://docs.shopware.com/en/shopware-6/configuration/settings/system/integrationen/
- Provider docs: https://docs.shopware.com/en/shopware-6/configuration/settings/system/integrationen/

## What you need

- A Shopware 6 shop that opens on the internet over HTTPS
- An administration login that may create integrations (Settings, System, Integrations)

## Get your Shopware credentials

### 1. Open Integrations in the administration

Sign in to your Shopware administration (usually your shop address followed by /admin) and open Settings, then System, then Integrations.

Screen: https://docs.shopware.com/en/shopware-6/configuration/settings/system/integrationen/

### 2. Create the integration

Select Create integration and give it a name such as Awwtomation. Switch Administrator on so every tool works, or choose a role instead to limit what your AI can do (a role with read permissions only suits a read-only connection).

### 3. Copy the Access key ID and Secret access key

Shopware shows the Access key ID (it starts with SWIA) and the Secret access key. Copy both before you save: the secret is shown only once. If you lose it, edit the integration and regenerate the keys.

### 4. Paste it into Awwtomation

In Awwtomation, open the Shopware connector. Enter your Shop address (the address your storefront opens at, including any folder Shopware is installed in), paste the Access key ID and the Secret access key, and click Connect. Awwtomation checks the keys with your shop straight away.

## Fields Awwtomation asks for

- Shop address (shopUrl) [required]: The public HTTPS address your shop opens at, including any folder Shopware is installed in (for example https://example.com/shop). Pasting the administration address works too.
- Access key ID (accessKeyId) [required]: In the Shopware administration open Settings, System, Integrations and select Create integration. Give it a name, switch Administrator on (or choose a role), and copy the Access key ID.
- Secret access key (secretAccessKey) [required]: Shown with the Access key ID. Copy it before you save the integration: Shopware does not show it again. Stored encrypted and used only on our servers.

## Connect in Awwtomation

- Open Marketplace, pick Shopware, then follow "Connect Shopware".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Shopware" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation shows Shopware as Connected with your shop's name and Shopware version. Ask the AI for your latest orders to try it.

## Troubleshooting

### Shopware did not accept the Access key ID and Secret access key

Cause: The integration was deleted, its keys were regenerated, or the secret was copied incompletely.

Fix: Create a new integration in Settings, System, Integrations and paste both new values.

### The integration is not allowed to do this (403)

Cause: Administrator is switched off for the integration and its role lacks the permission.

Fix: Edit the integration in Settings, System, Integrations and switch Administrator on, or add the permission to its role.

### No Shopware 6 API at that address

Cause: The shop address points somewhere else, or Shopware is installed in a folder that was left out.

Fix: Enter the address your storefront opens at, including the folder, for example https://example.com/shop.

### Awwtomation cannot reach the shop

Cause: The shop is offline, has no HTTPS, or only opens on a private network.

Fix: Make sure the shop opens on the internet over HTTPS, then connect again.

### Too many requests (429)

Cause: The shop or its hosting limited the number of requests.

Fix: Wait a moment and retry.

---

Source: https://docs.awwtomation.com/docs/integrations/shopware/