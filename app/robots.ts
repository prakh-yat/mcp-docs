import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/urls";
import { SECTIONS, sitemapUrl } from "@/lib/sitemap";

/**
 * Everything here is indexable and every crawler is welcome, including the ones
 * that train and ground models.
 *
 * That is a deliberate call for a documentation site: the whole point of these
 * pages is that an engineer — or the assistant sitting next to them — can find
 * out how to connect a tool. The named AI agents are listed explicitly rather
 * than left to the wildcard because several of them (OAI-SearchBot,
 * PerplexityBot, ClaudeBot) look for their own token before falling back, and
 * an explicit Allow is the difference between being quoted and being skipped.
 */
const AI_AGENTS = [
  // OpenAI: training, live browsing on a user's behalf, and search indexing.
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  // Anthropic.
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  // Perplexity.
  "PerplexityBot",
  "Perplexity-User",
  // Google's model-facing crawler, which is separate from Googlebot.
  "Google-Extended",
  // Apple, Meta, Amazon, ByteDance, Mistral, Common Crawl.
  "Applebot",
  "Applebot-Extended",
  "meta-externalagent",
  "FacebookBot",
  "Amazonbot",
  "Bytespider",
  "MistralAI-User",
  "CCBot",
  // Answer engines and agent tooling.
  "cohere-ai",
  "YouBot",
  "Diffbot",
  "Timpibot"
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        /**
         * Only the search endpoint, which returns JSON and is never a landing
         * page. The JavaScript bundles are deliberately left crawlable —
         * Googlebot renders the page before indexing it, and blocking
         * `/_next/` is the classic way to have a React site indexed with an
         * empty sidebar and no content.
         */
        disallow: ["/api/"]
      },
      ...AI_AGENTS.map((userAgent) => ({ userAgent, allow: "/" }))
    ],
    // The index first, then each child. Crawlers that only read the first
    // Sitemap line still get everything; the rest is belt and braces for tools
    // that report per-file coverage.
    // `host` is omitted: it was a Yandex-only directive, retired in 2018, and
    // every other crawler treats an unknown line as noise.
    sitemap: [`${SITE_URL}/sitemap.xml`, ...SECTIONS.map((s) => sitemapUrl(s.id))]
  };
}
