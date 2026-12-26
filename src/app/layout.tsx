import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { config, description, faqs, headlines } from "@/content/site";
import { revealScript } from "@/components/Reveal";
import { Nav } from "@/components/Nav";
import { ScrollFX } from "@/components/ScrollFX";
import { Footer } from "@/components/sections/Footer";
import { themeScript } from "@/components/ThemeToggle";
import { plain } from "@/lib/text";
import "lenis/dist/lenis.css";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const title = `${config.name}: ${plain(headlines[config.headline])}`;

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: { default: title, template: `%s · ${config.name}` },
  description,
  applicationName: config.name,
  keywords: [
    "AI agency",
    "AI agents",
    "AI voice agent",
    "AI receptionist",
    "WhatsApp AI agent",
    "AI customer service",
    "workflow automation",
    "AI automation agency",
    "custom AI solutions",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: config.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${config.siteUrl}/#org`,
      name: config.name,
      url: config.siteUrl,
      email: config.email,
      description,
      slogan: plain(headlines[config.headline]),
      knowsAbout: [
        "AI agents",
        "Conversational AI",
        "Workflow automation",
        "AI marketing and creative",
        "Custom AI solutions",
      ],
      ...(config.socials.length ? { sameAs: config.socials.map((s) => s.href) } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${config.siteUrl}/#website`,
      url: config.siteUrl,
      name: config.name,
      publisher: { "@id": `${config.siteUrl}/#org` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-bone focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <div className="frame">
          <Nav />
          {children}
          <Footer />
        </div>
        <ScrollFX />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
