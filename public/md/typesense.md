# Typesense setup for Awwtomation

You paste two values into Awwtomation: your Typesense server's address and an API key. On Typesense Cloud both come from the Generate API Keys button on your cluster's page. A Cluster Management API key is optional and adds clusters, backups, logs and billing.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://YOUR-HOST/
- Credentials screen: https://cloud.typesense.org/clusters
- Provider docs: https://typesense.org/docs/latest/api/api-keys.html

## What you need

- A Typesense Cloud cluster, or a self-hosted Typesense server reachable from the internet over https. A server on plain http, on a private network or only on your own computer cannot be reached
- On Typesense Cloud, access to the cluster. On a team account, your role has to allow managing keys
- Optional: a Cluster Management API key, if you also want the AI to manage clusters, backups and billing

## Get your Typesense credentials

### 1. Open your cluster on Typesense Cloud

Sign in at cloud.typesense.org and open the cluster you want to connect. If you run Typesense yourself, skip to the step about self-hosted servers.

Screen: https://cloud.typesense.org/clusters

### 2. Press Generate API Keys

On the cluster's page, click Generate API Keys. It gives you the cluster's hostnames, an admin key and a search-only key. A cluster has to have finished starting up first. Use the admin key if the AI should read and change data, and the search-only key if it should only search. Copy the hostname too: it looks like `abc123.a1.typesense.net`. On a cluster with several nodes, use the one without a number after the id.

Screen: https://cloud.typesense.org/clusters

### 3. Self-hosted: find your address and key

Your address is where the server answers over https, with its port if that is not 443, such as `https://search.example.com:8108`. The admin key is the `--api-key` the server was started with. On a package install, it is in the config file at `/etc/typesense/typesense-server.ini`. Check that `https://your-address/health` opens in a browser and shows `{"ok":true}`.

Screen: https://typesense.org/docs/guide/install-typesense.html

### 4. Optional: make a Cluster Management API key

Skip this unless the AI should manage clusters, backups, logs or billing. On Typesense Cloud open your Account page, scroll to the bottom and click Read More next to the question about programmatic access. Pick the key's capabilities, starting with `clusters:read` and `metrics:read`, and click New Cluster Management API Key. Copy it now, because it is shown only once.

Screen: https://cloud.typesense.org/account/management-api-keys

### 5. Paste the values into Awwtomation and connect

In Awwtomation open Typesense, enter the server address and paste the API key. Add the management key under More options if you made one. If your key only reaches some collections, name one of them there too. Click Connect Typesense. Awwtomation checks that the address is a Typesense server, then that the key works, and names the connection after your server.

Screen: https://app.awwtomation.com/marketplace

## Fields Awwtomation asks for

- Server address (host) [required]: On Typesense Cloud this is the hostname on your cluster's page. Self-hosted: your server's address, with its port if it is not 443.
- API key (apiKey) [required]: Use the admin key to read and change everything, or the search-only key to only search. Stored encrypted.
- Cluster Management API key (managementApiKey): Optional, Typesense Cloud only. Adds clusters, backups, logs and billing. From Account, Cluster Management API Keys.
- A collection this key can search (testCollection): Only for a key limited to named collections, which cannot be checked without one.

## Connect in Awwtomation

- Open Marketplace, pick Typesense, then follow "Connect Typesense".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Typesense" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

Awwtomation checks that your address answers as Typesense before it sends the key, then tries the key and marks the connection Verified under your server's address. It notes when the key can only search, when the server is older than version 30, and whether the management key was accepted.

## Troubleshooting

### "... does not answer like a Typesense server ..."

Cause: The address is not your Typesense server, or something else answers there.

Fix: On Typesense Cloud, use the hostname from your cluster's page. On your own server, include the port, and check that `/health` shows `{"ok":true}`.

### "We could not reach ... over HTTPS ..."

Cause: The server is down, the port is wrong, or it only speaks plain http. Typesense serves plain http unless it is given a certificate.

Fix: Give the server a TLS certificate or put an https proxy in front of it, then connect that address. Awwtomation does not send keys over plain http.

### "... is not a public internet address ..."

Cause: The address points at `localhost` or a private network, which Awwtomation cannot reach.

Fix: Run Typesense somewhere public, such as Typesense Cloud, and connect that address.

### "... refused the connection ..."

Cause: An IP allowlist or a firewall in front of the cluster blocked the request.

Fix: Allow Awwtomation through it, or remove the restriction, then connect again.

### "Typesense ... did not accept this API key ..."

Cause: The key is wrong or revoked, or it only reaches named collections, which cannot be checked without one of their names.

Fix: Copy the key again. For a key limited to named collections, enter one of them under **More options**.

### "That is a Cluster Management API key ..."

Cause: The management key was pasted in the API key field.

Fix: Paste a cluster's admin key in that field, from **Generate API Keys**, and put the management key under **More options**.

### A tool answers 401 after connecting

Cause: Typesense uses 401 both for a bad key and for a key that lacks the action. The message names the action the tool needs.

Fix: Reconnect with a key that has it, such as the admin key. If every tool fails this way, the key was revoked.

### Synonym or curation tools answer 404

Cause: Version 30 replaced per-collection synonyms and overrides with synonym sets and curation sets, so the tool may be for another version.

Fix: The message names the tool for the other kind. `typesense_overview` shows your server's version.

---

Source: https://www.docs.awwtomation.com/docs/integrations/typesense/