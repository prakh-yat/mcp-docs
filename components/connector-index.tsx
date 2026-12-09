import Link from "next/link";
import { connectors, logoSrc } from "@/lib/connectors";
import { integrationPath } from "@/lib/trademarks";
import { getApproval } from "@/components/approval";

/**
 * A flat alphabetical list of every connector.
 *
 * The card grid is for browsing; this is for finding. It renders as plain text
 * in one column per letter group, so a browser's own Ctrl-F sweeps all 126
 * names in a single keystroke, which no filtered card grid can match.
 */
export function ConnectorIndex() {
  const groups = new Map<string, typeof connectors>();
  for (const c of [...connectors].sort((a, b) => a.name.localeCompare(b.name))) {
    const letter = /^[a-z]/i.test(c.name) ? c.name[0].toUpperCase() : "#";
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter)!.push(c);
  }
  const letters = [...groups.keys()];

  return (
    <div className="not-prose">
      <nav aria-label="Jump to letter" className="mb-6 flex flex-wrap gap-1">
        {letters.map((l) => (
          <a
            key={l}
            href={`#letter-${l}`}
            className="flex size-8 items-center justify-center rounded-full bg-fog font-mono text-[12px] font-semibold text-ink/75 transition-colors hover:bg-yellow hover:text-ink"
          >
            {l}
          </a>
        ))}
      </nav>

      {letters.map((l) => (
        <section key={l} id={`letter-${l}`} className="mb-7 scroll-mt-24">
          <h2 className="mb-2 font-display text-[1.35rem] font-extrabold tracking-[-0.02em] text-ink">
            {l}
          </h2>
          <ul className="grid list-none grid-cols-1 gap-x-6 gap-y-0.5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {groups.get(l)!.map((c) => (
              <li key={c.slug} className="m-0">
                <Link
                  href={integrationPath(c.slug)}
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[14px] text-ink transition-colors hover:bg-yellow"
                >
                  {logoSrc(c) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logoSrc(c)!}
                      alt=""
                      width={16}
                      height={16}
                      loading="lazy"
                      decoding="async"
                      className="size-4 shrink-0 rounded-[3px] object-contain"
                    />
                  ) : null}
                  <span className="truncate">{c.name}</span>
                  {getApproval(c.slug)?.required ? (
                    <span
                      className="ml-auto shrink-0 text-[11px] text-warn"
                      title="Needs vendor approval"
                    >
                      approval
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
