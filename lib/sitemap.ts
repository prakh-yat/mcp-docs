import { execFileSync } from "node:child_process";
import path from "node:path";
import { source } from "@/lib/source";
import { absoluteUrl, SITE_URL } from "@/lib/urls";

/**
 * Sitemaps, split by section rather than emitted as one flat file.
 *
 * A sitemap index with one child per section is what the protocol is designed
 * for once a site has real structure: Search Console reports coverage and
 * errors per child, so "the integrations are not being indexed" is visible as a
 * number rather than something you have to infer from a 143-row list. It also
 * keeps the integration catalogue — the reason this site exists — in a file of
 * its own that can be resubmitted on its own when connectors change.
 */

export type SitemapEntry = {
  loc: string;
  lastmod?: string;
  changefreq?: "daily" | "weekly" | "monthly";
  priority?: number;
};

export type SitemapSection = {
  /** Filename under /sitemaps, without extension. */
  id: string;
  title: string;
  entries: () => SitemapEntry[];
};

/**
 * Build time, not request time: the fallback for a page git cannot date. A
 * `new Date()` evaluated per request would claim every page changed on every
 * crawl, which trains crawlers to ignore the field.
 */
const BUILD_DATE = new Date().toISOString().slice(0, 10);

type Page = ReturnType<typeof source.getPages>[number];

/**
 * The day a page's source last changed, as YYYY-MM-DD.
 *
 * One build date on every URL told crawlers all of them changed on each deploy,
 * which is how lastmod gets ignored. The last commit to the page's MDX is the
 * honest date; an integration page is also rebuilt from its research file, so
 * whichever of the two changed last wins. A build without `.git`, or a file git
 * has no commit for, falls back to the build date.
 */
function lastModified(page: Page | undefined): string {
  if (!page) return BUILD_DATE;
  const files = [page.absolutePath ?? path.join(process.cwd(), "content", "docs", page.path)];
  if (page.data.slug) files.push(path.join(process.cwd(), "research", `${page.data.slug}.json`));
  const dates = files.map(lastCommitDate).filter((d): d is string => d !== null);
  return dates.sort().at(-1) ?? BUILD_DATE;
}

/** One `git log` per file per build, however many sitemaps ask for it. */
const commitDates = new Map<string, string | null>();

function lastCommitDate(file: string): string | null {
  if (!commitDates.has(file)) {
    let date: string | null = null;
    try {
      const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
        timeout: 10_000
      }).trim();
      date = /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
    } catch {
      // No git binary, no repository, or git refused: date it by the build.
    }
    commitDates.set(file, date);
  }
  return commitDates.get(file) ?? null;
}

function pagesUnder(prefix: string) {
  return source
    .getPages()
    .filter((p) => p.url === prefix || p.url.startsWith(`${prefix}/`))
    .sort((a, b) => a.url.localeCompare(b.url));
}

export const SECTIONS: SitemapSection[] = [
  {
    id: "core",
    title: "Entry points",
    entries: () => [
      // The bare host 308s to /docs/, and a sitemap must only advertise URLs
      // that answer 200, so it is deliberately absent.
      {
        loc: absoluteUrl("/docs"),
        changefreq: "weekly",
        priority: 1.0,
        lastmod: lastModified(source.getPage([]))
      },
      {
        loc: absoluteUrl("/docs/integrations"),
        changefreq: "weekly",
        priority: 0.9,
        lastmod: lastModified(source.getPage(["integrations"]))
      }
    ]
  },
  {
    id: "get-started",
    title: "Get Started",
    entries: () => section("/docs/get-started", 0.9)
  },
  {
    id: "concepts",
    title: "Core Concepts",
    entries: () => section("/docs/concepts", 0.7)
  },
  {
    id: "clients",
    title: "AI Clients",
    entries: () => section("/docs/clients", 0.8)
  },
  {
    id: "integrations",
    title: "Integrations",
    entries: () =>
      pagesUnder("/docs/integrations")
        // The directory itself is already listed in the core sitemap; a URL
        // must appear in exactly one child to keep the counts meaningful.
        .filter((p) => p.url !== "/docs/integrations")
        .map((p) => ({
          loc: absoluteUrl(p.url),
          lastmod: lastModified(p),
          changefreq: "weekly" as const,
          // "all" is a flat index of the same pages; keep it below the
          // walkthroughs it links to.
          priority: p.url.endsWith("/all") ? 0.5 : 0.8
        }))
  }
];

function section(prefix: string, priority: number): SitemapEntry[] {
  return pagesUnder(prefix).map((p) => ({
    loc: absoluteUrl(p.url),
    lastmod: lastModified(p),
    changefreq: "monthly" as const,
    priority
  }));
}

export function sitemapUrl(id: string): string {
  return `${SITE_URL}/sitemaps/${id}.xml`;
}

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function renderUrlset(entries: SitemapEntry[]): string {
  const urls = entries
    .map((e) =>
      [
        "  <url>",
        `    <loc>${escape(e.loc)}</loc>`,
        e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : "",
        e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : "",
        e.priority !== undefined ? `    <priority>${e.priority.toFixed(1)}</priority>` : "",
        "  </url>"
      ]
        .filter(Boolean)
        .join("\n")
    )
    .join("\n");

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
}

export function renderIndex(): string {
  const items = SECTIONS.map((s) => {
    // A child sitemap changed when the newest page in it did. ISO dates sort
    // as strings.
    const lastmod =
      s
        .entries()
        .map((e) => e.lastmod)
        .filter((d): d is string => Boolean(d))
        .sort()
        .at(-1) ?? BUILD_DATE;
    return (
      `  <sitemap>\n    <loc>${escape(sitemapUrl(s.id))}</loc>\n` +
      `    <lastmod>${lastmod}</lastmod>\n  </sitemap>`
    );
  }).join("\n");

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`
  );
}

export function xml(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400"
    }
  });
}
