import { renderIndex, xml } from "@/lib/sitemap";

/**
 * The sitemap index. Every crawler entry point — robots.txt, Search Console,
 * Bing Webmaster — points here, and it fans out to one child per section.
 */
export const dynamic = "force-static";

export function GET() {
  return xml(renderIndex());
}
