# Awwtomation Docs

The documentation site for [Awwtomation](https://awwtomation.com/): a light-themed
[Fumadocs](https://fumadocs.dev) site covering the platform, the AI clients and every
integration the app ships (329 at the last sync). It is served at
https://www.docs.awwtomation.com, and the app links to `/docs/integrations/<slug>/`, so those
URLs are a contract.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Why `--webpack`

`dev` and `build` pass `--webpack`. Next 16 defaults to Turbopack, whose loader runner
`require()`s fumadocs-mdx's ESM loaders — that needs **Node ≥ 20.19**. This machine is on
20.13. Once Node is upgraded you can drop the flag from `package.json` and use Turbopack.

## Layout

```
app/                    Next.js App Router, Fumadocs layouts, light-only theme
components/
  mock/screen.tsx       Console mockup kit (server components, CSS-variable themed)
  step-screen.tsx       Renders a mockup from a researched screen spec
  connect-fields.tsx    Connect dialog fields / callback URL / scopes, from catalogue data
  integration-*.tsx     Page header, directory grid, troubleshooting blocks
content/docs/           MDX. `integrations/*.mdx` is GENERATED — see below
lib/
  connectors.json       Catalogue synced from the app. Do not hand-edit
  connectors.ts         Typed accessors
  categories.ts         Directory grouping (hand-assigned)
  approvals.json        Connectors gated behind vendor approval. Generated
research/               Per-connector researched setup steps (input to the generator)
scripts/
  sync-connectors.mjs   Re-extract the catalogue from the Awwtomation app
  sync-approvals.mjs    Rebuild lib/approvals.json from approval research
  validate-icons.mjs    Check every nav icon name resolves against lucide-react
  generate-integrations.mjs  Rebuild all 152 integration pages
```

## Regenerating

Integration pages are **generated**. Editing `content/docs/integrations/*.mdx` by hand will
be overwritten. Change the source instead:

**A connector changed in the app** (new field, renamed label, different scopes):

```bash
node scripts/sync-connectors.mjs --app ../mcp-app
node scripts/generate-integrations.mjs
```

**A setup tutorial needs correcting** — edit `research/<slug>.json`, then:

```bash
node scripts/generate-integrations.mjs
```

Everything else (`index.mdx`, `get-started/`, `concepts/`, `clients/`) is hand-written and
safe to edit directly.

## Where each part of an integration page comes from

| Section | Source |
| --- | --- |
| Header, auth badge, logo | `lib/connectors.json` (from the app's `ProviderDescriptor`) |
| Prerequisites, steps, mockups | `research/<slug>.json` |
| Connect fields, callback URL, scopes | `lib/connectors.json` — the exact strings the product shows |
| Troubleshooting, verify | `research/<slug>.json` |
| Approval banner and badge | `lib/approvals.json` |

Because the connect-dialog sections read from the app's own descriptors, the docs cannot
drift from what the product actually asks for.

## Console mockups

The step-by-step screens are **recreations**, not screenshots — third-party console
screenshots can't be licensed, and hotlinks rot. Each mock reproduces the real console's
own appearance (Stripe's indigo, Shopify's grey-green, Klaviyo's near-black) inside a dark
brand frame, driven by the `console` block in the research file:

```json
"console": {
  "name": "Stripe",
  "theme": "light",
  "brand": "#635BFF",
  "sidebarDark": false,
  "nav": ["Home", "Balances", "Transactions", "Customers", "Products"]
}
```

The kit is server-rendered and ships no client JavaScript.

## Deploying

Static except for `/api/search`. Any Node 20+ host works:

```bash
npm run build && npm start
```

Set the canonical origin in `lib/urls.ts` (`SITE_URL`) if it isn't
`www.docs.awwtomation.com`. The sitemap, `robots.txt`, `llms.txt`, `metadataBase` and
every `<link rel="canonical">` read from there.

URLs are served with a trailing slash (`trailingSlash: true` in `next.config.mjs`).
Next normalises the hrefs it renders through `next/link`, so link internally with
or without the slash — but anything that bypasses the router (redirect
destinations, generated Markdown, the `public/md` mirrors) has to spell out the
canonical form, via `absoluteUrl()` where it can.


## Connectors that need vendor approval

Most connectors work the moment a credential is pasted. A minority are gated: the vendor has
to approve a developer account, review the app, or grant a production token first, and that
can take weeks. Gmail, for example, needs restricted-scope verification plus an annual CASA
security assessment, and until it lands Google expires the refresh token every 7 days.

That is a planning decision, so it surfaces in three places, all driven by
`lib/approvals.json`:

- A card in the page's right-hand rail, above "On this page" (`ApprovalCard` via
  `components/page-rail.tsx`), so it stays beside the steps instead of pushing them down.
  Below 1280px the rail is hidden and the same card renders under the page header.
- A pill in the page header and a badge on directory cards (`<ApprovalBadge>`)
- The [Connectors that need approval](content/docs/get-started/approval-required.mdx)
  overview, plus a **No approval** filter in the directory

The brand owner's trademark notice (lib/trademarks.json) sits in the same rail, below the
contents list.

To rebuild it after re-running the approval research:

```bash
node scripts/sync-approvals.mjs --src <approval-research-dir>
node scripts/generate-integrations.mjs
```

Only gated connectors are written into `lib/approvals.json`. A missing entry means
"self-serve", which keeps the client bundle small.

## Design

The look follows the Awwtomation product's "quiet ink" system (mcp-app `DESIGN.md`) and the
awwtomation.com stylesheet: ink on paper, fog grey for recessed surfaces, yellow for the
active item and hovered links, purple for link underlines, magenta for the focus ring.
Surfaces are told apart by tone, not outlines. Type is Archivo for titles, Figtree for body
text and Geist Mono for anything typed or pasted. All tokens live at the top of
`app/global.css`; the old `brand-violet` class names map to the brand purple so nothing
breaks.

## Layout notes

The site runs full-width up to 1600px, then caps so the page, its rail and the notices in it
stay together. Fumadocs' notebook grid caps the layout at `--fd-layout-width`; `app/global.css`
sets that variable and widens the right rail (`--fd-toc-width`) to 312px at 1280px and 340px
at 1600px. The rail scrolls as one column, so a tall notice never squeezes the contents list.

## Copy style

No em dashes in user-facing text: the connector sync (`scripts/sync-connectors.mjs`) rewrites
them on the way in, and hand-written pages avoid them. Titles stay within 60 characters
including the ` · Awwtomation Docs` suffix, and meta descriptions within 110-160.
