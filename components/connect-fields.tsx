import { getConnector } from "@/lib/connectors";
import { Asterisk } from "lucide-react";

/**
 * Renders the exact fields Awwtomation's connect dialog asks for, straight from the
 * provider descriptor. Docs pages never hand-write this table, so a field
 * renamed in the app cannot leave a stale instruction behind in the docs.
 */
export function ConnectFields({ slug }: { slug: string }) {
  const c = getConnector(slug);
  if (!c) return null;

  if (c.fields.length === 0) {
    return (
      <div className="not-prose my-5 rounded-2xl bg-fog p-4 text-sm text-ink/70">
        <strong className="text-ink">Nothing to paste.</strong> {c.name} connects
        in one click. Press{" "}
        <span className="font-medium text-ink">
          {c.connectButtonLabel ?? `Authorize with ${c.name}`}
        </span>
        , approve the access, and the connection is created for you.
      </div>
    );
  }

  return (
    <div className="not-prose my-5 overflow-x-auto">
      <table className="w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <th className="bg-fog px-4 py-2.5 text-left text-[12.5px] font-semibold text-mute first:rounded-l-xl last:rounded-r-xl">
              Field
            </th>
            <th className="bg-fog px-4 py-2.5 text-left text-[12.5px] font-semibold text-mute first:rounded-l-xl last:rounded-r-xl">
              What to enter
            </th>
          </tr>
        </thead>
        <tbody>
          {c.fields.map((f) => (
            <tr key={f.key} className="align-top">
              <td className="w-[30%] border-b border-fd-border px-4 py-3">
                <span className="inline-flex items-center gap-1 font-medium">
                  {f.label ?? f.key}
                  {f.required ? (
                    <Asterisk className="size-3 text-purple-ink" aria-label="required" />
                  ) : null}
                </span>
                <span className="mt-0.5 block font-mono text-[11.5px] text-ink/70">
                  {f.type === "display"
                    ? "preset"
                    : f.type === "scopes"
                      ? "checklist"
                      : f.type === "password"
                        ? "secret"
                        : f.type}
                </span>
              </td>
              <td className="border-b border-fd-border px-4 py-3 text-ink/70">
                {f.help ?? f.placeholder ?? "-"}
                {f.type === "password" ? (
                  <span className="mt-1 block text-[12px] text-ink/70/80">
                    Encrypted with AES-256-GCM on save and never shown again.
                  </span>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The callback/redirect URL a provider console must have registered. */
export function CallbackUrl({ slug }: { slug: string }) {
  const c = getConnector(slug);
  const path = c?.callbackPath ?? c?.redirect?.path;
  if (!c || !path) return null;

  return (
    <div className="not-prose my-5 rounded-2xl bg-purple-soft p-4">
      <div className="text-[13px] font-medium">{c.redirect?.label ?? "Callback URL"}</div>
      <code className="mt-2 block overflow-x-auto rounded-xl bg-white px-3 py-2 font-mono text-[13px] text-purple-ink">
        https://app.awwtomation.com{path}
      </code>
      {c.redirect?.help ? (
        <p className="mt-2 mb-0 text-[13px] text-ink/70">{c.redirect.help}</p>
      ) : null}
    </div>
  );
}

/** OAuth scopes Awwtomation requests, straight from the descriptor. */
export function Scopes({
  slug,
  notes
}: {
  slug: string;
  notes?: { scope: string; why: string }[];
}) {
  const c = getConnector(slug);
  if (!c?.scopes?.length) return null;
  const noteFor = new Map((notes ?? []).map((n) => [n.scope, n.why]));

  return (
    <div className="not-prose my-5 overflow-x-auto">
      <table className="w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <th className="bg-fog px-4 py-2.5 text-left text-[12.5px] font-semibold text-mute first:rounded-l-xl last:rounded-r-xl">
              Scope
            </th>
            <th className="bg-fog px-4 py-2.5 text-left text-[12.5px] font-semibold text-mute first:rounded-l-xl last:rounded-r-xl">
              Why Awwtomation asks for it
            </th>
          </tr>
        </thead>
        <tbody>
          {c.scopes.map((s) => (
            <tr key={s}>
              <td className="border-b border-fd-border px-4 py-2.5 align-top font-mono text-[12.5px] break-all text-purple-ink">
                {s}
              </td>
              <td className="border-b border-fd-border px-4 py-2.5 align-top text-ink/70">
                {noteFor.get(s) ?? "Required by the tools this connector exposes."}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The permission checklist a `type: "scopes"` field renders in the connect
 * dialog. Only Shopify uses one today: the user picks exactly which access
 * scopes to request, so the docs need to show what is on by default and what
 * each one unlocks.
 */
export function ScopePicker({ slug }: { slug: string }) {
  const c = getConnector(slug);
  const field = c?.fields.find((f) => f.type === "scopes");
  if (!c || !field?.options?.length) return null;

  const groups = new Map<string, typeof field.options>();
  for (const o of field.options) {
    const g = o.group ?? "Other";
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g)!.push(o);
  }

  const onByDefault = field.options.filter((o) => o.default).length;

  return (
    <div className="not-prose my-5">
      <p className="mb-3 text-sm text-ink/70">
        {c.name} grants exactly what you tick.{" "}
        <strong className="text-ink">
          {onByDefault} of {field.options.length}
        </strong>{" "}
        are on by default.
      </p>
      <div className="space-y-4">
        {[...groups.entries()].map(([group, options], i) => (
          <div key={group}>
            {/* A caption for the checkbox group, tied to its list, rather than
                a heading: an h4 here skipped a level under the page's h2, and
                an h3 picks up the prose heading size from global.css. */}
            <p
              id={`${slug}-scopes-${i}`}
              className="mb-1.5 text-[12px] font-semibold tracking-[0.07em] text-ink/70 uppercase"
            >
              {group}
            </p>
            <ul aria-labelledby={`${slug}-scopes-${i}`} className="space-y-1">
              {options.map((o) => (
                <li
                  key={o.value}
                  className="flex items-start gap-2.5 rounded-xl bg-fog px-3 py-2"
                >
                  <span
                    className={`mt-[3px] flex size-[14px] shrink-0 items-center justify-center rounded-[3px] border ${
                      o.default ? "border-ink bg-ink" : "border-ink/25 bg-white"
                    }`}
                    aria-hidden
                  >
                    {o.default ? (
                      <svg viewBox="0 0 12 12" className="size-2.5" fill="none">
                        <path
                          d="M2.5 6.2 4.8 8.5 9.5 3.8"
                          stroke="#fff"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : null}
                  </span>
                  <span className="min-w-0">
                    <code className="font-mono text-[12.5px] text-purple-ink">{o.value}</code>
                    {o.label ? <span className="ml-2 text-[13px]">{o.label}</span> : null}
                    {o.help ? (
                      <span className="mt-0.5 block text-[12.5px] text-ink/70">
                        {o.help}
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
