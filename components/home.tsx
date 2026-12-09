import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as lucide from "lucide-react";
import { connectors, logoSrc } from "@/lib/connectors";
import { integrationPath } from "@/lib/trademarks";

/**
 * Docs home page furniture.
 *
 * A documentation home has one job: tell a newcomer what this is and route them
 * to the page they actually need. Everything here is in service of that, which
 * is why there is no decorative motion. The one visual flourish is the logo
 * wall, and it earns its place by answering the first question every visitor
 * has, "do you support my tool?", without making them run a search.
 */

export function Hero({
  title,
  subtitle,
  primary,
  secondary
}: {
  title: string;
  subtitle: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <header className="not-prose mb-12">
      <p className="m-0 mb-5 inline-flex items-center gap-2 rounded-full bg-yellow px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-ink uppercase">
        Awwtomation documentation
      </p>
      <h1 className="m-0 max-w-3xl font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-ink sm:text-[3.4rem]">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-ink/70">
        {subtitle}
      </p>
      {primary || secondary ? (
        <div className="mt-7 flex flex-wrap gap-2.5">
          {primary ? (
            <Link
              href={primary.href}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-bold text-white transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:shadow-[0_10px_22px_-14px_rgb(0_0_0/0.5)]"
            >
              {primary.label}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          ) : null}
          {secondary ? (
            <Link
              href={secondary.href}
              className="inline-flex h-12 items-center gap-1.5 rounded-full px-6 text-[15px] font-bold text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-y-px"
            >
              {secondary.label}
            </Link>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}

/** Icon + title + description cards that actually look clickable. */
export function FeatureGrid({
  items
}: {
  items: { icon: string; title: string; description: string; href: string }[];
}) {
  return (
    <div className="not-prose my-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((f) => {
        const Icon = (lucide as unknown as Record<string, lucide.LucideIcon>)[f.icon];
        return (
          <Link
            key={f.href}
            href={f.href}
            className="group relative flex flex-col rounded-3xl bg-fog p-6 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_0_0_1px_rgb(15_15_15/0.06),0_18px_36px_-22px_rgb(15_15_15/0.4)]"
          >
            {Icon ? (
              <span className="mb-4 flex size-10 items-center justify-center rounded-xl bg-white text-purple shadow-[0_0_0_1px_rgb(15_15_15/0.06)] transition-colors group-hover:bg-yellow group-hover:text-ink">
                <Icon className="size-[18px]" strokeWidth={1.9} />
              </span>
            ) : null}
            <span className="flex items-center gap-1.5 text-[16px] font-bold text-ink">
              {f.title}
              <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </span>
            <span className="mt-1.5 text-[14px] leading-relaxed text-ink/65">
              {f.description}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/**
 * A dense wall of connector logos.
 *
 * Deliberately static and clickable rather than a scrolling marquee: the point
 * is for a reader to spot their own tool and click straight through to its
 * setup page, which a moving strip actively prevents.
 */
export function LogoWall({ count = 48 }: { count?: number }) {
  const shown = connectors.filter((c) => c.logo).slice(0, count);
  const remaining = connectors.length - shown.length;

  return (
    <div className="not-prose my-8">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(56px,1fr))] gap-2">
        {shown.map((c) => (
          <Link
            key={c.slug}
            href={integrationPath(c.slug)}
            title={c.name}
            className="flex aspect-square items-center justify-center rounded-2xl bg-fog p-2.5 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_0_0_1px_rgb(15_15_15/0.07),0_10px_22px_-14px_rgb(15_15_15/0.35)]"
          >
            {/* The tile is fluid, so these fix the square ratio at its smallest
                size: the 56px grid track less its padding. Wider rows
                stretch it a few pixels. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc(c)!}
              alt={c.name}
              width={34}
              height={34}
              loading="lazy"
              decoding="async"
              className="size-full object-contain"
            />
          </Link>
        ))}
      </div>
      {remaining > 0 ? (
        <Link
          href="/docs/integrations"
          className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-ink underline decoration-purple decoration-[1.5px] underline-offset-4 hover:bg-yellow"
        >
          Browse all {connectors.length} integrations
          <ArrowRight className="size-3.5" />
        </Link>
      ) : null}
    </div>
  );
}
