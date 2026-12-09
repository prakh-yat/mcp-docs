"use client";

import * as React from "react";
import { Check, Copy, Loader2 } from "lucide-react";
import { markdownPath } from "@/lib/trademarks";

/**
 * Copies a clean Markdown rendering of the page to the clipboard.
 *
 * This audience wires an MCP gateway with a coding agent open in the next
 * window, and the console mockups on these pages are visual specs a model
 * cannot use. `/md/<slug>.md` is a prose version of the same procedure, so one
 * click hands the agent the steps, the exact fields Awwtomation asks for, the scopes
 * and the failure modes.
 */
export function CopyForAI({ slug }: { slug: string }) {
  const [state, setState] = React.useState<"idle" | "loading" | "done" | "error">("idle");
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    if (state === "loading") return;
    setState("loading");
    try {
      const res = await fetch(markdownPath(slug));
      if (!res.ok) throw new Error(String(res.status));
      await navigator.clipboard.writeText(await res.text());
      setState("done");
    } catch {
      setState("error");
    }
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  const label =
    state === "done"
      ? "Copied"
      : state === "error"
        ? "Copy failed"
        : state === "loading"
          ? "Copying"
          : "Copy for AI";

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy this page as Markdown for an AI agent"
      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-fog px-3 text-[12.5px] font-semibold text-ink/75 transition-colors hover:bg-yellow hover:text-ink"
    >
      {state === "loading" ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : state === "done" ? (
        <Check className="size-3.5 text-green" />
      ) : (
        <Copy className="size-3.5" />
      )}
      {label}
    </button>
  );
}
