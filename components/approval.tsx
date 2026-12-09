import Link from "next/link";
import { Ban, ChevronDown, CircleCheck, CircleDollarSign, Clock, Hourglass } from "lucide-react";
import approvals from "@/lib/approvals.json";
import { getConnector } from "@/lib/connectors";
import { integrationPath } from "@/lib/trademarks";

/**
 * Some connectors cannot be used the moment you paste a credential: the vendor
 * has to approve a developer account, review an app, or grant a production
 * token first, and that can take days or weeks. That is a planning decision,
 * so it sits beside the page, in the right-hand rail, where it stays in view
 * for the whole walkthrough without pushing the steps down. Below 1280px the
 * rail is hidden and the same card renders inline under the header instead.
 */

export type Approval = {
  required: boolean;
  kind: string;
  summary: string | null;
  waitTime: string | null;
  cost: string | null;
  blocks: string | null;
  canStartMeanwhile: string | null;
  howToApply: string | null;
  gotchas: string[];
};

const MAP = approvals as Record<string, Approval>;

/**
 * Research returns richly qualified wait times ("Several weeks. Brand
 * verification alone is 2-3 business days; ..."). The detail belongs in the
 * expanded card; compact surfaces take the leading clause.
 */
function shortWait(wait: string | null, max = 34): string | null {
  if (!wait) return null;
  const first = wait.split(/(?<=[.;])\s/)[0].trim().replace(/[.;]$/, "");
  return first.length > max ? first.slice(0, max - 2).trimEnd() + "…" : first;
}

export function getApproval(slug: string): Approval | undefined {
  return MAP[slug];
}

export function needsApproval(slug: string): boolean {
  return Boolean(MAP[slug]?.required);
}

const KIND_LABEL: Record<string, string> = {
  "developer-token": "Developer token approval",
  "app-review": "App review",
  "developer-account": "Developer account approval",
  "scope-verification": "OAuth scope verification",
  "seller-approval": "Seller or marketplace approval",
  "partner-application": "Partner application",
  "paid-plan": "Paid plan required"
};

/**
 * The vendor-approval card. `rail` is the version in the right-hand column
 * beside "On this page"; `inline` is the narrow-screen fallback in the page
 * body. Both lead with the label, the wait and the cost, and keep the long
 * vendor detail behind a disclosure so the card never outgrows its column.
 */
export function ApprovalCard({
  slug,
  variant = "rail",
  className = ""
}: {
  slug: string;
  variant?: "rail" | "inline";
  className?: string;
}) {
  const a = getApproval(slug);
  if (!a?.required) return null;
  const connector = getConnector(slug);
  const name = connector?.name ?? slug;
  // A one-click connector signs in through Awwtomation's own vendor app, which
  // already passed the vendor's review. Plan and account requirements still
  // apply to everyone; an app review only applies to someone using their own.
  const ownAppOnly =
    Boolean(connector?.oneClickVia) &&
    ["app-review", "developer-account", "developer-token", "scope-verification", "partner-application"].includes(a.kind);
  const rail = variant === "rail";
  const wait = shortWait(a.waitTime, 64);
  const cost = shortWait(a.cost, 64);
  const hasMore = Boolean(a.blocks || a.canStartMeanwhile || a.howToApply || a.gotchas?.length);

  return (
    <aside
      aria-label={`${name} vendor approval`}
      className={`not-prose rounded-2xl bg-warn-soft text-ink ${rail ? "mb-7 p-4" : "mt-0 mb-9 p-5"} ${className}`}
    >
      <p className="m-0 flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-warn uppercase">
        <Hourglass className="size-3.5" aria-hidden="true" />
        {ownAppOnly ? "Only with your own app" : "Before you start"}
      </p>
      <p className={`mt-1.5 mb-0 font-semibold leading-snug ${rail ? "text-[14.5px]" : "text-[16px]"}`}>
        {ownAppOnly
          ? `One-click sign-in skips this. Your own ${name} app needs ${lower(KIND_LABEL[a.kind] ?? "vendor approval")}`
          : `${name} needs ${lower(KIND_LABEL[a.kind] ?? "vendor approval")}`}
      </p>
      {a.summary ? (
        <p
          className={`mt-1.5 mb-0 leading-relaxed text-ink/75 ${rail ? "line-clamp-4 text-[13px]" : "text-[14px]"}`}
          title={rail ? a.summary : undefined}
        >
          {a.summary}
        </p>
      ) : null}

      {wait || cost ? (
        <dl className={`m-0 mt-3 grid gap-1.5 ${rail ? "" : "sm:grid-cols-2"}`}>
          {wait ? <Chip icon={<Clock className="size-3.5" />} label="Typical wait" value={wait} /> : null}
          {cost ? (
            <Chip icon={<CircleDollarSign className="size-3.5" />} label="Cost" value={cost} />
          ) : null}
        </dl>
      ) : null}

      {hasMore ? (
        <details className="group mt-3">
          <summary className="flex cursor-pointer list-none items-center gap-1 text-[12.5px] font-semibold text-warn select-none [&::-webkit-details-marker]:hidden">
            Full requirements
            <ChevronDown
              className="size-3.5 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-3 space-y-3 text-[13px] leading-relaxed text-ink/80">
            {rail && a.summary ? <p className="m-0">{a.summary}</p> : null}
            {a.waitTime && a.waitTime !== wait ? (
              <Detail icon={<Clock className="size-3.5" />} label="Wait" value={a.waitTime} />
            ) : null}
            {a.cost && a.cost !== cost ? (
              <Detail icon={<CircleDollarSign className="size-3.5" />} label="Cost" value={a.cost} />
            ) : null}
            {a.blocks ? (
              <Detail icon={<Ban className="size-3.5" />} label="Blocked until approved" value={a.blocks} />
            ) : null}
            {a.canStartMeanwhile ? (
              <Detail
                icon={<CircleCheck className="size-3.5" />}
                label="Works meanwhile"
                value={a.canStartMeanwhile}
              />
            ) : null}
            {a.howToApply ? <Detail label="Where to apply" value={a.howToApply} /> : null}
            {a.gotchas?.length ? (
              <div>
                <p className="m-0 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-warn uppercase">
                  Watch out for
                </p>
                <ul className="mt-1.5 mb-0 list-disc space-y-1.5 pl-4 marker:text-warn/60">
                  {a.gotchas.map((g, i) => (
                    <li key={i}>{g}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </details>
      ) : null}
    </aside>
  );
}

function lower(label: string): string {
  return label.charAt(0).toLowerCase() + label.slice(1);
}

function Chip({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/80 px-3 py-2">
      <dt className="flex items-center gap-1 text-[11px] font-semibold tracking-[0.02em] text-warn">
        {icon}
        {label}
      </dt>
      <dd className="m-0 mt-0.5 text-[12.5px] font-medium leading-snug text-ink">{value}</dd>
    </div>
  );
}

function Detail({ icon, label, value }: { icon?: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <p className="m-0 flex items-center gap-1 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-warn uppercase">
        {icon}
        {label}
      </p>
      <p className="mt-1 mb-0">{value}</p>
    </div>
  );
}

/**
 * The pill names the kind of gate only. The wait and cost are qualified
 * sentences that read badly cut to pill length, and the rail card beside the
 * page carries them in full.
 */
function badgeLabel(a: Approval): string {
  return KIND_LABEL[a.kind] ?? "Vendor approval needed";
}

/** Compact pill for the page header and directory cards. */
export function ApprovalBadge({ slug }: { slug: string }) {
  const a = getApproval(slug);
  if (!a?.required) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-warn-soft px-2.5 py-1 text-[12.5px] font-medium text-warn">
      {a.kind === "paid-plan" ? (
        <CircleDollarSign className="size-3.5" />
      ) : (
        <Clock className="size-3.5" />
      )}
      {badgeLabel(a)}
    </span>
  );
}

/**
 * Overview table of every connector gated behind vendor approval, so someone
 * planning a rollout can see the long poles before committing to a timeline.
 */
export function ApprovalTable() {
  const rows = Object.entries(MAP)
    .filter(([, a]) => a.required)
    .sort((a, b) => rank(b[1].waitTime) - rank(a[1].waitTime));

  if (rows.length === 0) return null;

  return (
    <div className="not-prose my-6 overflow-x-auto">
      <table className="w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            {[
              ["Connector", "w-[16%]"],
              ["What needs approving", "w-[46%]"],
              ["Typical wait", "w-[20%]"],
              ["Cost", "w-[18%]"]
            ].map(([h, w]) => (
              <th
                key={h}
                className={`bg-fog px-4 py-2.5 text-left text-[12.5px] font-semibold whitespace-nowrap text-mute first:rounded-l-xl last:rounded-r-xl ${w}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([slug, a]) => (
            <tr key={slug} className="align-top">
              <td className="border-b border-fd-border px-4 py-3">
                {/* next/link, not a bare anchor: it prefetches like the rest
                    of the site and picks up the canonical trailing slash. */}
                <Link
                  href={integrationPath(slug)}
                  className="font-semibold whitespace-nowrap text-ink underline decoration-purple decoration-[1.5px] underline-offset-[3px] hover:bg-yellow"
                >
                  {getConnector(slug)?.name ?? slug}
                </Link>
              </td>
              <td className="border-b border-fd-border px-4 py-3 text-mute">
                <span className="font-medium whitespace-nowrap text-ink">{KIND_LABEL[a.kind] ?? a.kind}</span>
                {a.summary ? (
                  // Summaries run to a paragraph. Two lines here, full text on
                  // the connector's own page.
                  <span className="mt-0.5 line-clamp-2 text-[12.5px]" title={a.summary}>
                    {a.summary}
                  </span>
                ) : null}
              </td>
              <td className="border-b border-fd-border px-4 py-3 text-[13px]" title={a.waitTime ?? undefined}>
                {shortWait(a.waitTime) ?? "-"}
              </td>
              <td className="border-b border-fd-border px-4 py-3 text-mute" title={a.cost ?? undefined}>
                {shortWait(a.cost) ?? "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Rough ordering weight for a human wait-time string, so the longest poles sort
 * to the top. Deliberately crude: these are vendor-stated ranges like "2-6
 * weeks", not values worth parsing precisely.
 */
function rank(wait: string | null): number {
  if (!wait) return 0;
  const w = wait.toLowerCase();
  const n = parseInt(w.match(/\d+/)?.[0] ?? "1", 10);
  if (w.includes("month")) return n * 30;
  if (w.includes("week")) return n * 7;
  if (w.includes("day")) return n;
  if (w.includes("hour")) return 0.5;
  return 1;
}
