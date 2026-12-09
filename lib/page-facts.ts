import fs from "node:fs";
import path from "node:path";

/**
 * Structured facts pulled out of an integration's Markdown mirror.
 *
 * Every integration page already ships a clean prose rendering at
 * `public/md/<slug>.md` for the "Copy for AI" button. That file is the same
 * procedure as the page, minus the console mockups, in a shape that is trivial
 * to parse — so it doubles as the source for HowTo and FAQPage structured data.
 * Parsing the mirror rather than the MDX means the schema can never describe
 * steps the page does not have.
 *
 * Read at build time only: every docs route is statically generated.
 */

export type HowToStep = { name: string; text: string; url?: string };
export type FaqItem = { question: string; answer: string };

export type PageFacts = {
  intro?: string;
  /** The "- Label: value" block under the intro, e.g. Setup time, Auth. */
  facts: Record<string, string>;
  prerequisites: string[];
  steps: HowToStep[];
  faqs: FaqItem[];
};

const MD_DIR = path.join(process.cwd(), "public", "md");

const cache = new Map<string, PageFacts | null>();

export function getPageFacts(slug: string): PageFacts | null {
  if (cache.has(slug)) return cache.get(slug)!;
  const parsed = read(slug);
  cache.set(slug, parsed);
  return parsed;
}

function read(slug: string): PageFacts | null {
  let raw: string;
  try {
    raw = fs.readFileSync(path.join(MD_DIR, `${slug}.md`), "utf8");
  } catch {
    return null;
  }

  // Drop the "--- / Source: ..." footer the generator appends.
  const body = raw.split(/\n---\n/)[0];

  const sections = splitSections(body);
  const preamble = sections.get("__preamble__") ?? "";

  const facts: Record<string, string> = {};
  for (const line of preamble.split("\n")) {
    const m = /^-\s+([^:]{1,40}):\s*(.+)$/.exec(line.trim());
    if (m) facts[m[1].trim()] = m[2].trim();
  }

  const intro = preamble
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l && !l.startsWith("#") && !l.startsWith("-"));

  const prerequisites = bullets(sections.get("Before you begin") ?? "");

  // Steps are the third-level headings of every section except the
  // troubleshooting list, which is a different shape entirely.
  const steps: HowToStep[] = [];
  for (const [heading, content] of sections) {
    if (heading === "Troubleshooting" || heading === "__preamble__") continue;
    for (const sub of splitSubsections(content)) {
      const name = sub.heading.replace(/^\d+\.\s*/, "").trim();
      const text = paragraphs(sub.body);
      if (!name || !text) continue;
      const url = /^Screen:\s*(\S+)$/m.exec(sub.body)?.[1];
      steps.push({ name, text, ...(url ? { url } : {}) });
    }
  }

  const faqs: FaqItem[] = splitSubsections(sections.get("Troubleshooting") ?? "")
    .map((sub) => {
      const cause = /^Cause:\s*(.+)$/m.exec(sub.body)?.[1]?.trim();
      const fix = /^Fix:\s*(.+)$/m.exec(sub.body)?.[1]?.trim();
      const answer = [cause, fix].filter(Boolean).join(" ");
      return { question: sub.heading.trim(), answer };
    })
    .filter((f) => f.question && f.answer);

  return { intro, facts, prerequisites, steps, faqs };
}

/** `## Heading` -> content, with everything above the first `##` as preamble. */
function splitSections(md: string): Map<string, string> {
  const out = new Map<string, string>();
  const parts = md.split(/^## (.+)$/m);
  out.set("__preamble__", parts[0] ?? "");
  for (let i = 1; i < parts.length; i += 2) {
    out.set(parts[i].trim(), parts[i + 1] ?? "");
  }
  return out;
}

function splitSubsections(md: string): { heading: string; body: string }[] {
  const parts = md.split(/^### (.+)$/m);
  const out: { heading: string; body: string }[] = [];
  for (let i = 1; i < parts.length; i += 2) {
    out.push({ heading: parts[i].trim(), body: parts[i + 1] ?? "" });
  }
  return out;
}

function bullets(md: string): string[] {
  return md
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("- "))
    .map((l) => l.slice(2).trim());
}

/** First one or two prose paragraphs, with the "Screen:" pointer stripped. */
function paragraphs(md: string): string {
  return md
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("Screen:") && !l.startsWith("#"))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}
