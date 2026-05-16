import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://innovation-engines.psyverse.fun"),
  title: "Innovation Engines | 创新引擎 — The Institutions That Forged the Modern World",
  description:
    "A bilingual atlas of the thirteen institutions — Bell Labs, Xerox PARC, DARPA, Fairchild, Stanford, MIT, CMU, Berkeley, DEC, PayPal, Y Combinator, OpenAI, a16z — that produced an outsized share of modern technology. Profiles, timelines, lineage networks, lessons.",
  keywords: [
    "Bell Labs",
    "Xerox PARC",
    "DARPA",
    "Fairchild Semiconductor",
    "Y Combinator",
    "OpenAI",
    "PayPal Mafia",
    "Silicon Valley history",
    "innovation",
    "research labs",
    "贝尔实验室",
    "施乐 PARC",
    "硅谷",
    "创新引擎",
    "PayPal 黑帮",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Innovation Engines · 创新引擎 — The 13 Institutions That Forged the Modern World" }],
    title: "Innovation Engines · 创新引擎",
    description:
      "Thirteen institutions that forged the modern world. A bilingual atlas of Bell Labs, PARC, DARPA, Stanford, MIT, PayPal, YC, OpenAI and more.",
    url: "https://innovation-engines.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Innovation Engines · 创新引擎",
    description:
      "Thirteen institutions that forged the modern world. Profiles, lineages, lessons. Bilingual.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0a0a0f" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Innovation Engines",
              alternateName: "创新引擎",
              description:
                "A bilingual atlas of the thirteen institutions that forged the modern world.",
              url: "https://innovation-engines.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: {
                "@type": "Person",
                name: "Gewenbo",
                url: "https://psyverse.fun/",
              },
              publisher: {
                "@type": "Organization",
                name: "Psyverse",
                url: "https://psyverse.fun/",
              },
            }),
          }}
        />
      </head>
      <body>
        {children}
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
