import { source } from "@/lib/source";
import {
  DocsPage,
  DocsBody,
  DocsDescription,
  DocsTitle
} from "fumadocs-ui/page";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { slug as headingId } from "github-slugger";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { getMDXComponents } from "@/components/mdx-components";
import { IntegrationHeader } from "@/components/integration-header";
import { CopyForAI } from "@/components/copy-for-ai";
import { InlineApproval, InlineTrademark, RailFooter, RailHeader } from "@/components/page-rail";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl } from "@/lib/urls";
import { getConnector, connectors } from "@/lib/connectors";
import { integrationPath, markdownPath, trademarkNotice } from "@/lib/trademarks";
import { getPageFacts } from "@/lib/page-facts";
import {
  BRAND,
  CONNECTOR_COUNT,
  CONNECTOR_COUNT_LABEL,
  DEFAULT_OG,
  ID,
  SITE_NAME,
  breadcrumbNode,
  graph,
  type JsonLdNode
} from "@/lib/seo";

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const fm = page.data;
  // Trademark attribution, for the owners that ask for one (lib/trademarks.ts).
  const notice = fm.slug ? trademarkNotice(fm.slug) : null;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      // Page-wide notices live in the right-hand rail beside "On this page",
      // where there is room for them, instead of interrupting the steps.
      tableOfContent={{
        header: <RailHeader slug={fm.slug} />,
        footer: <RailFooter slug={fm.slug} notice={notice} />
      }}
    >
      <JsonLd json={pageGraph(page.url, fm.title, fm.description, fm.slug)} />
      {/* Integration pages replace the plain h1 with a header carrying the
          provider logo, how it authenticates, and a link to its own docs.
          Everything else in the site uses the standard title treatment. */}
      {/* Integration pages ship a clean Markdown rendering of the whole
          procedure. This audience is wiring an MCP gateway with a coding agent
          open, and the console mockups are useless to a model, so hand them the
          steps, fields and scopes as prose in one click. */}
      {fm.slug ? (
        <div className="not-prose mb-2 flex justify-end">
          <CopyForAI slug={fm.slug} />
        </div>
      ) : null}
      {fm.slug ? (
        <IntegrationHeader
          slug={fm.slug}
          title={fm.title}
          description={fm.description}
          authKind={fm.authKind}
          category={fm.category}
          providerDocsUrl={fm.providerDocsUrl}
        />
      ) : fm.hero ? null : (
        <>
          <DocsTitle>{fm.title}</DocsTitle>
          <DocsDescription>{fm.description}</DocsDescription>
        </>
      )}
      {/* Under 1280px the rail is hidden, so its notices render in the flow. */}
      <InlineApproval slug={fm.slug} />
      <DocsBody>
        <MDX components={getMDXComponents()} />
        <InlineTrademark notice={notice} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

/** What the root layout's title template appends to every page title. */
const TITLE_SUFFIX = " · Awwtomation Docs";
const TITLE_BUDGET = 60;

/**
 * An integration page's title: "Connect {X} MCP Server to Claude and ChatGPT",
 * with no " · Awwtomation Docs" suffix (the integration pages carry their own title
 * absolutely; see generateMetadata). A results page shows about 60 characters,
 * and for a long provider name ("Google Search Console", "Google Merchant
 * Center", "Google Business Profile") the full form does not fit, so it drops
 * "MCP Server" rather than the provider name or the clients.
 */
function integrationTitle(name: string): string {
  const full = `Connect ${name} MCP Server to Claude and ChatGPT`;
  const short = `Connect ${name} to Claude and ChatGPT`;
  const title = full.length <= TITLE_BUDGET ? full : short;
  if (title.length > TITLE_BUDGET) {
    throw new Error(`Docs title for ${name} is ${title.length} characters; shorten the template or the name.`);
  }
  return title;
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  // One canonical spelling per page: the www host, with the trailing slash the
  // site actually serves. Without this Next emits no canonical at all, leaving
  // the slashless and bare-host variants to compete in the index.
  const url = absoluteUrl(page.url);
  const { title, description } = page.data;

  /**
   * Integration pages carry the query people actually type. "Stripe" alone is
   * unwinnable and tells a search engine nothing; the qualified form states the
   * task, the product and the protocol in the twelve words a SERP will show.
   */
  const c = page.data.slug ? getConnector(page.data.slug) : undefined;
  // A hand-written `seoTitle` wins, for the pages whose sidebar label is too
  // short to stand on its own in a results page.
  const seoTitle =
    page.data.seoTitle?.replaceAll("{count}", CONNECTOR_COUNT_LABEL) ??
    (c ? integrationTitle(c.name) : title);

  // Per-page social card. Generated at /og/<slug>/ rather than by the
  // `opengraph-image` file convention, which Next refuses to attach to an
  // optional catch-all route.
  const image = page.slugs.length
    ? {
        url: absoluteUrl(`/og/${page.slugs.join("/")}`),
        width: 1200,
        height: 630,
        alt: seoTitle
      }
    : DEFAULT_OG;

  return {
    // The template's suffix is dropped where it would repeat the brand ("Awwtomation
    // quickstart: ...") or push a title past the budget.
    // Integration pages state their own full title; everything else takes the
    // layout's " · Awwtomation Docs" suffix when it fits and the title does not already
    // name the brand.
    title:
      !c && !seoTitle.includes(BRAND) && seoTitle.length + TITLE_SUFFIX.length <= TITLE_BUDGET
        ? seoTitle
        : { absolute: seoTitle },
    description,
    alternates: {
      canonical: url,
      // The prose mirror of this page, for agents that would rather read
      // Markdown than parse the console mockups out of the HTML.
      ...(page.data.slug
        ? { types: { "text/markdown": absoluteUrl(markdownPath(page.data.slug)) } }
        : {})
    },
    ...(c
      ? {
          keywords: [
            `${c.name} MCP`,
            `${c.name} MCP server`,
            `connect ${c.name} to Claude`,
            `${c.name} ChatGPT integration`,
            `${c.name} API key`,
            `${c.name} Model Context Protocol`
          ]
        }
      : {}),
    openGraph: {
      url,
      title: seoTitle,
      description,
      siteName: SITE_NAME,
      type: "article",
      locale: "en_US",
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
      images: [image.url]
    }
  };
}

/**
 * Per-page structured data.
 *
 * Three claims worth making machine-readable, in descending order of value to
 * an answer engine: where this page sits (BreadcrumbList), what procedure it
 * documents (HowTo), and what goes wrong (FAQPage). The last two are parsed out
 * of the page's own Markdown mirror, so they cannot describe steps the page
 * does not contain.
 */
function pageGraph(
  pageUrl: string,
  title: string,
  description: string | undefined,
  connectorSlug: string | undefined
): string {
  const url = absoluteUrl(pageUrl);
  const nodes: JsonLdNode[] = [];

  const trail = breadcrumbTrail(pageUrl, title);

  if (trail.length > 1) nodes.push(breadcrumbNode(trail, `${url}#breadcrumb`));

  const c = connectorSlug ? getConnector(connectorSlug) : undefined;
  const facts = connectorSlug ? getPageFacts(connectorSlug) : null;

  if (c && facts?.steps.length) {
    nodes.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: `How to connect ${c.name} to an AI client with ${BRAND}`,
      description:
        description ??
        `Obtain ${c.name} credentials and connect them to ${BRAND}'s MCP gateway.`,
      inLanguage: "en",
      ...(facts.facts["Setup time"]
        ? { totalTime: isoDuration(facts.facts["Setup time"]) }
        : {}),
      supply: [
        { "@type": "HowToSupply", name: `A ${c.name} account with admin access` },
        { "@type": "HowToSupply", name: `A ${BRAND} workspace` }
      ],
      tool: [
        { "@type": "HowToTool", name: `${c.name} dashboard` },
        { "@type": "HowToTool", name: `${BRAND} (app.awwtomation.com)` }
      ],
      step: facts.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
        // Fumadocs ids headings with github-slugger, so the anchor has to come
        // from the same function. A hand-rolled slug sent "V2/V3" to #v2-v3
        // while the heading's id is v2v3.
        url: s.url ?? `${url}#${headingId(s.name)}`
      })),
      isPartOf: { "@id": ID.website },
      about: { "@type": "SoftwareApplication", name: c.name, url: c.docsUrl ?? undefined }
    });
  }

  if (facts?.faqs.length) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: "en",
      mainEntity: facts.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer }
      }))
    });
  }

  // The directory page is a list of things, and saying so lets a crawler
  // understand the 126 links as one collection rather than hundreds of loose hrefs.
  if (pageUrl === "/docs/integrations") {
    nodes.push({
      "@type": "CollectionPage",
      "@id": url,
      url,
      name: title,
      description,
      isPartOf: { "@id": ID.website },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: CONNECTOR_COUNT,
        itemListElement: connectors.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          url: absoluteUrl(integrationPath(item.slug))
        }))
      }
    });
  } else {
    nodes.push({
      "@type": "TechArticle",
      "@id": url,
      url,
      name: title,
      headline: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": ID.website },
      publisher: { "@id": ID.organization },
      about: { "@id": ID.software },
      // Every page of this site is written for someone wiring up a gateway.
      audience: { "@type": "Audience", audienceType: "Developers and technical operators" },
      proficiencyLevel: "Beginner",
      ...(trail.length > 1
        ? { breadcrumb: { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb` } }
        : {})
    });
  }

  return graph(nodes);
}

/** "5 min" -> "PT5M". Falls back to leaving the duration off. */
function isoDuration(value: string): string | undefined {
  const m = /(\d+)\s*(min|minute|hour|hr)/i.exec(value);
  if (!m) return undefined;
  return /h/i.test(m[2]) ? `PT${m[1]}H` : `PT${m[1]}M`;
}

/** Every docs URL is known at build time; anything else is a genuine 404. */
export const dynamicParams = false;
