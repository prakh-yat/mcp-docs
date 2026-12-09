import { readFileSync } from "node:fs";
import { createMDX } from "fumadocs-mdx/next";

const trademarks = JSON.parse(readFileSync(new URL("./lib/trademarks.json", import.meta.url), "utf8"));

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  /**
   * Baseline hardening on every response. HSTS leaves out includeSubDomains
   * because this host is itself a subdomain of awwtomation.com, whose other
   * deployments are not this site's to pin.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
        ]
      }
    ];
  },
  serverExternalPackages: ["shiki"],
  /**
   * Every URL on this site ends in a slash. Next redirects the slashless form
   * (308) and normalises the hrefs it renders, so both spellings resolve but
   * only one is ever linked or indexed.
   */
  trailingSlash: true,
  /**
   * The tenancy model was renamed: what used to be called an "agency" is now an
   * Organization, and what used to be an Organization is now a Workspace. The old
   * concept URL is kept alive so existing links and search results still resolve.
   */
  async redirects() {
    return [
      {
        source: "/docs/concepts/agencies-and-workspaces",
        destination: "/docs/concepts/organizations-and-workspaces/",
        permanent: true
      },
      // Guides moved to a neutral page slug because the owner's trademark rules
      // forbid it in the URL (lib/trademarks.json). The Markdown mirror moved too.
      ...Object.entries(trademarks).flatMap(([slug, { pageSlug }]) =>
        pageSlug
          ? [
              {
                source: `/docs/integrations/${slug}`,
                destination: `/docs/integrations/${pageSlug}/`,
                permanent: true
              },
              { source: `/md/${slug}.md`, destination: `/md/${pageSlug}.md`, permanent: true }
            ]
          : []
      )
    ];
  }
};

export default withMDX(config);
