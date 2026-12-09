import Image from "next/image";
import { ArrowUpRight, ExternalLink, KeyRound, ShieldCheck, Store } from "lucide-react";
import { getConnector, logoSrc } from "@/lib/connectors";
import { marketingServerUrl } from "@/lib/marketing-links";
import { hidesSoloLogo } from "@/lib/trademarks";
import { ApprovalBadge } from "@/components/approval";

/**
 * Page header for an integration. Everything except the prose comes from the
 * connector catalogue, so a connector renamed or switched from API key to OAuth
 * in the app updates its docs header on the next sync.
 */
export function IntegrationHeader({
  slug,
  title,
  description,
  authKind,
  category,
  providerDocsUrl
}: {
  slug: string;
  title: string;
  description?: string;
  authKind?: "credentials" | "oauth";
  category?: string;
  providerDocsUrl?: string;
}) {
  const c = getConnector(slug);
  // The header shows the logo on its own, which some owners forbid
  // (lib/trademarks.ts); those get a neutral mark in the same tile.
  const neutral = hidesSoloLogo(slug);
  const logo = c && !neutral ? logoSrc(c) : null;
  const kind = authKind ?? c?.authKind;
  const docs = providerDocsUrl ?? c?.docsUrl ?? undefined;
  const overview = marketingServerUrl(slug);

  const name = c?.name ?? title;
  const chip =
    "inline-flex items-center gap-1.5 rounded-full bg-fog px-2.5 py-1 text-[12.5px] font-medium text-ink/75";
  const linkChip = `${chip} transition-colors hover:bg-yellow hover:text-ink`;

  return (
    <header className="not-prose mb-8">
      {category ? (
        <p className="m-0 mb-4 font-mono text-[11px] font-semibold tracking-[0.08em] text-mute uppercase">
          Integration guide <span className="px-1 text-ink/25">/</span> {category}
        </p>
      ) : null}
      <div className="flex flex-col items-start gap-4 sm:flex-row">
        {logo ? (
          <span className="flex size-[60px] shrink-0 items-center justify-center rounded-[18px] bg-white p-3 shadow-[0_0_0_1px_rgb(15_15_15/0.08),0_1px_2px_rgb(15_15_15/0.06)]">
            {/* 36px: the 60px tile less its padding. */}
            <Image src={logo} alt="" width={36} height={36} className="size-full object-contain" unoptimized />
          </span>
        ) : neutral ? (
          <span className="flex size-[60px] shrink-0 items-center justify-center rounded-[18px] bg-purple-soft text-purple">
            <Store className="size-7" strokeWidth={1.6} aria-hidden="true" />
          </span>
        ) : null}
        <div className="min-w-0 flex-1">
          {/* The page's only h1. The sidebar keeps the bare name; the heading
              says what the page is for, in the words people search with. */}
          <h1 className="m-0 font-display text-[2rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-ink sm:text-[2.5rem]">
            {name} MCP server setup
          </h1>
          {description ? (
            <p className="mt-3 mb-0 text-[16.5px] leading-relaxed text-ink/70">{description}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {kind ? (
          <span className={chip}>
            {kind === "oauth" ? (
              <ShieldCheck className="size-3.5 text-green" />
            ) : (
              <KeyRound className="size-3.5 text-purple" />
            )}
            {kind === "oauth" ? "OAuth sign-in" : "API credentials"}
          </span>
        ) : null}
        <ApprovalBadge slug={slug} />
        {docs ? (
          <a href={docs} target="_blank" rel="noreferrer noopener" className={linkChip}>
            <ExternalLink className="size-3.5" />
            {name} API docs
          </a>
        ) : null}
        {/* Our own property, so it opens in place, the way awwtomation.com's
            "View docs" button links back here. */}
        {overview ? (
          <a href={overview} className={linkChip}>
            <ArrowUpRight className="size-3.5" />
            About the {name} MCP server
          </a>
        ) : null}
      </div>
    </header>
  );
}
