import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActions } from "@/components/floating-actions";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StoneScrollbar } from "@/components/stone-scrollbar";
import { asset } from "@/lib/asset";
import { display, hanken } from "@/lib/fonts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Sarvodaya — The Stone Company. Natural stone, New Delhi, since 1989",
    template: "%s — Sarvodaya, The Stone Company",
  },
  description: site.description,
  applicationName: "Sarvodaya",
  openGraph: {
    type: "website",
    siteName: "Sarvodaya — The Stone Company",
    locale: "en_IN",
    url: "/",
    images: [
      {
        url: asset("/og.png"),
        width: 1200,
        height: 630,
        alt: "Sarvodaya, The Stone Company. Natural stone, New Delhi, since 1989.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f1ea",
  width: "device-width",
  initialScale: 1,
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#organisation`,
  name: "Sarvodaya — The Stone Company",
  alternateName: ["Sarvodaya Marbles", "Sarvodaya Enterprises"],
  url: site.url,
  foundingDate: String(site.founded),
  description: site.description,
  telephone: "+91-11-26815440",
  email: site.emails[0].address,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: "IN",
  knowsAbout: [
    "Marble",
    "Granite",
    "Sandstone",
    "Limestone",
    "Slate",
    "Quartzite",
    "Pietra dura inlay",
    "Stone mosaic",
    "Stone installation",
    "Stone restoration",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${hanken.variable} ${display.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {/* Reveal-on-scroll content stays visible when scripts do not run. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1;translate:none}"}</style>
        </noscript>
        <a
          href="#main"
          className="btn btn-solid fixed start-4 top-4 z-50 -translate-y-24 focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <FloatingActions />
        <StoneScrollbar />
        <SmoothScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisation).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
