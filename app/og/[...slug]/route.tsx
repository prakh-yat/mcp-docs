import { ImageResponse } from "next/og";
import { source } from "@/lib/source";
import { getConnector } from "@/lib/connectors";
import { OgCard, OG_SIZE, clamp } from "@/components/og-card";

/**
 * A social card per documentation page, at `/og/<doc slug>/`.
 *
 * Worth generating rather than reusing one static image: these URLs get pasted
 * into Slack and issue threads by people mid-setup, and a card naming the
 * provider is the difference between a link and a recognisable answer.
 *
 * It lives here rather than as an `opengraph-image` file beside the page
 * because the docs route is an optional catch-all, and Next will not attach a
 * metadata image to one. `generateMetadata` points at these URLs explicitly.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return source
    .getPages()
    // The docs root has no slug segments; it falls back to the site-wide card.
    .filter((page) => page.slugs.length > 0)
    .map((page) => ({ slug: page.slugs }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) return new Response("Not found", { status: 404 });

  const connector = page.data.slug ? getConnector(page.data.slug) : undefined;

  return new ImageResponse(
    (
      <OgCard
        eyebrow={connector ? "Integration" : sectionLabel(page.url)}
        title={connector ? `Connect ${connector.name}` : page.data.title}
        // A connector's card keeps its catalogue tagline. The page description
        // adds a clause sized for a results page that would only be cut short
        // here.
        subtitle={clamp(connector?.tagline ?? page.data.description, 150)}
      />
    ),
    OG_SIZE
  );
}

function sectionLabel(url: string): string {
  if (url.startsWith("/docs/get-started")) return "Get started";
  if (url.startsWith("/docs/concepts")) return "Concepts";
  if (url.startsWith("/docs/clients")) return "AI clients";
  if (url.startsWith("/docs/integrations")) return "Integrations";
  return "Documentation";
}
