import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

/**
 * The 404 status alone is enough for a well-behaved crawler, but soft-404
 * misclassification is common enough, and this page has real links on it,
 * that the directive is worth stating outright.
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/symbol.svg" alt="" width={48} height={48} className="mb-8 size-12" />
      <p className="m-0 rounded-full bg-yellow px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-ink uppercase">
        Error 404
      </p>
      <h1 className="mt-5 max-w-xl font-display text-[2.4rem] leading-[1.04] font-extrabold tracking-[-0.03em] text-ink">
        This page took a different route.
      </h1>
      <p className="mt-4 max-w-md text-[16.5px] leading-relaxed text-ink/70">
        It may have moved or been renamed. Pick up from the directory, or press{" "}
        <kbd className="rounded-md bg-fog px-1.5 py-0.5 font-mono text-[12.5px] text-ink">⌘K</kbd> to
        search the docs.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        <Link
          href="/docs/integrations"
          className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14.5px] font-bold text-white transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-[0_10px_22px_-14px_rgb(0_0_0/0.5)]"
        >
          Browse integrations
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
        <Link
          href="/docs"
          className="inline-flex h-11 items-center rounded-full px-5 text-[14.5px] font-bold text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)] transition-transform hover:-translate-y-px"
        >
          Docs home
        </Link>
      </div>
    </main>
  );
}
