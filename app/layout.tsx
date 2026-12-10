import "./global.css";
import type { Metadata, Viewport } from "next";
import { Archivo, Figtree, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { RootProvider } from "fumadocs-ui/provider/next";
import { SITE_URL, absoluteUrl } from "@/lib/urls";
import { JsonLd } from "@/components/json-ld";
import {
  BRAND,
  MARKETING_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  graph,
  organizationNode,
  softwareNode,
  websiteNode
} from "@/lib/seo";

// The awwtomation.com type stack: Archivo for titles, Figtree for reading,
// Geist Mono for anything typed or pasted.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["700", "800", "900"], display: "swap" });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const DEFAULT_TITLE = `${BRAND} Docs · Connect business tools to AI with MCP`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s · ${SITE_NAME}`
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: BRAND, url: MARKETING_URL }],
  creator: BRAND,
  publisher: BRAND,
  category: "technology",
  // Every page sets its own canonical; this is the fallback for routes that do
  // not (the redirecting root, error pages).
  alternates: { canonical: `${SITE_URL}/` },
  /**
   * Defaults are already index,follow. What matters here are the preview
   * limits. Without max-snippet:-1 Google truncates the excerpt it shows and,
   * more importantly for answer engines, the passage it is willing to quote.
   */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: `${SITE_URL}/`,
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION
    // og:image comes from app/opengraph-image.tsx via the file convention,
    // which stamps the absolute URL and a content hash for cache busting.
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png"
  },
  other: {
    // The plain-text site map answer engines look for, advertised the same way
    // a feed would be so a crawler finds it without guessing the path.
    "llms-txt": absoluteUrl("/llms.txt")
  }
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${figtree.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Answer engines and agent tooling look for these two by link relation
            rather than by path. Cheap to emit, and it removes the guesswork. */}
        <link rel="alternate" type="text/plain" href={absoluteUrl("/llms.txt")} title="llms.txt" />
        <link
          rel="alternate"
          type="text/plain"
          href={absoluteUrl("/llms-full.txt")}
          title="llms-full.txt"
        />
        <link rel="sitemap" type="application/xml" href={absoluteUrl("/sitemap.xml")} />
      </head>
      <body className="flex min-h-screen flex-col">
        {/* Site-wide identity. Page-level graphs reference these @ids rather
            than restating the organisation on every page. */}
        <JsonLd json={graph([organizationNode(), websiteNode(), softwareNode()])} />
        {/* Light-only site, matching the Awwtomation app and awwtomation.com. forcedTheme
            pins the class so the switcher can never render a dark surface. */}
        {/* The search client defaults to /api/search, which trailingSlash 308s
            to /api/search/ on every keystroke's query. Asking for the slashed
            form directly saves that round trip. */}
        <RootProvider
          theme={{ forcedTheme: "light", defaultTheme: "light", enabled: false }}
          search={{ options: { api: "/api/search/" } }}
        >
          {children}
        </RootProvider>
        <Script id="tawk-chat-widget" strategy="lazyOnload">{`
          window.Tawk_API = window.Tawk_API || {};
          window.Tawk_LoadStart = new Date();
          const tawkScript = document.createElement("script");
          tawkScript.async = true;
          tawkScript.src = "https://embed.tawk.to/6b1a87bf0ada1a43cb42ea56/1k9fq4hff";
          tawkScript.charset = "UTF-8";
          tawkScript.crossOrigin = "anonymous";
          document.head.appendChild(tawkScript);
        `}</Script>
      </body>
    </html>
  );
}
