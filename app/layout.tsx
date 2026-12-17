import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

// The variable font with its optical size axis (opsz 9 to 40); globals.css lets it follow the font size
// like Figma does. The weight axis comes with it; the theme only allows 400, 500 and 600.
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: "variable", axes: ["opsz"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE.name} · Product designer`, template: `%s · ${SITE.name}` },
  description: SITE.tagline,
  openGraph: { type: "website", siteName: SITE.name },
};

export const viewport: Viewport = { themeColor: "#FAF7F2" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body className="min-h-dvh bg-page font-sans text-ink">
        <a
          href="#main"
          className="sr-only z-50 rounded-pill bg-ink px-4 py-2 text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
