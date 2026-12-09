#!/usr/bin/env node
/**
 * Generate one MDX page per connector from two inputs:
 *   1. lib/connectors.json  — extracted from Awwtomation's ProviderDescriptors
 *   2. research/<slug>.json — researched credential steps + console UI spec
 *
 * Every page goes through this one template so all 126 read identically. A page
 * missing its research file still renders: it falls back to the descriptor's own
 * intro, fields and docs link, and simply omits the walkthrough.
 *
 *   node scripts/generate-integrations.mjs [--research <dir>]
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const researchDir =
  argv.includes("--research")
    ? argv[argv.indexOf("--research") + 1]
    : path.join(ROOT, "research");
const OUT = path.join(ROOT, "content/docs/integrations");

const connectors = JSON.parse(readFileSync(path.join(ROOT, "lib/connectors.json"), "utf8"));

// Gated connectors, so the agent-ready Markdown leads with the approval wait.
let APPROVALS = {};
try {
  APPROVALS = JSON.parse(readFileSync(path.join(ROOT, "lib/approvals.json"), "utf8"));
} catch {
  APPROVALS = {};
}
const approvalFor = (slug) => APPROVALS[slug];

// Guides served at a neutral page slug because the owner's trademark rules
// forbid its name in the URL. Mirrors pageSlugOf() in lib/trademarks.ts.
const TRADEMARKS = JSON.parse(readFileSync(path.join(ROOT, "lib/trademarks.json"), "utf8"));
const pageSlugOf = (slug) => TRADEMARKS[slug]?.pageSlug ?? slug;
// The same guides are titled without the brand. Mirrors lib/connectors.ts.
for (const c of connectors) {
  const renamed = TRADEMARKS[c.slug];
  if (renamed?.name) c.name = c.displayName = renamed.name;
  if (renamed?.tagline) c.tagline = renamed.tagline;
}

// Category map is authored in TypeScript; pull the literal pairs out of it so
// this script doesn't need a TS loader.
const catSrc = readFileSync(path.join(ROOT, "lib/categories.ts"), "utf8");
const CATEGORY = {};
{
  const body = catSrc.slice(catSrc.indexOf("CONNECTOR_CATEGORY"));
  const re = /["']?([a-z0-9-]+)["']?:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(body))) CATEGORY[m[1]] = m[2];
}

/* ---------------------------------------------------------------- escaping */

/** Escape YAML double-quoted scalars. */
const yaml = (s) => `"${String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

/**
 * Make prose safe for MDX. `{` opens an expression and `<` opens JSX, so both
 * must be escaped unless they're part of markup we emitted ourselves. Backslash
 * escapes are the MDX-sanctioned way rather than entity-encoding.
 *
 * Code spans are literal in MDX, so an escape inside one shows through as a
 * backslash: only the text between them is escaped.
 */
function mdxProse(s) {
  if (!s) return "";
  return String(s)
    .split(/(`[^`]*`)/)
    .map((part, i) => (i % 2 ? part : codeUrls(part)))
    .join("")
    .trim();
}

function escapeMdx(s) {
  return s
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}")
    // Escape every `<`. Researched prose contains placeholders like
    // `<your-subdomain>` that MDX would otherwise parse as an unclosed JSX tag;
    // it never contains intentional HTML, so there is nothing to preserve.
    .replace(/</g, "\\<");
}

/**
 * GFM autolinks every bare URL, but an API endpoint or a URL with a
 * placeholder host is not a page: clicking one lands on a 404 or the vendor's
 * marketing site. Set those as code and escape the prose around them.
 */
function codeUrls(text) {
  let out = "";
  let last = 0;
  for (const m of text.matchAll(/https?:\/\/[^\s`]+/g)) {
    const url = trimUrl(m[0]);
    const before = text.slice(0, m.index);
    // Already the target of a Markdown link, so not bare.
    if (before.endsWith("](")) continue;
    if (!isApiEndpoint(url, before) && !placeholderToken(url)) continue;
    out += escapeMdx(text.slice(last, m.index)) + "`" + url + "`";
    last = m.index + url.length;
  }
  return out + escapeMdx(text.slice(last));
}

/** Drop sentence punctuation and bold markers the URL match swallowed. */
function trimUrl(url) {
  let u = url;
  for (;;) {
    if (/[.,;:!?*_~'"\]]$/.test(u)) u = u.slice(0, -1);
    else if (u.endsWith(")") && u.split("(").length < u.split(")").length) u = u.slice(0, -1);
    else return u;
  }
}

const urlParts = (url) => {
  const [, host = "", path = ""] = /^https?:\/\/([^/?#]*)([^?#]*)/.exec(url) ?? [];
  return { host, path };
};

/**
 * Deliberately narrow, so documentation links stay links: an HTTP verb right
 * before the URL, an OAuth token endpoint, or a versioned path on an API host.
 * The host alone is not enough, since api.slack.com/apps and
 * docs.reporting.api.later.com are pages.
 */
function isApiEndpoint(url, before = "") {
  if (/\b(?:GET|POST|PUT|PATCH|DELETE)\s+["']?$/.test(before)) return true;
  const { host, path } = urlParts(url);
  if (/\/oauth2?\/token(?:\/|$)/i.test(path)) return true;
  return (
    /(?:^|\.)api\./i.test(host) && /\/v\d+(?:[./]|$)/.test(path) && !/docs/i.test(host + path)
  );
}

/**
 * The stand-in a researched URL uses for the reader's own tenant, or null:
 * `YOUR-SUBDOMAIN`, `<your-subdomain>`, `your-account`, or an example.com host.
 * Upper case only outside the host, because real paths such as Etsy's
 * /developers/your-apps contain a lower-case "your-".
 */
function placeholderToken(url) {
  const { host } = urlParts(url);
  if (/(?:^|\.)example\.com$/i.test(host)) return host;
  return (
    /YOUR[-_][A-Z]+/.exec(url)?.[0] ??
    /<your[-_][\w-]+>|your[-_][\w-]+/i.exec(host)?.[0] ??
    /your-(?:account|store|subdomain)/i.exec(url)?.[0] ??
    null
  );
}

/** "replace YOUR-SUBDOMAIN with your Zendesk subdomain", for a placeholder URL. */
function placeholderHint(url, name) {
  const token = placeholderToken(url);
  const thing = token.includes("example.com")
    ? "domain"
    : token.replace(/^<?your[-_]/i, "").replace(/>$/, "").replace(/[-_]/g, " ").toLowerCase();
  return `replace ${token} with your ${name} ${thing}`;
}

/** The id github-slugger gives a heading, for in-page links. */
const anchor = (s) => String(s).toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/ /g, "-");

/** A JS object literal for a JSX prop. JSON is valid JS, so this is safe. */
const expr = (v) => JSON.stringify(v);

/* ---------------------------------------------------------------- sections */

function factRow(c, r) {
  const items = [];
  if (r?.timeEstimate) items.push({ label: "Setup time", value: r.timeEstimate });
  items.push({
    label: "Auth",
    value: c.authKind === "oauth" ? "OAuth authorization" : "API credentials"
  });
  if (r?.apiBaseUrl) items.push({ label: "API base URL", value: r.apiBaseUrl });
  if (r?.rateLimits) items.push({ label: "Rate limits", value: r.rateLimits });
  return items.length ? `<FactRow items={${expr(items)}} />\n\n` : "";
}

function prerequisites(r) {
  if (!r?.prerequisites?.length) return "";
  return (
    `## What you need\n\n` +
    r.prerequisites.map((p) => `- ${mdxProse(p)}`).join("\n") +
    "\n\n"
  );
}

function steps(c, r) {
  if (!r?.steps?.length) {
    // No research yet — still tell the reader what they need.
    if (!c.fields.length) return "";
    return (
      `## Get your ${mdxProse(c.name)} credentials\n\n` +
      `Sign in to ${mdxProse(c.name)}, collect the values the connect form lists below, then ` +
      `[add ${mdxProse(c.name)} to Awwtomation](#add-${anchor(c.name)}-to-awwtomation).\n\n` +
      (c.docsUrl
        ? `The [${mdxProse(c.name)} API documentation](${c.docsUrl}) shows where each one lives.\n\n`
        : "")
    );
  }

  const consoleSpec = r.console
    ? {
        name: r.console.name ?? c.name,
        theme: r.console.theme ?? "light",
        brand: r.console.brand ?? "#7c3aed",
        sidebarDark: !!r.console.sidebarDark,
        // nav entries may be plain strings or {label, icon, badge, section}
        nav: r.console.nav ?? [],
        // the console's own top bar (search, account chip, action icons)
        ...(r.console.topbar ? { topbar: r.console.topbar } : {})
      }
    : null;

  let out = `## Get your ${mdxProse(c.name)} credentials\n\n<Steps>\n\n`;
  for (const s of r.steps) {
    out += `<Step>\n\n### ${mdxProse(s.title)}\n\n${mdxProse(s.body)}\n\n`;
    if (s.url && placeholderToken(s.url)) {
      out += `Open \`${s.url}\` (${escapeMdx(placeholderHint(s.url, c.name))}).\n\n`;
    } else if (s.url) {
      out += `[Go to this page in ${mdxProse(c.name)}](${s.url})\n\n`;
    }
    if (s.screen && consoleSpec) {
      out += `<StepScreen console={${expr(consoleSpec)}} screen={${expr(s.screen)}} />\n\n`;
    }
    out += `</Step>\n\n`;
  }
  out += "</Steps>\n\n";
  return out;
}

/* -------------------------------------------------- the app's connect flow */

/**
 * The vendor a one-click Connect button names ("Connect Google"), or null on a
 * page whose owner forbids its mark, where the guide just says "Connect".
 */
function oneClickVendor(c) {
  if (!c.oneClickVia) return null;
  return TRADEMARKS[c.slug]?.name ? null : c.oneClickVia.vendor ?? null;
}

/** The submit button of the bring-your-own form, as the dialog labels it. */
function submitLabel(c) {
  if (c.authKind === "oauth") return c.connectButtonLabel ?? `Authorize with ${c.name}`;
  return `Connect ${c.name}`;
}

/** Approval kinds that only bind someone using their own vendor app. */
const OWN_APP_GATES = new Set(["app-review", "developer-account", "developer-token", "scope-verification", "partner-application"]);

const LINK_HANDOFF = "/docs/get-started/first-integration/#let-someone-else-do-the-setup";
const LINK_ACCOUNTS = "/docs/concepts/connections/#one-sign-in-several-accounts";
const LINK_WRITE = "/docs/concepts/access-modes/#the-connections-write-switch";

/**
 * "Add X to Awwtomation": the connect dialog as it is today. One-click
 * availability is switched on in the app at runtime, so a connector planned
 * for it is documented both ways, keyed to the words the form shows.
 */
function connectSection(c) {
  const N = mdxProse(c.name);
  const vendor = oneClickVendor(c);
  const connectBtn = vendor ? `Connect ${mdxProse(vendor)}` : "Connect";
  const gated = approvalFor(c.slug)?.required;
  let out = `## Add ${N} to Awwtomation\n\n`;

  if (c.oneClickVia) {
    out +=
      `<Callout type="info" title="One-click sign-in">\n  Awwtomation can connect ${N} through its own ` +
      `${vendor ? `${mdxProse(vendor)} ` : ""}app. When the form says **One click, no setup**, click ` +
      `**${connectBtn}**, sign in and approve: there is nothing to copy and the credential steps above ` +
      `do not apply. When it says **Coming soon: one-click**, fill in the form below. To use an app you ` +
      `control even when one click is on, open **Advanced: use your own app** and enter its details ` +
      `there.\n</Callout>\n\n`;
    if (c.oneClickVia.family === "google") {
      out +=
        `One Google sign-in can cover several Google connectors: tick the others under **Also connect ` +
        `with this sign-in** and each one becomes its own connection.\n\n`;
    }
  }

  out += `In the Awwtomation app, open **Marketplace** and pick **${N}** to open **Connect ${N}**.`;
  if (gated) {
    const ownAppOnly = c.oneClickVia && OWN_APP_GATES.has(approvalFor(c.slug).kind);
    out +=
      ` ${ownAppOnly ? "When you use your own app, the" : "The"} form starts with the **Before you start** ` +
      `note shown on this page; click **Continue anyway** once you have what it asks for.\n\n`;
  } else {
    out += `\n\n`;
  }

  if (!c.hasAccountPicker) {
    out += `**Workspace.** Choose an existing workspace or create a new one. A workspace holds one MCP per platform.\n\n`;
  }

  // The dialog names its second step after what it holds (connect-dialog.tsx).
  const showCallback = !c.hideCallbackUrl && Boolean(c.callbackPath || c.redirect?.path);
  if (c.fields.length) {
    const step = c.authKind !== "oauth" ? "Credentials" : showCallback ? "Your app" : "Details";
    out += `**${step}.** Fill in the form:\n\n`;
    out += `<ConnectFields slug="${c.slug}" />\n\n`;
  }
  if (showCallback) out += `<CallbackUrl slug="${c.slug}" />\n\n`;

  if (c.hasAccountPicker) {
    out += `**Accounts.** The form has no workspace step: you choose the ${mdxProse(c.accountNoun?.plural ?? "accounts")} to connect, and the workspace each one goes in, after you sign in.\n\n`;
  }

  if (c.authKind === "oauth") {
    out +=
      `**Connect.** Click **${mdxProse(submitLabel(c))}**, sign in to ${N} and approve the request. ` +
      `${N} signs in with OAuth, so an Owner or Admin has to connect it.\n\n`;
  } else {
    out +=
      `**Check and connect.** As you paste, the form checks the credential with ${N} and shows the ` +
      `account it reached, and whether the key can make changes or is read-only. **${mdxProse(submitLabel(c))}** ` +
      `unlocks once the check passes; if the check cannot run at all, you can **Save anyway**. ` +
      `Members see **Send for approval** instead and choose who reviews it.\n\n`;
  }

  if (c.hasAccountPicker) {
    const plural = mdxProse(c.accountNoun?.plural ?? "accounts");
    const singular = mdxProse(c.accountNoun?.singular ?? "account");
    out +=
      `### Choose the ${plural} to connect\n\n` +
      `After you sign in, Awwtomation lists the ${plural} this login can reach under **Select ${plural} ` +
      `to connect**. Tick the ones you want, choose a workspace for each (or **New workspace…**), then ` +
      `click **Connect**. Each ${singular} becomes its own connection, so you can share and limit them ` +
      `separately. [How one sign-in covers several accounts](${LINK_ACCOUNTS}).\n\n`;
  }

  out +=
    `New connections start read-only. An Owner or Admin turns on **Allow write actions** on the ` +
    `connection's **Configure** page when the AI should be able to make changes.`;
  if (c.oneClickVia) {
    out +=
      ` A connection made in one click may only hold read permission at ${N}; the switch then shows ` +
      `**Grant write access at ${N}**, which sends you to approve the extra permission first.`;
  }
  out += ` [How write access works](${LINK_WRITE}).\n\n`;

  out +=
    `<Callout type="idea" title="Not the one holding the keys?">\n  ` +
    `${c.oneClickVia ? "When the form asks for credentials, " : ""}**Set it up with my AI** ` +
    `${c.oneClickVia ? "gives" : "in the form gives"} you a prompt for Claude in Chrome, ChatGPT, Comet or Gemini in Chrome that ` +
    `does the clicking in ${N} while you type your own passwords. **Send to a colleague** makes a ` +
    `one-time **Link for a colleague** that opens this form for the same workspace. ` +
    `[More on handing off setup](${LINK_HANDOFF}).\n</Callout>\n\n`;
  return out;
}

function scopesSection(c, r) {
  // A `scopes` field means the user picks permissions in the connect form, so
  // the docs show the checklist rather than a fixed scope list.
  const picker = c.fields.find((f) => f.type === "scopes" && f.options?.length);
  if (picker) {
    return (
      `## Choose the permissions\n\n` +
      `The connect form lists ${mdxProse(c.name)}'s permissions as checkboxes, and Awwtomation asks ` +
      `for exactly the ones you tick. A tool whose permission is left out stays listed but ` +
      `fails when called, so keep the defaults unless you mean to narrow access.\n\n` +
      `<ScopePicker slug="${c.slug}" />\n\n`
    );
  }
  if (!c.scopes?.length) return "";
  const notes = (r?.scopeNotes ?? []).filter((n) => c.scopes.includes(n.scope));
  return (
    `## Scopes Awwtomation asks for\n\n` +
    `${mdxProse(c.name)} shows these scopes on its consent screen when you approve the connection.\n\n` +
    `<Scopes slug="${c.slug}"${notes.length ? ` notes={${expr(notes)}}` : ""} />\n\n`
  );
}

function verifySection(r) {
  if (!r?.verify) return "";
  return `## Check the connection\n\n${mdxProse(r.verify)}\n\n`;
}

function troubleshooting(r) {
  if (!r?.troubleshooting?.length) return "";
  const items = r.troubleshooting
    .filter((t) => t && t.problem)
    .map((t) => ({ problem: t.problem, cause: t.cause ?? "", fix: t.fix ?? "" }));
  if (!items.length) return "";
  return `## Troubleshooting\n\nThe errors people hit most often while connecting, with the cause and the fix.\n\n<Troubleshooting items={${expr(items)}} />\n\n`;
}

function reference(c, r) {
  const links = [];
  if (c.docsUrl) links.push(`- [${mdxProse(c.name)} API documentation](${c.docsUrl})`);
  const entry = r?.console?.entryUrl;
  if (entry && placeholderToken(entry)) {
    links.push(
      `- ${mdxProse(c.name)} credentials screen: \`${entry}\` (${escapeMdx(placeholderHint(entry, c.name))})`
    );
  } else if (entry) {
    links.push(`- [${mdxProse(c.name)} credentials screen](${entry})`);
  }
  // Trailing slashes: the site runs with Next's `trailingSlash: true`, so the
  // slashless form only exists as a 308 to the canonical URL.
  links.push(`- [Pick an AI client to connect](/docs/get-started/choosing-a-client/)`);
  links.push(`- [Read-only and full access](/docs/concepts/access-modes/)`);
  return `## Related links\n\n${links.join("\n")}\n`;
}


/* ------------------------------------------------------ agent-ready markdown */

/**
 * A placeholder URL keeps its hint in the mirror too. lib/page-facts.ts only
 * takes a "Screen:" line as the HowTo step URL when the URL is all that follows,
 * so the hint also keeps a tenant stand-in out of the structured data.
 */
const withHint = (url, name) =>
  placeholderToken(url) ? `${url} (${placeholderHint(url, name)})` : url;

/**
 * A clean Markdown rendering of a connector's setup, written to
 * public/md/<slug>.md and offered on the page as "Copy for AI".
 *
 * This is NOT the MDX with tags stripped. The page's console mockups are JSX
 * specs that carry their meaning visually, and pasting them into a model is
 * noise. What an agent needs is the procedure, the exact fields Awwtomation asks
 * for, the scopes and the failure modes, in that order, as prose.
 */
function plainMarkdown(c, r) {
  const L = [];
  L.push(`# ${c.name} setup for Awwtomation`, "");
  L.push(r?.credentialSummary ?? c.intro ?? `Connect ${c.name} to Awwtomation.`, "");

  L.push(`- Auth: ${c.authKind === "oauth" ? "OAuth authorization" : "API credentials"}`);
  if (r?.timeEstimate) L.push(`- Setup time: ${r.timeEstimate}`);
  if (r?.apiBaseUrl) L.push(`- API base URL: ${r.apiBaseUrl}`);
  if (r?.console?.entryUrl) L.push(`- Credentials screen: ${withHint(r.console.entryUrl, c.name)}`);
  if (c.docsUrl) L.push(`- Provider docs: ${c.docsUrl}`);
  L.push("");

  const ap = approvalFor(c.slug);
  if (ap?.required) {
    L.push("## Approval required before this works", "");
    if (ap.summary) L.push(ap.summary, "");
    if (ap.waitTime) L.push(`- Typical wait: ${ap.waitTime}`);
    if (ap.cost) L.push(`- Cost: ${ap.cost}`);
    if (ap.blocks) L.push(`- Blocked until approved: ${ap.blocks}`);
    if (ap.canStartMeanwhile) L.push(`- Works meanwhile: ${ap.canStartMeanwhile}`);
    L.push("");
  }

  if (r?.prerequisites?.length) {
    L.push("## What you need", "");
    for (const p of r.prerequisites) L.push(`- ${p}`);
    L.push("");
  }

  if (r?.steps?.length) {
    L.push(`## Get your ${c.name} credentials`, "");
    r.steps.forEach((s, i) => {
      L.push(`### ${i + 1}. ${s.title}`, "");
      L.push(String(s.body ?? "").replace(/\*\*/g, ""), "");
      if (s.url) L.push(`Screen: ${withHint(s.url, c.name)}`, "");
    });
  }

  if (c.fields.length) {
    L.push("## Fields Awwtomation asks for", "");
    for (const f of c.fields) {
      L.push(`- ${f.label ?? f.key} (${f.key})${f.required ? " [required]" : ""}: ${f.help ?? f.placeholder ?? ""}`);
    }
    L.push("");
  }

  const cb = c.callbackPath ?? c.redirect?.path;
  if (cb && !c.hideCallbackUrl) L.push("## Callback URL to register", "", `https://app.awwtomation.com${cb}`, "");

  L.push("## Connect in Awwtomation", "");
  if (c.oneClickVia) {
    const v = oneClickVendor(c);
    L.push(
      `- One click: if the form says "One click, no setup", click "${v ? `Connect ${v}` : "Connect"}", sign in and approve. ` +
        `If it says "Coming soon: one-click", use the form. Your own app goes under "Advanced: use your own app".`
    );
  }
  L.push(`- Open Marketplace, pick ${c.name}, then follow "Connect ${c.name}".`);
  if (approvalFor(c.slug)?.required) L.push(`- The form opens with "Before you start"; click "Continue anyway" when ready.`);
  L.push(
    c.hasAccountPicker
      ? `- After sign-in, choose the ${c.accountNoun?.plural ?? "accounts"} to connect and a workspace for each; each becomes its own connection.`
      : `- Choose an existing workspace or create one.`
  );
  L.push(
    c.authKind === "oauth"
      ? `- Click "${submitLabel(c)}" and approve at ${c.name}. An Owner or Admin must connect OAuth connectors.`
      : `- The form checks the key live; "${submitLabel(c)}" unlocks when the check passes. Members get "Send for approval".`
  );
  L.push(`- Connections start read-only; an Owner or Admin turns on "Allow write actions" on the Configure page.`);
  if (c.oneClickVia) L.push(`- A one-click connection may need "Grant write access at ${c.name}" before writes work.`);
  L.push(`- "Set it up with my AI" gives a browser-agent prompt; "Link for a colleague" lets someone else fill in the form.`, "");

  if (c.scopes?.length) {
    L.push("## Scopes requested", "");
    for (const sc of c.scopes) L.push(`- ${sc}`);
    L.push("");
  }

  if (r?.verify) L.push("## Verify", "", r.verify, "");

  if (r?.troubleshooting?.length) {
    L.push("## Troubleshooting", "");
    for (const t of r.troubleshooting) {
      L.push(`### ${t.problem}`, "", `Cause: ${t.cause}`, "", `Fix: ${t.fix}`, "");
    }
  }

  L.push("---", "", `Source: https://www.docs.awwtomation.com/docs/integrations/${pageSlugOf(c.slug)}/`);
  return L.join("\n");
}

/* ------------------------------------------------------- meta description */

/** A results page shows about 155 characters, and under 120 wastes the slot. */
const DESCRIPTION_MIN = 120;
const DESCRIPTION_MAX = 155;

/** An approval gate from lib/approvals.json, as a phrase inside a sentence. */
const GATE_PHRASE = {
  "developer-token": "developer token approval",
  "app-review": "app review",
  "developer-account": "developer account approval",
  "scope-verification": "OAuth scope verification",
  "seller-approval": "seller approval",
  "partner-application": "the partner application",
  "paid-plan": "the plan it needs"
};

/**
 * The page's meta description, which also sits under its H1.
 *
 * The catalogue tagline says what the connector does, the thing a searcher
 * reads first, but taglines run from 100 to over 200 characters. A short one
 * gets a clause saying what this page adds, and the first phrasing that lands
 * the whole inside the window wins, so the same inputs always give the same
 * text. A long one is not cut off mid-list: it is replaced by a sentence built
 * from the connector's name, how it authenticates and any approval gate, which
 * is what the page itself covers.
 */
function metaDescription(c, r) {
  const fits = (s) => s.length >= DESCRIPTION_MIN && s.length <= DESCRIPTION_MAX;
  const guided = Boolean(r?.steps?.length);

  const raw = c.tagline?.trim();
  const tagline = raw && !/[.!?]$/.test(raw) ? `${raw}.` : raw;
  if (tagline && fits(tagline)) return tagline;

  if (tagline && tagline.length < DESCRIPTION_MIN) {
    const clauses = [
      guided && "Step-by-step setup for Claude, ChatGPT and other MCP clients.",
      "Setup guide for Claude, ChatGPT and other MCP clients.",
      guided && "Step-by-step MCP setup for Claude and ChatGPT.",
      "MCP setup guide for Claude and ChatGPT.",
      "MCP setup for Claude and ChatGPT."
    ].filter(Boolean);
    const extended = clauses.map((clause) => `${tagline} ${clause}`).find(fits);
    if (extended) return extended;
  }

  // A connector whose OAuth client Awwtomation registers itself (hideCallbackUrl) has
  // no app for the reader to set up, whatever optional fields its form carries.
  const oauthApp = c.authKind === "oauth" && c.fields.length > 0 && !c.hideCallbackUrl;
  const credential =
    c.authKind !== "oauth" ? "API credentials" : oauthApp ? "the OAuth app" : "OAuth authorization";
  const setup =
    c.authKind !== "oauth" ? "API credential setup" : oauthApp ? "OAuth app setup" : "OAuth authorization";
  const approval = approvalFor(c.slug);
  const gate = approval?.required ? GATE_PHRASE[approval.kind] : undefined;
  const errors = r?.troubleshooting?.length ? " and common errors" : "";
  const lead = `Connect ${c.name} to Claude, ChatGPT and other MCP clients with Awwtomation.`;
  const sentences = [
    gate && `${lead} Covers ${gate}, ${credential}${errors}.`,
    guided && `${lead} Step-by-step ${setup}${errors ? ", plus fixes for common errors" : ""}.`,
    `${lead} Covers ${credential}${errors}.`,
    `${lead} Covers the ${credential} it needs and where to find each value.`,
    `Connect ${c.name} to Claude and ChatGPT with Awwtomation. Covers ${credential}${errors}.`
  ].filter(Boolean);
  return sentences.find(fits) ?? sentences.at(-1);
}

/* ------------------------------------------------------------------- build */

function page(c, r, description) {
  const category = CATEGORY[c.slug] ?? "Other";
  const tagline = c.tagline ?? `Connect ${c.name} to your Awwtomation workspace.`;

  const fm = [
    "---",
    `title: ${yaml(c.name)}`,
    `description: ${yaml(description)}`,
    `slug: ${yaml(c.slug)}`,
    // Renders the connector's logo beside its name in the sidebar. A guide
    // whose owner forbids its logo there gets a neutral lucide mark.
    `authKind: ${yaml(c.authKind)}`,
    `category: ${yaml(category)}`,
    c.docsUrl ? `providerDocsUrl: ${yaml(c.docsUrl)}` : null,
    `tagline: ${yaml(tagline)}`,
    "---",
    ""
  ]
    .filter(Boolean)
    .join("\n");

  const lead = mdxProse(
    r?.credentialSummary ?? c.intro ?? `Connect ${c.name} to your Awwtomation workspace.`
  );

  return (
    fm +
    "\n" +
    lead +
    "\n\n" +
    factRow(c, r) +
    prerequisites(r) +
    steps(c, r) +
    connectSection(c) +
    scopesSection(c, r) +
    verifySection(r) +
    troubleshooting(r) +
    reference(c, r)
  );
}

/**
 * Researched console mockups once invented Awwtomation URLs (app.awwtomation.io,
 * /oauth/<x>/callback) that a reader would copy into a provider console. The
 * real callback is always https://app.awwtomation.com/api/providers/<x>/callback,
 * which <CallbackUrl> already shows, so refuse to render a page that says
 * otherwise.
 */
function assertBrandUrls(slug, value) {
  if (typeof value === "string") {
    const bad =
      /\S*(?:awwtomation\.(?:io|app|example)\b|awwtomation[^\s/"]*(?:\/[^\s"]*)?\/oauth\/[^\s"]*callback)\S*/i.exec(
        value
      )?.[0];
    if (bad) {
      throw new Error(
        `research/${slug}.json: invented Awwtomation URL "${bad}". Use the connector's ` +
          `callback from lib/connectors.json or a real awwtomation.com URL.`
      );
    }
  } else if (value && typeof value === "object") {
    for (const v of Object.values(value)) assertBrandUrls(slug, v);
  }
}

mkdirSync(OUT, { recursive: true });
const MD_OUT = path.join(ROOT, "public/md");
mkdirSync(MD_OUT, { recursive: true });

let withResearch = 0;
const written = [];
const descriptionLengths = [];
for (const c of connectors) {
  const rf = path.join(researchDir, `${c.slug}.json`);
  let r = null;
  if (existsSync(rf)) {
    try {
      r = JSON.parse(readFileSync(rf, "utf8"));
      withResearch++;
    } catch (e) {
      console.warn(`  ! ${c.slug}: research file is not valid JSON (${e.message}) — skipping it`);
    }
    assertBrandUrls(c.slug, r);
  }
  // A few characters either side of the window is a style miss; this far out
  // is truncated in results or too thin to earn the click, so stop the build.
  const description = metaDescription(c, r);
  if (description.length < 110 || description.length > 160) {
    throw new Error(
      `${c.slug}: meta description is ${description.length} characters, outside 110-160: ` +
        `"${description}". Add a phrasing to metaDescription() that fits.`
    );
  }
  descriptionLengths.push(description.length);
  writeFileSync(path.join(OUT, `${pageSlugOf(c.slug)}.mdx`), page(c, r, description));
  writeFileSync(path.join(MD_OUT, `${pageSlugOf(c.slug)}.md`), plainMarkdown(c, r));
  written.push(c.slug);
}

/*
 * Sidebar grouping.
 *
 * One flat folder of 126 alphabetical names forces linear scanning: a reader who
 * knows they want a CRM but not which one has to read all 126. Fumadocs renders
 * `---Label---` entries in a pages array as section separators, which gives the
 * list category headers WITHOUT moving any page, so every /docs/integrations/<slug>
 * URL stays exactly where it was.
 */
const CATEGORY_SIDEBAR_ORDER = [
  "Ecommerce & Marketplaces",
  "Email, SMS & Marketing",
  "CRM & Sales",
  "Ads & Social",
  "Analytics & SEO",
  "Support & Messaging",
  "Productivity & Docs",
  "Finance & Billing",
  "Scheduling",
  "Forms & Surveys",
  "Shipping & Fulfilment",
  "AI, Voice & Media",
  "Developer & Infrastructure",
  "People & HR",
  "Other"
];

const grouped = new Map();
for (const c of connectors) {
  const cat = CATEGORY[c.slug] ?? "Other";
  if (!grouped.has(cat)) grouped.set(cat, []);
  grouped.get(cat).push(c);
}

const sidebarPages = ["index", "all"];
for (const cat of CATEGORY_SIDEBAR_ORDER) {
  const items = grouped.get(cat);
  if (!items?.length) continue;
  // The count tells a reader whether a branch is worth scanning before they do.
  sidebarPages.push(`---${cat} (${items.length})---`);
  for (const c of items) sidebarPages.push(pageSlugOf(c.slug));
}

writeFileSync(
  path.join(OUT, "meta.json"),
  JSON.stringify(
    {
      title: "Integrations",
      description: `Step-by-step setup for all ${connectors.length} connectors`,
      icon: "Plug",
      pages: sidebarPages
    },
    null,
    2
  ) + "\n"
);

console.log(`generated ${written.length} integration pages`);
console.log(`  with research: ${withResearch}`);
console.log(`  descriptor-only fallback: ${written.length - withResearch}`);
console.log(
  `  meta descriptions: ${Math.min(...descriptionLengths)}-${Math.max(...descriptionLengths)} characters`
);
