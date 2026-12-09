# Krafto setup for Awwtomation

One value: a Krafto MCP access token. You create it in Krafto's MCP Dashboard, tick what it may do (search the catalog, read your library, download your assets, and anything more you want the AI to do) and paste it into Awwtomation. No developer app, OAuth client or callback URL is involved, and a free Krafto account works.

- Auth: API credentials
- Setup time: 2 min
- API base URL: https://mcp.trykrafto.xyz/mcp
- Credentials screen: https://www.trykrafto.xyz/mcp/dashboard
- Provider docs: https://www.trykrafto.xyz/docs/auth-scopes

## What you need

- A Krafto account. The free plan works; paid plans (Krafto Go, Pro and Ultra, from US$5 a month) add more of the catalog to your plan
- Access to Krafto's MCP Dashboard at trykrafto.xyz/mcp/dashboard while signed in
- Only if the AI should claim free assets, change your wishlist, post reviews, create bundles or buy with your Krafto Wallet: an owner or admin in Awwtomation to allow write actions

## Get your Krafto credentials

### 1. Open Krafto's MCP Dashboard

Sign in to Krafto and open the MCP Dashboard (trykrafto.xyz/mcp/dashboard). This is where Krafto keeps the tokens AI clients use, and where you can revoke one later.

Screen: https://www.trykrafto.xyz/mcp/dashboard

### 2. Create a token with the permissions the AI needs

Create a new access token and name it `Awwtomation`. Under permissions, tick Search catalog, Read your library and Download owned assets; add Account so the AI can see your plan and quota. Only tick claiming free assets, wishlist, reviews, bundles or Wallet spend if you want the AI to do those. Wallet spend lets it buy assets with your Krafto Wallet.

### 3. Copy the token

Krafto shows the token once. Copy all of it (it starts with `mcp_live_`) and keep the page open until it is pasted into Awwtomation.

### 4. Paste the token into Awwtomation

Open the Krafto connector in Awwtomation, paste the token into Krafto MCP access token and click Connect Krafto. Awwtomation checks the token with Krafto's MCP server and loads the tools it may use.

### 5. Check the connection in Awwtomation

The Krafto card in Awwtomation reads Connected, with your Krafto name and plan when the token may read the account. Every tool on Krafto's own MCP server is mirrored as a `krafto_` tool, and a tool Krafto adds later is reachable at once through `krafto_call_tool`. Claims, wishlist, reviews, bundles and wallet purchases wait until an owner or admin allows write actions in Awwtomation.

## Fields Awwtomation asks for

- Krafto MCP access token (accessToken) [required]: In Krafto, open the MCP Dashboard, create an access token, tick the permissions the AI should have, and copy it. Stored encrypted.

## Connect in Awwtomation

- Open Marketplace, pick Krafto, then follow "Connect Krafto".
- Choose an existing workspace or create one.
- The form checks the key live; "Connect Krafto" unlocks when the check passes. Members get "Send for approval".
- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.
- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.

## Verify

The Krafto card in Awwtomation shows Connected. Asking the AI for the connection profile (`krafto_connection_profile`) lists the tools by area with the permission each needs, and asking it to find an asset (`krafto_search_assets`) returns matching assets with prices and formats rather than an authorization error.

## Troubleshooting

### "Krafto did not accept this connection's MCP access token"

Cause: The token was revoked, expired, or only part of it was copied.

Fix: Create a new token in Krafto's MCP Dashboard, copy all of it (it starts with mcp_live_) and reconnect Krafto in Awwtomation.

### "Krafto accepted the token but offers it no tools"

Cause: The token was created with no permissions ticked.

Fix: Give it at least Search catalog, Read your library and Download owned assets in the MCP Dashboard, or create a new token with them, and connect again.

### A tool answers that the token is not allowed to use it

Cause: The token lacks the permission that tool needs (Krafto answers SCOPE_UNAUTHORIZED).

Fix: Tick that permission for the token in the MCP Dashboard. krafto_connection_profile lists the permission each tool needs.

### A download link is refused

Cause: You do not own the asset, and it is neither free nor included in your plan.

Fix: Check krafto_check_entitlement. A free or plan-included asset can be added with krafto_claim_free_asset once write actions are allowed; anything else has to be bought first.

### A download link stopped working

Cause: Krafto signs download links for 15 minutes only.

Fix: Ask the AI for a fresh link and download it straight away.

---

Source: https://www.docs.awwtomation.com/docs/integrations/krafto/