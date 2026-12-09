import * as React from "react";
import * as lucide from "lucide-react";

/**
 * Console mockup kit.
 *
 * Recreates a provider's admin UI closely enough to navigate by, without
 * shipping copyrighted screenshots. Two rules keep these honest:
 *
 *  1. The mock reproduces the REAL console's appearance. Stripe's dashboard is
 *     light with an indigo accent, Klaviyo's is white with a near-black rail,
 *     Linear's is dark. Restyling them all to one look would make them wrong,
 *     and a reader comparing the page to their own screen is exactly who these
 *     are for. Pass `theme` and `brand` to match.
 *  2. Density matters more than colour. A sparse word-list sidebar reads as a
 *     wireframe no matter how accurate the labels are, so the kit carries nav
 *     icons, a top bar, status pills, tabs and secondary text lines. Use them.
 *
 * Theming flows through CSS custom properties set on the <Screen> root rather
 * than React context, so every part of the kit stays a server component and
 * ships no client JavaScript.
 */

type Theme = "light" | "dark";

const LIGHT = {
  bg: "#ffffff",
  subtle: "#f7f8fa",
  sunken: "#eef1f5",
  border: "#e4e7ec",
  hairline: "#eef0f4",
  text: "#131722",
  dim: "#5f6b7c",
  faint: "#98a2b3"
};

const DARK = {
  bg: "#16181d",
  subtle: "#1b1e25",
  sunken: "#22262f",
  border: "#2b303a",
  hairline: "#23272f",
  text: "#e8eaee",
  dim: "#a0a7b4",
  faint: "#727a88"
};

function screenVars(theme: Theme, brand: string): React.CSSProperties {
  const t = theme === "light" ? LIGHT : DARK;
  return {
    "--mk-bg": t.bg,
    "--mk-subtle": t.subtle,
    "--mk-sunken": t.sunken,
    "--mk-border": t.border,
    "--mk-hairline": t.hairline,
    "--mk-text": t.text,
    "--mk-dim": t.dim,
    "--mk-faint": t.faint,
    "--mk-brand": brand,
    "--mk-input": theme === "light" ? "#ffffff" : t.sunken
  } as React.CSSProperties;
}

/** Resolve a lucide icon by name. Unknown names render nothing rather than throwing. */
function Icon({ name, className }: { name?: string; className?: string }) {
  if (!name) return null;
  const C = (lucide as unknown as Record<string, lucide.LucideIcon>)[name];
  if (!C) return null;
  return <C className={className} strokeWidth={1.75} aria-hidden />;
}

export type NavItem = { label: string; icon?: string; badge?: string; section?: string };
export type Tone = "success" | "warn" | "danger" | "neutral" | "brand";

const TONE: Record<Tone, { bg: string; fg: string }> = {
  success: { bg: "#e7f6ec", fg: "#1a7f43" },
  warn: { bg: "#fdf3e2", fg: "#9a6206" },
  danger: { bg: "#fdecec", fg: "#b42318" },
  neutral: { bg: "#eef1f5", fg: "#54606f" },
  brand: { bg: "#f0ecff", fg: "#5b21b6" }
};

export function Screen({
  children,
  url,
  theme = "light",
  brand = "#7c3aed",
  title,
  height
}: {
  children: React.ReactNode;
  url?: string;
  theme?: Theme;
  brand?: string;
  title?: string;
  height?: number;
}) {
  return (
    <figure className="not-prose my-7">
      {title ? (
        <figcaption className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-mute uppercase">
          {title}
        </figcaption>
      ) : null}
      <div
        className="overflow-hidden rounded-2xl bg-white"
        style={{ boxShadow: "0 0 0 1px rgba(15,15,15,.07), 0 1px 2px rgba(15,15,15,.05), 0 24px 48px -28px rgba(15,15,15,.35)" }}
      >
        {url ? (
          <div className="flex items-center gap-2.5 border-b border-[#ececeb] bg-[#f5f5f4] px-3 py-2">
            <span className="flex gap-1.5" aria-hidden>
              <i className="size-[9px] rounded-full bg-[#ff5f57]" />
              <i className="size-[9px] rounded-full bg-[#febc2e]" />
              <i className="size-[9px] rounded-full bg-[#28c840]" />
            </span>
            <span className="ml-1 flex flex-1 items-center gap-1.5 truncate rounded-md border border-[#e4e7ec] bg-white px-2.5 py-[3px] font-mono text-[10.5px] text-[#5f6b7c]">
              <lucide.Lock className="size-[9px] shrink-0 text-[#98a2b3]" aria-hidden />
              {url}
            </span>
          </div>
        ) : null}
        <div
          className="relative flex bg-[var(--mk-bg)] text-[12px] leading-normal text-[var(--mk-text)]"
          style={{
            ...screenVars(theme, brand),
            height: height ? `${height}px` : undefined,
            minHeight: height ? undefined : 210
          }}
        >
          {children}
        </div>
      </div>
    </figure>
  );
}

/** Left navigation rail with icons, optional section headers and count badges. */
export function ScreenSidebar({
  brandName,
  items,
  active,
  width = 168,
  dark
}: {
  brandName?: string;
  items: (string | NavItem)[];
  active?: string;
  width?: number;
  dark?: boolean;
}) {
  const norm: NavItem[] = items.map((i) => (typeof i === "string" ? { label: i } : i));

  const railStyle: React.CSSProperties = dark
    ? ({
        width,
        "--mk-rail-bg": "#15171c",
        "--mk-rail-text": "#e8eaee",
        "--mk-rail-dim": "#98a1ae",
        "--mk-rail-border": "#22262d",
        "--mk-rail-on-bg": "#262a32",
        "--mk-rail-on-text": "#ffffff"
      } as React.CSSProperties)
    : ({
        width,
        "--mk-rail-bg": "var(--mk-subtle)",
        "--mk-rail-text": "var(--mk-text)",
        "--mk-rail-dim": "var(--mk-dim)",
        "--mk-rail-border": "var(--mk-border)",
        "--mk-rail-on-bg": "color-mix(in srgb, var(--mk-brand) 10%, transparent)",
        "--mk-rail-on-text": "var(--mk-brand)"
      } as React.CSSProperties);

  let lastSection: string | undefined;

  return (
    <nav
      className="shrink-0 border-r border-[var(--mk-rail-border)] bg-[var(--mk-rail-bg)] py-2.5"
      style={railStyle}
    >
      {brandName ? (
        <div className="mb-2.5 flex items-center gap-1.5 px-3">
          <span
            className="flex size-[15px] items-center justify-center rounded-[4px] text-[9px] font-bold text-white"
            style={{ background: "var(--mk-brand)" }}
            aria-hidden
          >
            {brandName.charAt(0)}
          </span>
          <span className="truncate text-[12px] font-bold tracking-tight text-[var(--mk-rail-text)]">
            {brandName}
          </span>
        </div>
      ) : null}
      <ul className="space-y-[1px] px-1.5">
        {norm.map((item) => {
          const on = item.label === active;
          const header =
            item.section && item.section !== lastSection ? item.section : undefined;
          lastSection = item.section ?? lastSection;
          return (
            <React.Fragment key={item.label}>
              {header ? (
                <li className="px-2 pt-2.5 pb-1 text-[9px] font-semibold tracking-[0.08em] text-[var(--mk-rail-dim)] uppercase">
                  {header}
                </li>
              ) : null}
              <li>
                <span
                  className={`flex items-center gap-1.5 rounded-[5px] px-2 py-[4.5px] text-[11px] ${
                    on
                      ? "bg-[var(--mk-rail-on-bg)] font-semibold text-[var(--mk-rail-on-text)]"
                      : "text-[var(--mk-rail-dim)]"
                  }`}
                >
                  <Icon name={item.icon} className="size-[12.5px] shrink-0 opacity-80" />
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.badge ? (
                    <span className="rounded-full bg-[var(--mk-sunken)] px-1.5 text-[9px] font-medium text-[var(--mk-dim)]">
                      {item.badge}
                    </span>
                  ) : null}
                </span>
              </li>
            </React.Fragment>
          );
        })}
      </ul>
    </nav>
  );
}

/** The console's own top bar: search field, account chip, action icons. */
export function ScreenTopbar({
  search,
  searchPlaceholder = "Search",
  account,
  actions
}: {
  search?: boolean;
  searchPlaceholder?: string;
  account?: string;
  actions?: string[];
}) {
  return (
    <div className="flex items-center gap-2 border-b border-[var(--mk-hairline)] bg-[var(--mk-bg)] px-3 py-1.5">
      {search ? (
        <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-[var(--mk-border)] bg-[var(--mk-subtle)] px-2 py-[3px] text-[10.5px] text-[var(--mk-faint)]">
          <lucide.Search className="size-[11px] shrink-0" aria-hidden />
          <span className="truncate">{searchPlaceholder}</span>
        </span>
      ) : (
        <span className="flex-1" />
      )}
      {actions?.map((a) => (
        <span key={a} className="text-[var(--mk-faint)]" title={a}>
          <Icon
            name={a === "Notifications" ? "Bell" : a === "Help" ? "CircleHelp" : "Settings"}
            className="size-[13px]"
          />
        </span>
      ))}
      {account ? (
        <span className="flex items-center gap-1.5 rounded-full border border-[var(--mk-border)] py-[2px] pr-2 pl-[3px]">
          <span
            className="flex size-[15px] items-center justify-center rounded-full text-[8.5px] font-bold text-white"
            style={{ background: "var(--mk-brand)" }}
            aria-hidden
          >
            {account.charAt(0)}
          </span>
          <span className="max-w-[110px] truncate text-[10px] text-[var(--mk-dim)]">
            {account}
          </span>
        </span>
      ) : null}
    </div>
  );
}

/** Main content column. */
export function ScreenBody({
  children,
  title,
  subtitle,
  breadcrumb,
  actions,
  topbar,
  tabs
}: {
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumb?: string;
  actions?: React.ReactNode;
  topbar?: React.ReactNode;
  tabs?: { items: string[]; active?: string };
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      {topbar}
      <div className="min-w-0 flex-1 p-3.5">
        {breadcrumb ? (
          <div className="mb-1 text-[10px] text-[var(--mk-faint)]">{breadcrumb}</div>
        ) : null}
        {(title || actions) && (
          <div className="mb-1 flex items-start justify-between gap-3">
            {title ? (
              <h4 className="m-0 text-[15px] font-semibold tracking-tight text-[var(--mk-text)]">
                {title}
              </h4>
            ) : (
              <span />
            )}
            {actions ? <div className="flex shrink-0 gap-2">{actions}</div> : null}
          </div>
        )}
        {subtitle ? (
          <p className="mt-0 mb-2.5 text-[10.5px] text-[var(--mk-dim)]">{subtitle}</p>
        ) : null}
        {tabs?.items?.length ? <ScreenTabs {...tabs} /> : null}
        {children}
      </div>
    </div>
  );
}

export function ScreenTabs({ items, active }: { items: string[]; active?: string }) {
  return (
    <div className="mb-3 flex gap-3 border-b border-[var(--mk-border)]">
      {items.map((i) => (
        <span
          key={i}
          className={`-mb-px border-b-2 pb-1.5 text-[11px] ${
            i === active
              ? "border-[var(--mk-brand)] font-semibold text-[var(--mk-text)]"
              : "border-transparent text-[var(--mk-dim)]"
          }`}
        >
          {i}
        </span>
      ))}
    </div>
  );
}

export function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: Tone }) {
  const t = TONE[tone] ?? TONE.neutral;
  return (
    <span
      className="inline-flex items-center rounded-full px-1.5 py-[1px] text-[9.5px] font-medium whitespace-nowrap"
      style={{ background: t.bg, color: t.fg }}
    >
      {children}
    </span>
  );
}

export function Banner({ children, tone = "neutral" }: { children: React.ReactNode; tone?: Tone }) {
  const t = TONE[tone] ?? TONE.neutral;
  return (
    <div
      className="mb-2.5 flex items-start gap-1.5 rounded-md px-2.5 py-1.5 text-[10.5px]"
      style={{ background: t.bg, color: t.fg }}
    >
      <lucide.Info className="mt-[1px] size-[11px] shrink-0" aria-hidden />
      <span>{children}</span>
    </div>
  );
}

export function Panel({
  children,
  title,
  note
}: {
  children?: React.ReactNode;
  title?: string;
  note?: string;
}) {
  return (
    <div className="mb-2.5 overflow-hidden rounded-lg border border-[var(--mk-border)] bg-[var(--mk-bg)]">
      {title ? (
        <div className="border-b border-[var(--mk-hairline)] bg-[var(--mk-subtle)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--mk-text)]">
          {title}
        </div>
      ) : null}
      <div className="p-3">
        {children}
        {note ? <p className="mt-2 mb-0 text-[10px] text-[var(--mk-dim)]">{note}</p> : null}
      </div>
    </div>
  );
}

/** Read-only key/value block — the "here are your credentials" panel. */
export function KV({ title, rows }: { title?: string; rows: [string, string][] }) {
  return (
    <div className="mb-2.5 overflow-hidden rounded-lg border border-[var(--mk-border)]">
      {title ? (
        <div className="border-b border-[var(--mk-hairline)] bg-[var(--mk-subtle)] px-3 py-1.5 text-[11.5px] font-semibold">
          {title}
        </div>
      ) : null}
      <dl className="m-0 divide-y divide-[var(--mk-hairline)]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-3 px-3 py-[7px]">
            <dt className="m-0 text-[10.5px] text-[var(--mk-dim)]">{k}</dt>
            <dd className="m-0 truncate font-mono text-[10.5px] text-[var(--mk-text)]">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Empty({ text, hint }: { text: string; hint?: string }) {
  return (
    <div className="rounded-lg border border-dashed border-[var(--mk-border)] px-3 py-6 text-center">
      <p className="m-0 text-[11px] font-medium text-[var(--mk-dim)]">{text}</p>
      {hint ? <p className="mt-0.5 mb-0 text-[10px] text-[var(--mk-faint)]">{hint}</p> : null}
    </div>
  );
}

export function Btn({
  children,
  primary,
  danger,
  ghost,
  icon
}: {
  children: React.ReactNode;
  primary?: boolean;
  danger?: boolean;
  ghost?: boolean;
  icon?: string;
}) {
  const cls = primary
    ? "border-[var(--mk-brand)] bg-[var(--mk-brand)] text-white"
    : danger
      ? "border-[#d92d20] bg-[#d92d20] text-white"
      : ghost
        ? "border-transparent bg-transparent text-[var(--mk-dim)]"
        : "border-[var(--mk-border)] bg-[var(--mk-bg)] text-[var(--mk-text)]";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-[4.5px] text-[10.5px] font-medium whitespace-nowrap ${cls}`}
      style={primary ? { boxShadow: "0 1px 2px rgba(16,24,40,.12)" } : undefined}
    >
      <Icon name={icon} className="size-[11px]" />
      {children}
    </span>
  );
}

export function Field({
  label,
  placeholder,
  value,
  hint,
  mono,
  width
}: {
  label?: string;
  placeholder?: string;
  value?: string;
  hint?: string;
  mono?: boolean;
  width?: number | string;
}) {
  return (
    <div className="mb-2.5 last:mb-0" style={{ maxWidth: width }}>
      {label ? (
        <div className="mb-[3px] text-[10.5px] font-medium text-[var(--mk-text)]">{label}</div>
      ) : null}
      <div
        className={`truncate rounded-md border border-[var(--mk-border)] bg-[var(--mk-input)] px-2.5 py-[5px] text-[10.5px] ${
          mono ? "font-mono" : ""
        } ${value ? "text-[var(--mk-text)]" : "text-[var(--mk-faint)]"}`}
      >
        {value ?? placeholder ?? ""}
      </div>
      {hint ? <div className="mt-[3px] text-[9.5px] text-[var(--mk-dim)]">{hint}</div> : null}
    </div>
  );
}

export function Check({
  label,
  checked,
  hint,
  radio
}: {
  label: string;
  checked?: boolean;
  hint?: string;
  radio?: boolean;
}) {
  return (
    <div className="mb-1.5 flex items-start gap-2 last:mb-0">
      <span
        className={`mt-[2px] flex size-[12.5px] shrink-0 items-center justify-center border ${
          radio ? "rounded-full" : "rounded-[3px]"
        } ${
          checked
            ? "border-[var(--mk-brand)] bg-[var(--mk-brand)]"
            : "border-[var(--mk-border)] bg-[var(--mk-input)]"
        }`}
      >
        {checked && !radio ? (
          <svg viewBox="0 0 12 12" className="size-[8.5px]" fill="none" aria-hidden>
            <path
              d="M2.5 6.2 4.8 8.5 9.5 3.8"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
        {checked && radio ? <i className="size-[4.5px] rounded-full bg-white" /> : null}
      </span>
      <span className="min-w-0">
        <span className="block text-[10.5px] text-[var(--mk-text)]">{label}</span>
        {hint ? <span className="block text-[9.5px] text-[var(--mk-dim)]">{hint}</span> : null}
      </span>
    </div>
  );
}

export type Cell = string | { t: string; sub?: string } | { pill: string; tone?: Tone };

function renderCell(c: Cell, first: boolean) {
  if (typeof c === "string") return c;
  if ("pill" in c) return <Pill tone={c.tone}>{c.pill}</Pill>;
  return (
    <span className="block">
      <span className={first ? "font-medium text-[var(--mk-text)]" : ""}>{c.t}</span>
      {c.sub ? (
        <span className="mt-[1px] block text-[9.5px] text-[var(--mk-faint)]">{c.sub}</span>
      ) : null}
    </span>
  );
}

export function Table({ head, rows }: { head: string[]; rows: Cell[][] }) {
  return (
    // Scrolls rather than clips: a five-column console table cannot fit a 375px
    // viewport, and a truncated key column is worse than a swipe.
    <div className="overflow-x-auto rounded-lg border border-[var(--mk-border)]">
      <table className="w-full border-collapse text-[10.5px]">
        <thead>
          <tr className="bg-[var(--mk-subtle)]">
            {head.map((h) => (
              <th
                key={h}
                className="border-b border-[var(--mk-hairline)] px-2.5 py-[5px] text-left text-[9.5px] font-semibold tracking-wide whitespace-nowrap text-[var(--mk-dim)] uppercase"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td
                  key={j}
                  className={`border-b border-[var(--mk-hairline)] px-2.5 py-[6px] align-middle last:border-b-0 ${
                    j === 0 ? "font-medium text-[var(--mk-text)]" : "text-[var(--mk-dim)]"
                  }`}
                >
                  {renderCell(c, j === 0)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Modal({
  children,
  title,
  actions
}: {
  children?: React.ReactNode;
  title?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[rgba(16,24,40,0.35)] p-4">
      <div
        className="w-full max-w-[310px] overflow-hidden rounded-lg border border-[var(--mk-border)] bg-[var(--mk-bg)]"
        style={{ boxShadow: "0 16px 40px -12px rgba(16,24,40,.35)" }}
      >
        {title ? (
          <div className="border-b border-[var(--mk-hairline)] px-3 py-2 text-[11.5px] font-semibold text-[var(--mk-text)]">
            {title}
          </div>
        ) : null}
        <div className="p-3">{children}</div>
        {actions ? (
          <div className="flex justify-end gap-2 border-t border-[var(--mk-hairline)] bg-[var(--mk-subtle)] px-3 py-2">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** A numbered callout pin, inline or floated over the frame. */
export function Pin({ n, at, label }: { n: number; at?: [number, number]; label?: string }) {
  const badge = (
    <span
      className="inline-flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#0f0f0f] font-mono text-[10.5px] font-bold text-white"
      style={{ boxShadow: "0 0 0 3px #fff200" }}
    >
      {n}
    </span>
  );
  if (!at) {
    return (
      <span className="inline-flex items-center gap-1.5 align-middle">
        {badge}
        {label ? <span className="text-[11px] font-semibold text-[#0f0f0f]">{label}</span> : null}
      </span>
    );
  }
  return (
    <span
      className="absolute z-10 flex items-center gap-1.5"
      style={{ left: `${at[0]}%`, top: `${at[1]}%`, transform: "translate(-50%,-50%)" }}
    >
      {badge}
      {label ? (
        <span className="rounded bg-[#7c3aed] px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-white">
          {label}
        </span>
      ) : null}
    </span>
  );
}

/** Violet focus ring marking the one thing to click. */
export function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="relative inline-block rounded-md"
      style={{ boxShadow: "0 0 0 2px #fb0df7, 0 0 0 6px rgba(251,13,247,0.16)" }}
    >
      {children}
    </span>
  );
}

export function Toolbar({ children }: { children: React.ReactNode }) {
  return <div className="mb-2.5 flex flex-wrap items-center gap-2">{children}</div>;
}
