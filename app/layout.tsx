import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BRAND, PAGE_DESCRIPTION, PAGE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/" },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/",
    siteName: BRAND,
    type: "website",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#072a26" },
    { media: "(prefers-color-scheme: dark)", color: "#072a26" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Reveal CSS only applies under html.js — no-JS = fully visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        {/* Skip link: first element in body, visible on focus. */}
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        {/* Cookieless pageviews (Pixel §9, same as Waytopick).
            Records only once Web Analytics is enabled on the host;
            harmless locally. No other trackers. */}
        <Analytics />
      </body>
    </html>
  );
}
