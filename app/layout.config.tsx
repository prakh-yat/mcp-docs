import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SidebarToggle } from "@/components/sidebar-toggle";

/**
 * Shared chrome for every layout. The mark is the same purple symbol the app
 * and awwtomation.com use; "Docs" sits beside it in the brand's mono caps so
 * the three properties read as one product without the docs pretending to be
 * the marketing site.
 */
export const baseOptions: BaseLayoutProps = {
  nav: {
    title: (
      <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap" data-brand="">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/symbol.svg" alt="" width={30} height={30} className="size-[30px]" />
        <span className="font-display text-[19px] font-extrabold tracking-[-0.03em] text-ink">
          Awwtomation
        </span>
        <span className="rounded-md bg-yellow px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-ink uppercase">
          Docs
        </span>
      </span>
    ),
    // Rendered immediately after the wordmark, on the same side as the sidebar
    // it controls.
    children: <SidebarToggle />,
    // The bare host only 308s to /docs/, so the wordmark links there directly
    // rather than putting a redirect behind the most-clicked link on every page.
    url: "/docs",
    transparentMode: "top"
  },
  links: [
    { text: "Quickstart", url: "/docs/get-started/quickstart" },
    { text: "Integrations", url: "/docs/integrations", active: "nested-url" },
    { text: "Clients", url: "/docs/clients/claude-desktop", active: "nested-url" },
    { text: "Concepts", url: "/docs/concepts/organizations-and-workspaces", active: "nested-url" },
    /**
     * The one action in the nav and the only link that leaves the docs, so it
     * is the only one drawn as a button: the ink pill awwtomation.com uses for
     * its primary action.
     */
    {
      type: "custom",
      children: (
        <Link
          href="https://app.awwtomation.com"
          target="_blank"
          rel="noreferrer"
          data-brand=""
          className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 whitespace-nowrap text-[13.5px] font-semibold text-white transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:shadow-[0_10px_22px_-14px_rgb(0_0_0/0.5)]"
        >
          Open the app
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )
    }
  ]
};
