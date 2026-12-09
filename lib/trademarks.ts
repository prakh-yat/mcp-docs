import trademarks from "@/lib/trademarks.json";

/**
 * Connectors whose brand owner restricts how its name and logo may appear.
 *
 * Amazon's Selling Partner Appstore review (October 2026) rejects an app whose
 * URL contains "amazon", and allows the Amazon logo only in a row of other
 * brands' logos, never on its own. So that guide is served at a neutral page
 * slug (the old URL 301s, see next.config.mjs), it is titled without the
 * brand (lib/connectors.ts applies `name` and `tagline`), its header shows a
 * neutral mark, and it ends with a trademark notice. The connector slug itself stays
 * `amazon` everywhere else: it is the app's catalog id, and the components
 * that look a connector up by it must keep finding it.
 *
 * The data lives in trademarks.json because scripts/generate-integrations.mjs
 * reads it too, without a TypeScript loader.
 */
type Trademark = { pageSlug?: string; name?: string; tagline?: string; notice: string };

const TRADEMARKS: Readonly<Record<string, Trademark>> = trademarks;

/** The URL segment of a connector's guide under /docs/integrations/. */
export function pageSlugOf(slug: string): string {
  return TRADEMARKS[slug]?.pageSlug ?? slug;
}

/** `/docs/integrations/<page slug>`, for every link to a connector's guide. */
export function integrationPath(slug: string): string {
  return `/docs/integrations/${pageSlugOf(slug)}`;
}

/** The guide's Markdown mirror, `/md/<page slug>.md`. */
export function markdownPath(slug: string): string {
  return `/md/${pageSlugOf(slug)}.md`;
}

/** True when the owner forbids the logo standing alone, as in the page header. */
export function hidesSoloLogo(slug: string): boolean {
  return slug in TRADEMARKS;
}

export function trademarkNotice(slug: string): string | null {
  return TRADEMARKS[slug]?.notice ?? null;
}
