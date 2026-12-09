import { MARKETING_URL } from "@/lib/seo";

/**
 * Where each integration's overview lives on awwtomation.com.
 *
 * The marketing site has a page per connector at /mcp-servers/<slug>/, written
 * for someone searching "<Name> MCP server". This site has the setup guide.
 * Linking one to the other tells a crawler the two pages are one topic split
 * across two hosts, and hands a reader who landed mid-tutorial the page that
 * says what the connector can do.
 *
 * The marketing site spells some slugs from the app's catalog id rather than
 * the provider's brand, and these are the ones that differ. Every other slug is
 * the same on both sites. The website's lib/docs-links.ts holds the inverse map,
 * marketing slug to docs slug, so a rename on either side has to land in both.
 */
const MARKETING_SLUG: Readonly<Record<string, string>> = {
  amazon: "selling-partner-api",
  "amazon-ads": "sponsored-ads-api",
  "bamboo-hr": "bamboohr",
  calcom: "cal-com",
  "call-rail": "callrail",
  campaignmonitor: "campaign-monitor",
  cin7: "cin7-omni",
  customerio: "customer-io",
  "data-for-seo": "dataforseo",
  "eleven-labs": "elevenlabs",
  "go-high-level": "gohighlevel",
  "google-analytics": "google-analytics-4",
  hunterio: "hunter",
  judgeme: "judge-me",
  later: "later-influence",
  "mailer-lite": "mailerlite",
  monday: "monday-com",
  otterly: "otterlyai",
  "ship-station": "shipstation",
  "survey-monkey": "surveymonkey",
  tawk: "tawk-to",
  walmart: "walmart-marketplace",
  "walmart-ads": "walmart-connect-ads"
};

/**
 * Connectors documented here with no page on awwtomation.com, per its
 * /sitemaps/mcp-servers.xml. A link would send readers and crawlers to a 404.
 */
const WITHOUT_MARKETING_PAGE = new Set<string>(["bol"]);

/**
 * A connector's overview on awwtomation.com, spelled as that site's canonical (www
 * host, trailing slash) so the link lands on the page rather than a redirect.
 * Null when the connector has no page there.
 */
export function marketingServerUrl(slug: string): string | null {
  if (WITHOUT_MARKETING_PAGE.has(slug)) return null;
  return `${MARKETING_URL}mcp-servers/${MARKETING_SLUG[slug] ?? slug}/`;
}
