"use client";

import * as React from "react";
import Link from "next/link";
import { Search, KeyRound, ShieldCheck, Clock, X } from "lucide-react";
import { connectors, byCategory, logoSrc, categoryOf } from "@/lib/connectors";
import { integrationPath } from "@/lib/trademarks";
import { getApproval } from "@/components/approval";

/** Stable id for a category heading, so it can be linked and jumped to. */
export function categoryId(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

type Filter = "all" | "credentials" | "oauth" | "instant";

const FILTERS: [Filter, string][] = [
  ["all", "All"],
  ["credentials", "API key"],
  ["oauth", "OAuth"],
  ["instant", "No approval"]
];

/**
 * The searchable connector grid, and the site's front door.
 *
 * Filtering runs client-side over the whole catalogue: it is a few KB
 * of metadata, so a round trip would be slower than the substring match. Both
 * the query and the filter are mirrored into the URL, which makes any view of
 * the directory a link someone can paste into a support reply.
 */
export function IntegrationDirectory() {
  const [q, setQ] = React.useState("");
  const [auth, setAuth] = React.useState<Filter>("all");

  // Restore state from the URL on mount, then keep the URL in step. Done with
  // history.replaceState rather than a router push so filtering never adds hundreds of
  // entries to the reader's back button.
  React.useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const q0 = p.get("q");
    const f0 = p.get("filter") as Filter | null;
    if (q0) setQ(q0);
    if (f0 && FILTERS.some(([v]) => v === f0)) setAuth(f0);
  }, []);

  React.useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    q ? p.set("q", q) : p.delete("q");
    auth !== "all" ? p.set("filter", auth) : p.delete("filter");
    const qs = p.toString();
    window.history.replaceState(
      null,
      "",
      qs ? `${window.location.pathname}?${qs}` : window.location.pathname
    );
  }, [q, auth]);

  const groups = React.useMemo(() => {
    const needle = q.trim().toLowerCase();
    return byCategory()
      .map((g) => ({
        category: g.category,
        items: g.items.filter((c) => {
          if (auth === "instant" && getApproval(c.slug)?.required) return false;
          if ((auth === "credentials" || auth === "oauth") && c.authKind !== auth) return false;
          if (!needle) return true;
          return (
            c.name.toLowerCase().includes(needle) ||
            c.slug.includes(needle) ||
            (c.tagline ?? "").toLowerCase().includes(needle)
          );
        })
      }))
      .filter((g) => g.items.length > 0);
  }, [q, auth]);

  const shown = groups.reduce((n, g) => n + g.items.length, 0);
  const filtering = q.trim() !== "" || auth !== "all";

  return (
    <div className="not-prose">
      <div className="sticky top-14 z-10 -mx-1 mb-5 flex flex-wrap items-center gap-2 bg-white/92 px-1 py-3 backdrop-blur">
        <label className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-mute" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Search ${connectors.length} integrations…`}
            className="h-11 w-full rounded-full bg-fog pr-9 pl-10 text-[14.5px] text-ink outline-none placeholder:text-mute focus-visible:bg-white focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
          />
          {q ? (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-mute hover:bg-white hover:text-ink"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </label>
        <div className="flex gap-1 rounded-full bg-fog p-1" role="group" aria-label="Filter by sign-in">
          {FILTERS.map(([v, label]) => (
            <button
              key={v}
              type="button"
              onClick={() => setAuth(v)}
              aria-pressed={auth === v}
              className={`h-9 rounded-full px-3.5 text-[13px] font-medium transition-colors ${
                auth === v ? "bg-ink text-white" : "text-ink/70 hover:bg-white hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Jump list. The directory's own table of contents: the category headings
          live inside this client component, so the page's right-hand TOC cannot
          see them. */}
      {!filtering ? (
        <nav aria-label="Jump to category" className="mb-6 flex flex-wrap gap-1.5">
          {groups.map((g) => (
            <a
              key={g.category}
              href={`#${categoryId(g.category)}`}
              className="rounded-full bg-fog px-3 py-1.5 text-[12.5px] font-medium text-ink/75 transition-colors hover:bg-yellow hover:text-ink"
            >
              {g.category}
              <span className="ml-1.5 font-mono text-[11px] text-mute">{g.items.length}</span>
            </a>
          ))}
        </nav>
      ) : null}

      <p className="mb-5 font-mono text-[11px] tracking-[0.06em] text-mute uppercase">
        Showing {shown} of {connectors.length} integrations.
      </p>

      {groups.map((g) => (
        <section key={g.category} id={categoryId(g.category)} className="mb-10 scroll-mt-24">
          <h2 className="mb-4 font-display text-[1.3rem] font-extrabold tracking-[-0.02em] text-ink">
            {g.category}
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {g.items.map((c) => (
              <ConnectorCard key={c.slug} slug={c.slug} />
            ))}
          </div>
        </section>
      ))}

      {groups.length === 0 ? (
        <div className="rounded-3xl bg-fog px-6 py-12 text-center">
          <p className="m-0 text-sm font-medium">No integration matches “{q}”.</p>
          <p className="mx-auto mt-1 mb-5 max-w-sm text-[13.5px] text-mute">
            Awwtomation covers {connectors.length} tools. If yours is missing, the team can add
            it.
          </p>
          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setQ("");
                setAuth("all");
              }}
              className="h-10 rounded-full bg-white px-4 text-[13.5px] font-semibold text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
            >
              Clear filters
            </button>
            <a
              href="mailto:support@awwtomation.com?subject=Connector%20request"
              className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-[13.5px] font-semibold text-white transition-transform hover:-translate-y-px"
            >
              Request a connector
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** A single connector tile. Exported so MDX pages can drop one inline. */
export function ConnectorCard({ slug }: { slug: string }) {
  const c = connectors.find((x) => x.slug === slug);
  if (!c) return null;
  const logo = logoSrc(c);
  const gated = getApproval(c.slug)?.required;

  return (
    <Link
      href={integrationPath(c.slug)}
      className="group flex gap-3 rounded-2xl bg-fog p-3.5 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_0_0_1px_rgb(15_15_15/0.06),0_14px_30px_-18px_rgb(15_15_15/0.35)]"
    >
      {logo ? (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-[0_0_0_1px_rgb(15_15_15/0.07)]">
          {/* 24px: the 40px tile less its padding. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo}
            alt=""
            width={24}
            height={24}
            loading="lazy"
            decoding="async"
            className="size-full object-contain"
          />
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14.5px] font-semibold text-ink">{c.name}</span>
        <span className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-ink/65">
          {c.tagline ?? `Connect ${c.name} to your workspace.`}
        </span>
        {/* Auth scheme is this audience's strongest triage filter, so it is
            spelled out rather than left as an icon only a repeat visitor
            decodes. */}
        <span className="mt-2 flex flex-wrap items-center gap-1.5">
          <AuthBadge kind={c.authKind} />
          {gated ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-warn-soft px-2 py-[2px] text-[11px] font-medium text-warn">
              <Clock className="size-3" />
              Approval
            </span>
          ) : null}
        </span>
      </span>
    </Link>
  );
}

export function AuthBadge({ kind }: { kind: "credentials" | "oauth" }) {
  return kind === "oauth" ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-green-soft px-2 py-[2px] text-[11px] font-medium text-green">
      <ShieldCheck className="size-3" />
      OAuth
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-purple-soft px-2 py-[2px] text-[11px] font-medium text-purple-ink">
      <KeyRound className="size-3" />
      API key
    </span>
  );
}

/** Compact grid used on the docs home page to tease the catalogue. */
export function ConnectorStrip({ slugs }: { slugs: string[] }) {
  return (
    <div className="not-prose my-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {slugs.map((s) => (
        <ConnectorCard key={s} slug={s} />
      ))}
    </div>
  );
}

export { categoryOf };
