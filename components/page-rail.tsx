import Link from "next/link";
import { ArrowUpRight, FileText, Scale } from "lucide-react";
import { ApprovalCard } from "@/components/approval";
import { getConnector } from "@/lib/connectors";
import { markdownPath } from "@/lib/trademarks";

/**
 * What sits in the right-hand rail of a page, around "On this page".
 *
 * The rail is otherwise empty space beside a 760px reading column, so the
 * notices that matter for the whole page live there: the vendor approval a
 * connector needs before it works, above the contents list, and the brand
 * owner's trademark notice plus the page's quick actions below it. The rail is
 * hidden under 1280px; `PageNotices` renders the same notices inline there.
 */

export function RailHeader({ slug }: { slug?: string }) {
  if (!slug) return null;
  return <ApprovalCard slug={slug} variant="rail" />;
}

export function RailFooter({ slug, notice }: { slug?: string; notice?: string | null }) {
  if (!slug && !notice) return null;
  const c = slug ? getConnector(slug) : undefined;
  return (
    <div className="not-prose mt-6 space-y-3 pb-6">
      {slug ? (
        <div className="rounded-2xl bg-fog p-4">
          <p className="m-0 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-mute uppercase">
            Ready to connect
          </p>
          <p className="mt-1.5 mb-3 text-[13px] leading-relaxed text-ink/75">
            Add {c?.name ?? "this connector"} from Connections in your Awwtomation workspace.
          </p>
          <div className="flex flex-col gap-1.5">
            <a
              href="https://app.awwtomation.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-semibold text-white transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:shadow-[0_10px_22px_-14px_rgb(0_0_0/0.5)]"
            >
              Open Awwtomation
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              href={markdownPath(slug)}
              prefetch={false}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-ink transition-colors hover:bg-yellow"
            >
              <FileText className="size-3.5" />
              Read as Markdown
            </Link>
          </div>
        </div>
      ) : null}
      {notice ? <TrademarkNotice notice={notice} /> : null}
    </div>
  );
}

function TrademarkNotice({ notice, className = "" }: { notice: string; className?: string }) {
  return (
    <p className={`m-0 flex gap-2 rounded-2xl bg-fog px-4 py-3 text-[12px] leading-relaxed text-mute ${className}`}>
      <Scale className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      <span>{notice}</span>
    </p>
  );
}

/** The rail's notices, inline, for screens too narrow to show the rail. */
export function InlineApproval({ slug }: { slug?: string }) {
  if (!slug) return null;
  return <ApprovalCard slug={slug} variant="inline" className="xl:hidden" />;
}

export function InlineTrademark({ notice }: { notice?: string | null }) {
  if (!notice) return null;
  return <TrademarkNotice notice={notice} className="not-prose mt-10 xl:hidden" />;
}
