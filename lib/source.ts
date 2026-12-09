import { docs } from "@/.source/server";
import { loader } from "fumadocs-core/source";
import { createElement } from "react";
import * as lucide from "lucide-react";

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
  /** Frontmatter `icon:` is a lucide icon name. Connector pages have none: the sidebar shows no logos. */
  icon(name) {
    if (!name) return;
    const Icon = (lucide as unknown as Record<string, lucide.LucideIcon>)[name];
    return Icon ? createElement(Icon) : undefined;
  }
});
