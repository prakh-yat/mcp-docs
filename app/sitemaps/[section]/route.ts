import { SECTIONS, renderUrlset, xml } from "@/lib/sitemap";

/**
 * One child sitemap per documentation section, linked from /sitemap.xml.
 *
 * The `.xml` suffix is part of the dynamic segment rather than a folder name,
 * which is the only spelling the app router accepts for an extension on a
 * dynamic route. Statically generated: nothing in a sitemap depends on the
 * request, and serving them from the CDN keeps crawl budget cheap.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ section: `${s.id}.xml` }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ section: string }> }
) {
  const { section } = await params;
  const match = SECTIONS.find((s) => `${s.id}.xml` === section);
  if (!match) return new Response("Not found", { status: 404 });
  return xml(renderUrlset(match.entries()));
}
