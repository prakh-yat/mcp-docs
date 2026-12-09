"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

/**
 * Type-to-filter over the rendered sidebar tree.
 *
 * Different intent from ⌘K: the palette means "take me somewhere", this means
 * "show me which of the 126 match 'desk'" without leaving the list you were
 * already scanning.
 *
 * It filters the DOM Fumadocs renders rather than forking its page-tree
 * renderer, because that tree is a server component whose markup is not a
 * public API. Two things make that reliable:
 *
 *  - Expanding a collapsed folder makes Fumadocs re-render the branch, which
 *    discards any inline style we set. A MutationObserver re-applies the filter
 *    after every such change, and is disconnected while we write so our own
 *    edits cannot retrigger it.
 *  - Folders are expanded once when a query first becomes non-empty, not on
 *    every keystroke, so typing does not fight the collapse animation.
 */
export function SidebarFilter() {
  const [q, setQ] = React.useState("");
  const [count, setCount] = React.useState<number | null>(null);
  const queryRef = React.useRef("");
  const expandedRef = React.useRef(false);

  queryRef.current = q;

  React.useEffect(() => {
    const root = document.getElementById("nd-sidebar");
    if (!root) return;

    let observer: MutationObserver | null = null;

    /** Hide rows that do not match, plus any separator left with nothing under it. */
    function apply() {
      const needle = queryRef.current.trim().toLowerCase();
      const links = Array.from(root!.querySelectorAll<HTMLElement>("a[href]"));
      // Separators are the text nodes between groups: no link of their own.
      const headings = Array.from(
        root!.querySelectorAll<HTMLElement>("p, h3, [data-separator]")
      ).filter((el) => !el.querySelector("a") && (el.textContent ?? "").trim() !== "");

      if (!needle) {
        for (const el of [...links, ...headings]) el.style.removeProperty("display");
        setCount(null);
        return;
      }

      let matches = 0;
      for (const a of links) {
        const hit = (a.textContent ?? "").toLowerCase().includes(needle);
        a.style.display = hit ? "" : "none";
        if (hit) matches++;
      }

      for (const h of headings) {
        let sib = h.nextElementSibling as HTMLElement | null;
        let visible = false;
        while (sib && !headings.includes(sib)) {
          const inner = sib.matches("a[href]")
            ? [sib]
            : Array.from(sib.querySelectorAll<HTMLElement>("a[href]"));
          if (inner.some((a) => a.style.display !== "none")) {
            visible = true;
            break;
          }
          sib = sib.nextElementSibling as HTMLElement | null;
        }
        h.style.display = visible ? "" : "none";
      }

      setCount(matches);
    }

    /** Write to the DOM without our own mutations retriggering the observer. */
    function applyGuarded() {
      observer?.disconnect();
      apply();
      observer?.observe(root!, { childList: true, subtree: true });
    }

    const needle = q.trim();

    // Expand collapsed branches once per query session, so matches buried in a
    // closed folder are actually reachable.
    if (needle && !expandedRef.current) {
      expandedRef.current = true;
      root
        .querySelectorAll<HTMLElement>('button[data-state="closed"], [data-state="closed"] > button')
        .forEach((b) => (b as HTMLButtonElement).click());
    } else if (!needle) {
      expandedRef.current = false;
    }

    observer = new MutationObserver(() => applyGuarded());
    applyGuarded();

    return () => observer?.disconnect();
  }, [q]);

  return (
    <div className="px-1 pb-1">
      <label className="relative block">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-mute" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter pages…"
          aria-label="Filter sidebar pages"
          className="h-9 w-full rounded-full bg-white pr-8 pl-8 text-[13.5px] text-ink shadow-[inset_0_0_0_1px_rgb(15_15_15/0.08)] outline-none placeholder:text-mute focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
        />
        {q ? (
          <button
            type="button"
            onClick={() => setQ("")}
            aria-label="Clear filter"
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-1 text-mute hover:bg-fog hover:text-ink"
          >
            <X className="size-3" />
          </button>
        ) : null}
      </label>
      {count !== null ? (
        <p className="mt-1.5 mb-0 px-2 text-[11.5px] text-mute">
          {count === 0 ? "No pages match" : `${count} page${count === 1 ? "" : "s"}`}
        </p>
      ) : null}
    </div>
  );
}
