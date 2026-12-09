import { connectors } from "@/lib/connectors";
import { SITE_URL, absoluteUrl } from "@/lib/urls";

/**
 * One place for the facts every search engine, social card and answer engine
 * asks for. Anything that names the product, the company or the endpoint should
 * read from here, so a rename is one edit rather than a grep across metadata,
 * JSON-LD and llms.txt.
 */

export const SITE_NAME = "Awwtomation Docs";
export const BRAND = "Awwtomation";

/**
 * Marketing site and application. Used for organisation identity and links.
 *
 * The marketing URL is spelled as that site's canonical, www host and trailing
 * slash: the bare awwtomation.com only redirects there, and this value is the `url`
 * of the Organization and SoftwareApplication nodes.
 */
export const MARKETING_URL = "https://awwtomation.com/";
export const APP_URL = "https://app.awwtomation.com";
export const MCP_ENDPOINT = `${APP_URL}/mcp`;

/** The exact number of connectors, for data only (the JSON-LD item count). Never printed. */
export const CONNECTOR_COUNT = connectors.length;

/**
 * How the count reads in titles, descriptions, social cards and llms.txt. A
 * floor, not a figure: an exact number is out of date the day a connector
 * ships, and it appeared in search results as "connect 182 business tools".
 */
export const CONNECTOR_COUNT_LABEL = "320+";

export const SITE_DESCRIPTION =
  `Setup guides for connecting Shopify, Stripe, HubSpot, Klaviyo and ${CONNECTOR_COUNT_LABEL} more ` +
  `business tools to Claude, ChatGPT and Codex through one hosted MCP URL.`;

/**
 * A short definition of the product, repeated verbatim wherever an answer
 * engine is likely to lift a sentence: llms.txt, the JSON-LD description, the
 * meta description. Consistency across surfaces is what makes a model confident
 * enough to state it as fact.
 */
export const ELEVATOR =
  `${BRAND} is a hosted Model Context Protocol (MCP) gateway. It turns ${CONNECTOR_COUNT_LABEL} ` +
  `business tools into MCP tools behind a single OAuth-protected endpoint ` +
  `(${MCP_ENDPOINT}), so Claude, ChatGPT, Codex, Grok Build and any other MCP client can ` +
  `read from and act in the apps a business already uses. Each workspace brings its own ` +
  `credentials, which are encrypted with AES-256-GCM and scoped to that workspace.`;

/**
 * Site-wide social card, rendered by `app/opengraph-image.tsx`.
 *
 * Pages that build their own `openGraph` object replace the parent's entirely,
 * images included, so a page without a card of its own has to name this one
 * rather than rely on the file convention cascading into it.
 */
export const DEFAULT_OG = {
  url: absoluteUrl("/opengraph-image"),
  width: 1200,
  height: 630,
  alt: `${BRAND} Docs: one MCP endpoint for ${CONNECTOR_COUNT_LABEL} business tools`
};

export type JsonLdNode = Record<string, unknown>;

/** Stable @id values so nodes in different graphs refer to the same entity. */
export const ID = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  software: `${SITE_URL}/#software`
};

export function organizationNode(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": ID.organization,
    name: BRAND,
    url: MARKETING_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/01-icon-primary.png"),
      caption: `${BRAND} logo`
    },
    description: ELEVATOR
  };
}

export function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": ID.website,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": ID.organization }
    // No SearchAction: the site's search is a client-side ⌘K dialog with no
    // linkable results URL, and Google retired the sitelinks searchbox in 2024.
    // Declaring an entry point that does not exist is a claim we cannot honour.
  };
}

/**
 * The product itself, as distinct from the docs site. Answer engines asked
 * "what is Awwtomation" resolve this node, so it carries the pricing-free factual
 * claims: what it is, what it runs on, what it connects to.
 */
export function softwareNode(): JsonLdNode {
  return {
    "@type": "SoftwareApplication",
    "@id": ID.software,
    name: BRAND,
    url: MARKETING_URL,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Model Context Protocol server",
    operatingSystem: "Web-based (any MCP-compatible client)",
    description: ELEVATOR,
    featureList: [
      `${CONNECTOR_COUNT_LABEL} SaaS integrations exposed as MCP tools`,
      "One hosted MCP endpoint that serves every customer",
      "OAuth 2.1 with PKCE and dynamic client registration",
      "Bring-your-own credentials, encrypted with AES-256-GCM",
      "Per-workspace scoping and per-client consent"
    ],
    softwareHelp: { "@type": "WebSite", "@id": ID.website },
    publisher: { "@id": ID.organization }
  };
}

export function breadcrumbNode(
  trail: { name: string; url: string }[],
  id?: string
): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.url)
    }))
  };
}

/** Wraps nodes into a single @graph document, the form crawlers parse best. */
export function graph(nodes: JsonLdNode[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean)
  });
}
