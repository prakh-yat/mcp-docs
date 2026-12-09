import fs from "node:fs";
import path from "node:path";
import { source } from "@/lib/source";
import { connectors } from "@/lib/connectors";
import { integrationPath, pageSlugOf } from "@/lib/trademarks";
import { absoluteUrl, SITE_URL } from "@/lib/urls";
import { BRAND, ELEVATOR } from "@/lib/seo";

/**
 * llms-full.txt — the whole documentation set as one Markdown file, so a model
 * can ingest the site in a single fetch instead of crawling 143 URLs.
 *
 * Two different sources, because the two kinds of page are written differently:
 *
 * - Integration pages already have a clean prose mirror in `public/md`, which
 *   is the MDX with the console mockups replaced by the URL they depict. That
 *   is strictly better input for a model than the source, so it is used
 *   verbatim.
 * - Platform pages are mostly prose already; their MDX is stripped of the few
 *   JSX components it uses, which are layout rather than content.
 *
 * Read from disk at build time; the route is static.
 */
export const dynamic = "force-static";

const CONTENT_DIR = path.join(process.cwd(), "content", "docs");
const MD_DIR = path.join(process.cwd(), "public", "md");

export function GET() {
  const pages = source.getPages();
  const platform = pages
    .filter((p) => !p.url.startsWith("/docs/integrations/"))
    .sort((a, b) => order(a.url) - order(b.url) || a.url.localeCompare(b.url));

  const chunks: string[] = [
    `# ${BRAND} Documentation, full text\n`,
    `> ${ELEVATOR}\n`,
    `Source: ${SITE_URL}/ · Generated from the published documentation. ` +
      `Every heading below is a page; the URL under it is its canonical address.\n`,
    `---\n`
  ];

  for (const page of platform) {
    const body = platformBody(page.absolutePath ?? path.join(CONTENT_DIR, page.path));
    if (!body) continue;
    chunks.push(pageBlock(page.data.title, page.url, page.data.description, demote(body)));
  }

  chunks.push(`\n# Integrations\n`);
  for (const c of connectors) {
    const body = mirror(c.slug);
    if (!body) continue;
    chunks.push(
      pageBlock(
        c.name,
        integrationPath(c.slug),
        c.tagline ?? undefined,
        // The mirror opens with its own `# <name> setup` heading and closes
        // with a Source footer; both are restated by the wrapper.
        demote(
          body
            .replace(/^#\s.*\n/, "")
            .split(/\n---\n/)[0]
            .trim()
        )
      )
    );
  }

  return new Response(chunks.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400"
    }
  });
}

function pageBlock(
  title: string,
  url: string,
  description: string | undefined,
  body: string
): string {
  return (
    `\n## ${title}\n\n` +
    `URL: ${absoluteUrl(url)}\n` +
    (description ? `Summary: ${description}\n` : "") +
    `\n${body.trim()}\n\n---\n`
  );
}

function mirror(slug: string): string | null {
  try {
    return fs.readFileSync(path.join(MD_DIR, `${pageSlugOf(slug)}.md`), "utf8");
  } catch {
    return null;
  }
}

function platformBody(file: string): string | null {
  let raw: string;
  try {
    raw = fs.readFileSync(file, "utf8");
  } catch {
    return null;
  }
  return stripMdx(raw);
}

/**
 * Reduce MDX to the prose a model should read.
 *
 * The components on these pages are containers (`<Steps>`, `<Step>`, `<Tabs>`)
 * or data-driven furniture (`<FeatureGrid items={...}>`, `<LogoWall>`) whose
 * props are already restated in the surrounding text or in llms.txt. Dropping
 * the tags while keeping their children preserves every sentence and removes
 * markup a model would otherwise have to interpret.
 */
function stripMdx(raw: string): string {
  const stripped = raw
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    // Self-closing components, including multi-line prop objects.
    .replace(/<[A-Z][\w.]*(?:\s(?:[^<>]|<[^>]*>)*?)?\/>/g, "")
    // Opening and closing tags of container components.
    .replace(/<\/?[A-Z][\w.]*(?:\s(?:[^<>]|<[^>]*>)*?)?>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return dropEmptySections(stripped);
}

/**
 * Remove headings left with nothing under them.
 *
 * The docs home is almost entirely components — a feature grid, a logo wall —
 * whose content is data rather than prose. Once those are stripped, sections
 * like "Start here" are a heading and a blank line, which reads to a model as a
 * page that promised something and delivered nothing. The links they stood for
 * are all in llms.txt.
 */
function dropEmptySections(md: string): string {
  const lines = md.split("\n");
  const kept: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^#{1,6}\s/.test(lines[i])) {
      let j = i + 1;
      while (j < lines.length && !lines[j].trim()) j++;
      if (j >= lines.length || /^#{1,6}\s/.test(lines[j])) continue;
    }
    kept.push(lines[i]);
  }
  return kept.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

/**
 * Push a page's own headings one level down so they nest under the `## Title`
 * this file wraps each page in, rather than competing with it.
 */
function demote(md: string): string {
  return md.replace(/^(#{1,5})\s/gm, "#$1 ");
}

/** Reading order: the same order the sidebar presents. */
function order(url: string): number {
  if (url === "/docs") return 0;
  if (url.startsWith("/docs/get-started")) return 1;
  if (url.startsWith("/docs/concepts")) return 2;
  if (url.startsWith("/docs/clients")) return 3;
  return 4;
}
