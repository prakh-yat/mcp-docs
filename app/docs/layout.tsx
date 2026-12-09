import { DocsLayout } from "fumadocs-ui/layouts/notebook";
import { baseOptions } from "@/app/layout.config";
import { source } from "@/lib/source";
import { SidebarFilter } from "@/components/sidebar-filter";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsLayout
      {...baseOptions}
      tree={source.pageTree}
      // Notebook puts the nav links in a top bar and gives the content column a
      // wider measure than the classic docs layout; the console mockups need it.
      nav={{ ...baseOptions.nav, mode: "top" }}
      sidebar={{
        // Keyed: Fumadocs places `banner` into a children array, and an
        // unkeyed element there trips React's list-key warning.
        banner: <SidebarFilter key="sidebar-filter" />,
        // 126 integration pages sit under one folder; collapsed by default keeps
        // the platform sections reachable without a long scroll.
        defaultOpenLevel: 0,
        collapsible: true
      }}
    >
      {children}
    </DocsLayout>
  );
}
