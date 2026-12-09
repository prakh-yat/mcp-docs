import { source } from "@/lib/source";

/**
 * The trail from the documentation root down to a page.
 *
 * Derived from URL segments rather than from Fumadocs' `getBreadcrumbItems`,
 * which returns folder entries with no `url` when the folder has no index page
 * — and a BreadcrumbList whose items all point at the current page is worse
 * than none at all, because it tells a crawler the hierarchy is flat.
 *
 * Folder titles come from each section's `meta.json` by way of the page tree,
 * so "get-started" renders as "Get Started" and stays in step if it is renamed.
 */

export type Crumb = { name: string; url: string };

const ROOT = "/docs";

type Section = { name: string; url: string };

/** `/docs/get-started` -> { name: "Get Started", url: <its entry page> }. */
const sections = buildSections();

function buildSections(): Map<string, Section> {
  const found = new Map<string, Section>();

  const walk = (nodes: readonly unknown[]) => {
    for (const raw of nodes) {
      const node = raw as {
        type?: string;
        name?: unknown;
        index?: { url?: string };
        children?: readonly unknown[];
      };
      if (node.children) walk(node.children);
      if (node.type !== "folder" || typeof node.name !== "string") continue;

      const firstPage = firstPageUrl(node.children ?? []);
      if (!firstPage) continue;
      const path = firstPage.slice(0, firstPage.lastIndexOf("/"));

      /**
       * Only three of the four sections have an index page; `/docs/concepts`
       * and friends 404. A breadcrumb has to resolve, so a section without its
       * own page is represented by the first page under it — the same target
       * the top navigation uses for these sections.
       */
      found.set(path, { name: node.name, url: node.index?.url ?? firstPage });
    }
  };

  walk(source.pageTree.children as readonly unknown[]);
  return found;
}

function firstPageUrl(children: readonly unknown[]): string | undefined {
  for (const raw of children) {
    const node = raw as { type?: string; url?: string; children?: readonly unknown[] };
    if (node.type === "page" && node.url) return node.url;
    if (node.children) {
      const nested = firstPageUrl(node.children);
      if (nested) return nested;
    }
  }
  return undefined;
}

export function breadcrumbTrail(pageUrl: string, pageTitle: string): Crumb[] {
  if (pageUrl === ROOT) return [];

  const trail: Crumb[] = [{ name: "Documentation", url: ROOT }];

  const segments = pageUrl.slice(ROOT.length).split("/").filter(Boolean);
  // Every segment but the last is an ancestor; the last is the page itself.
  for (let i = 0; i < segments.length - 1; i++) {
    const path = `${ROOT}/${segments.slice(0, i + 1).join("/")}`;
    const section = sections.get(path);
    if (section) {
      trail.push(section);
      continue;
    }
    const page = source.getPage(segments.slice(0, i + 1));
    if (page) trail.push({ name: page.data.title, url: page.url });
  }

  trail.push({ name: pageTitle, url: pageUrl });
  return trail;
}
