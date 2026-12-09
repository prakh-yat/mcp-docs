/**
 * The site is served with `trailingSlash: true`, so `/docs/integrations/stripe/`
 * is the canonical spelling and the slashless form only exists as a 308 to it.
 *
 * Next rewrites the hrefs it renders through `next/link` on its own. Anything
 * that bypasses the router — the sitemap, llms.txt, the Markdown mirrors under
 * `public/md` — has to spell the canonical URL out, which is what this is for.
 */
export const SITE_URL = "https://www.docs.awwtomation.com";

/**
 * `/docs/foo` -> `/docs/foo/`, and already-slashed paths are left alone.
 *
 * Paths whose last segment carries a file extension are returned untouched.
 * `trailingSlash` does not apply to them — Next serves `/llms.txt` and 308s
 * `/llms.txt/` — so appending a slash would point every reference to these
 * files at a redirect. No documentation slug contains a dot, so testing for one
 * is a safe way to tell the two apart.
 */
export function withTrailingSlash(path: string): string {
  if (path.endsWith("/")) return path;
  const lastSegment = path.slice(path.lastIndexOf("/") + 1);
  if (lastSegment.includes(".")) return path;
  return `${path}/`;
}

/** Absolute, canonical URL for an internal path. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${withTrailingSlash(path)}`;
}
