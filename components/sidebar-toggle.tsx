"use client";

import { SidebarCollapseTrigger } from "fumadocs-ui/layouts/notebook/slots/sidebar";
import { PanelLeft } from "lucide-react";

/**
 * Collapse/expand control for the sidebar, rendered on the left of the header.
 *
 * Fumadocs' notebook layout puts its own trigger in the header's right-hand
 * action group when `nav.mode` is `top`, which leaves the control for the
 * left-hand sidebar sitting a full viewport away from the thing it moves. This
 * one is injected through `nav.children` so it lands beside the wordmark,
 * directly above the panel it toggles; the built-in one is hidden in
 * global.css by the absence of the marker attribute below.
 */
export function SidebarToggle() {
  return (
    <SidebarCollapseTrigger
      data-sidebar-toggle=""
      className="ms-1 hidden size-8 items-center justify-center rounded-lg text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground md:inline-flex"
    >
      <PanelLeft className="size-4.5" />
    </SidebarCollapseTrigger>
  );
}
