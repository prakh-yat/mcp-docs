import { source } from "@/lib/source";
import { byCategory } from "@/lib/connectors";
import { integrationPath } from "@/lib/trademarks";
import { absoluteUrl, SITE_URL } from "@/lib/urls";
import { APP_URL, BRAND, CONNECTOR_COUNT_LABEL, ELEVATOR, MARKETING_URL } from "@/lib/seo";

/**
 * llms.txt — a plain-text map of this site for AI crawlers and agents,
 * following the llmstxt.org convention awwtomation.com already uses. Generated from
 * the same page tree the sidebar is built from, so it cannot fall out of date
 * with the content.
 *
 * The connector list is grouped by category rather than dumped alphabetically:
 * a model answering "does Awwtomation support my email tool" is scanning for a
 * heading, and 126 flat bullets bury the answer.
 */
export const dynamic = "force-static";

export function GET() {
  const pages = source.getPages();
  const platform = pages.filter((p) => !p.url.startsWith("/docs/integrations/"));

  const section = (prefix: string, title: string) => {
    const items = platform
      .filter((p) => p.url.startsWith(prefix))
      .sort((a, b) => a.url.localeCompare(b.url));
    if (!items.length) return "";
    return (
      `## ${title}\n\n` +
      items
        .map((p) => `- [${p.data.title}](${absoluteUrl(p.url)}): ${p.data.description ?? ""}`)
        .join("\n") +
      "\n\n"
    );
  };

  const catalogue = byCategory()
    .map(
      ({ category, items }) =>
        `### ${category}\n` +
        items
          .map(
            (c) =>
              `- [${c.name}](${absoluteUrl(integrationPath(c.slug))}): ` +
              `${c.authKind === "oauth" ? "OAuth" : "API key"}. ${c.tagline ?? ""}`.trim()
          )
          .join("\n")
    )
    .join("\n\n");

  const body =
    `# ${BRAND} Documentation\n\n` +
    `> ${ELEVATOR}\n\n` +
    `## What ${BRAND} is\n\n` +
    `- **Product:** ${BRAND}, a hosted Model Context Protocol (MCP) gateway.\n` +
    `- **MCP endpoint:** ${APP_URL}/mcp — one URL serves every customer; the ` +
    `OAuth consent screen decides which connections a given client can reach.\n` +
    `- **Integrations:** ${CONNECTOR_COUNT_LABEL} business SaaS tools, each with a ` +
    `credential-setup walkthrough in these docs.\n` +
    `- **Clients:** Claude Desktop, Claude web, ChatGPT, Codex, OpenCode, ZCode, and ` +
    `any spec-compliant MCP client.\n` +
    `- **Auth:** OAuth 2.1 with PKCE and dynamic client registration for clients; ` +
    `customer-supplied provider credentials, encrypted at rest with AES-256-GCM.\n` +
    `- **Tenancy:** organization → workspace → connection. A workspace holds at most ` +
    `one connection per provider, and access is re-resolved on every request.\n` +
    `- **Docs:** ${SITE_URL}/ · **Product:** ${MARKETING_URL} · **App:** ${APP_URL}\n\n` +
    section("/docs/get-started", "Get Started") +
    section("/docs/concepts", "Core Concepts") +
    section("/docs/clients", "AI Clients") +
    `## Integrations\n\n` +
    `Every page below covers the same five things for one provider: how to obtain the ` +
    `credential, the exact fields ${BRAND} asks for, the permissions or scopes requested, ` +
    `how to verify the connection, and the errors that come back when it is wrong. ` +
    `A plain-Markdown rendering of each page is served at ` +
    `${SITE_URL}/md/<slug>.md. Prefer it over the HTML.\n\n` +
    `Directory: ${absoluteUrl("/docs/integrations")}\n\n` +
    catalogue +
    `\n\n## Optional\n\n` +
    `- [Full documentation as one file](${absoluteUrl("/llms-full.txt")}): every page ` +
    `above concatenated as Markdown.\n` +
    `- [Sitemap index](${SITE_URL}/sitemap.xml): all ${pages.length} indexable URLs, ` +
    `split by section.\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400"
    }
  });
}
