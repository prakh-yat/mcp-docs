import type { ReactNode } from "react";
import { CircleAlert, CircleCheck, Info, Lightbulb, TriangleAlert } from "lucide-react";

/**
 * The docs' callout, in place of Fumadocs' outlined, shadowed card: a flat
 * tone surface, as every grouped surface on awwtomation.com is. The tone says
 * what kind of note it is; an outline would only repeat it.
 */
type Kind = "info" | "note" | "warn" | "warning" | "error" | "danger" | "success" | "idea" | "tip";

const TONES: Record<string, { bg: string; fg: string; icon: ReactNode; label: string }> = {
  info: { bg: "bg-sky-soft", fg: "text-[#0e6a78]", icon: <Info className="size-4" />, label: "Note" },
  warn: { bg: "bg-warn-soft", fg: "text-warn", icon: <TriangleAlert className="size-4" />, label: "Heads up" },
  error: { bg: "bg-danger-soft", fg: "text-danger", icon: <CircleAlert className="size-4" />, label: "Important" },
  success: { bg: "bg-green-soft", fg: "text-green", icon: <CircleCheck className="size-4" />, label: "Good to know" },
  idea: { bg: "bg-purple-soft", fg: "text-purple-ink", icon: <Lightbulb className="size-4" />, label: "Tip" }
};

const ALIAS: Record<Kind, keyof typeof TONES> = {
  info: "info",
  note: "info",
  warn: "warn",
  warning: "warn",
  error: "error",
  danger: "error",
  success: "success",
  idea: "idea",
  tip: "idea"
};

export function Callout({
  type = "info",
  title,
  icon,
  children
}: {
  type?: Kind;
  title?: ReactNode;
  icon?: ReactNode;
  children?: ReactNode;
}) {
  const tone = TONES[ALIAS[type] ?? "info"];
  return (
    <div className={`not-prose my-6 flex gap-3 rounded-2xl px-4 py-3.5 ${tone.bg}`} role="note">
      <span className={`mt-[3px] shrink-0 ${tone.fg}`} aria-hidden="true">
        {icon ?? tone.icon}
      </span>
      <div className="min-w-0 flex-1 text-[14.5px] leading-relaxed text-ink/85 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:decoration-purple [&_a]:decoration-[1.5px] [&_a]:underline-offset-[3px] hover:[&_a]:bg-yellow [&_code]:rounded-md [&_code]:bg-white/70 [&_code]:px-1 [&_code]:py-px [&_code]:text-[0.86em] [&_p]:m-0 [&_p+p]:mt-2 [&_strong]:text-ink [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        {title ? <p className="m-0 mb-0.5 font-semibold text-ink">{title}</p> : null}
        {children}
      </div>
    </div>
  );
}
