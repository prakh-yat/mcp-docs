import { defineConfig, defineDocs, frontmatterSchema, metaSchema } from "fumadocs-mdx/config";
import { z } from "zod";

/**
 * Content collections.
 *
 * Integration pages carry extra frontmatter beyond the Fumadocs defaults so the
 * page header, the searchable directory, and the sidebar badges can all be
 * driven from the same source: the connector's slug (which also resolves its
 * logo in /public/connections), how it authenticates, and which category it
 * belongs to in the directory grid.
 */
export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: frontmatterSchema.extend({
      /** Marketplace slug, e.g. "klaviyo". Resolves the logo + descriptor data. */
      slug: z.string().optional(),
      /** How the connector authenticates, shown as a header badge. */
      authKind: z.enum(["credentials", "oauth"]).optional(),
      /** Directory grouping, e.g. "Email & SMS". */
      category: z.string().optional(),
      /** Short line used on directory cards. */
      tagline: z.string().optional(),
      /** Official developer docs for the provider. */
      providerDocsUrl: z.string().optional(),
      /** Ordering hint for the directory grid. */
      popular: z.boolean().optional(),
      /**
       * The page renders its own <Hero>, so the default title and description
       * block is suppressed to avoid two competing headlines.
       */
      hero: z.boolean().optional(),
      /**
       * The <title> and social card title, when `title` makes a poor search
       * result. "ChatGPT" is the right label in a sidebar and says nothing on a
       * results page. `title` stays the H1 and the sidebar entry. `{count}` is
       * replaced with the number of connectors, so a title that states the size
       * of the catalogue cannot go stale when one is added.
       */
      seoTitle: z.string().optional()
    })
  },
  meta: { schema: metaSchema }
});

export default defineConfig({
  mdxOptions: {
    // Light-only site, so both slots use a light Shiki theme.
    rehypeCodeOptions: {
      themes: { light: "github-light", dark: "github-light" }
    }
  }
});
