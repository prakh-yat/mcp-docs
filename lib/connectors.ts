import raw from "./connectors.json";
import trademarks from "./trademarks.json";
import { CONNECTOR_CATEGORY, CATEGORY_ORDER, type Category } from "./categories";

/**
 * The connector catalogue, generated from Awwtomation's own ProviderDescriptors by
 * `scripts/sync-connectors.mjs`. Field labels, help text, OAuth scopes and
 * callback paths here are the exact strings the product shows, so the docs
 * cannot drift from what the connect dialog actually asks for.
 */
export type ScopeOption = {
  value: string;
  label: string | null;
  help: string | null;
  /** Checkbox group heading, e.g. "Orders & fulfillment". */
  group: string | null;
  /** Ticked when the connect form first opens. */
  default?: boolean;
};

export type ConnectField = {
  key: string;
  label: string | null;
  type: string | null;
  placeholder: string | null;
  help: string | null;
  required: boolean;
  value: string | null;
  /** Only set on `type: "scopes"` fields — the permission checklist. */
  options: ScopeOption[] | null;
};

export type Connector = {
  slug: string;
  id: string;
  name: string;
  displayName: string;
  toolPrefix: string | null;
  authKind: "credentials" | "oauth";
  logo: string | null;
  tagline: string | null;
  intro: string | null;
  docsUrl: string | null;
  connectButtonLabel: string | null;
  redirect: { label: string | null; help: string | null; path: string | null } | null;
  callbackPath: string | null;
  scopes: string[] | null;
  fields: ConnectField[];
  hasAccountPicker: boolean;
  platformManaged: boolean;
  /** What one account is called in the post-sign-in picker ("ad account"). */
  accountNoun?: { singular: string; plural: string };
  /** Planned for one-click sign-in through Awwtomation's own app at this vendor. */
  oneClickVia?: { family: string; vendor: string | null };
};

const RENAMED: Readonly<Record<string, { name?: string; tagline?: string }>> = trademarks;

/**
 * A brand that forbids its mark in our titles is renamed here, once, so the
 * page title, header, cards and social image all read the same name
 * (lib/trademarks.ts). The slug is untouched: it is still the app's id.
 */
export const connectors = (raw as Connector[]).map((c) => {
  const renamed = RENAMED[c.slug];
  if (!renamed) return c;
  return {
    ...c,
    name: renamed.name ?? c.name,
    displayName: renamed.name ?? c.displayName,
    tagline: renamed.tagline ?? c.tagline
  };
});

const bySlug = new Map(connectors.map((c) => [c.slug, c]));

export function getConnector(slug: string): Connector | undefined {
  return bySlug.get(slug);
}

export function logoSrc(c: Pick<Connector, "logo">): string | null {
  return c.logo ? `/connections/${c.logo}` : null;
}

export function categoryOf(slug: string): Category | "Other" {
  return CONNECTOR_CATEGORY[slug] ?? "Other";
}

/** Connectors grouped for the directory, in the curated category order. */
export function byCategory(): { category: string; items: Connector[] }[] {
  const groups = new Map<string, Connector[]>();
  for (const c of connectors) {
    const cat = categoryOf(c.slug);
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat)!.push(c);
  }
  const ordered: { category: string; items: Connector[] }[] = [];
  for (const cat of CATEGORY_ORDER) {
    const items = groups.get(cat);
    if (items?.length) ordered.push({ category: cat, items });
  }
  const other = groups.get("Other");
  if (other?.length) ordered.push({ category: "Other", items: other });
  return ordered;
}

export { CATEGORY_ORDER };
