import { ChevronDown, CircleHelp } from "lucide-react";

/** Problem / cause / fix accordion at the foot of an integration page. */
export function Troubleshooting({
  items
}: {
  items: { problem: string; cause: string; fix: string }[];
}) {
  if (!items?.length) return null;
  return (
    <div className="not-prose my-5 space-y-2">
      {items.map((t, i) => (
        <details
          key={i}
          className="group rounded-2xl bg-fog transition-colors open:bg-white open:shadow-[inset_0_0_0_1px_rgb(15_15_15/0.08)]"
        >
          <summary className="flex cursor-pointer list-none items-center gap-2.5 px-4 py-3.5 text-[14.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <CircleHelp className="size-4 shrink-0 text-purple" aria-hidden="true" />
            <span className="min-w-0 flex-1">{t.problem}</span>
            <ChevronDown
              className="size-4 shrink-0 text-mute transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="space-y-2.5 px-4 pb-4 pl-[2.6rem] text-[14px] leading-relaxed text-ink/75">
            <p className="m-0">
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-mute uppercase">Why</span>
              <br />
              {t.cause}
            </p>
            <p className="m-0">
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-green uppercase">Fix</span>
              <br />
              {t.fix}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}

/** Compact key/value strip for reference facts (base URL, rate limits, time). */
export function FactRow({ items }: { items: { label: string; value: string }[] }) {
  if (!items?.length) return null;
  return (
    <dl className="not-prose my-6 grid gap-2 sm:grid-cols-2">
      {items.map((f, i) => (
        <div
          key={i}
          // An odd item count would leave the last tile alone in its row with
          // a gap beside it. Span it instead.
          className={`rounded-2xl bg-fog px-4 py-3 ${
            items.length % 2 === 1 && i === items.length - 1 ? "sm:col-span-2" : ""
          }`}
        >
          <dt className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-mute uppercase">
            {f.label}
          </dt>
          {/* Short technical values (a base URL, a duration) read better in mono;
              a paragraph of rate-limit prose does not. Switch on length. */}
          <dd
            className={`m-0 mt-1 break-words ${
              f.value.length > 48 ? "text-[13.5px] leading-relaxed text-ink/80" : "font-mono text-[13.5px] text-ink"
            }`}
          >
            {f.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
