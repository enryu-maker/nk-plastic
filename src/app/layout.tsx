import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import factory from "@/assets/factory-actual.jpg";
import logo from "@/assets/logo.png";
import { SiteHeader, SiteFooter } from "@/components/chrome";
import { SITE, biz, products, jsonLd } from "@/lib/site";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans-face", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "NK Plastics | Recycled LDPE, HDPE & PP Granules, Ahilyanagar",
    template: "%s | NK Plastics",
  },
  description:
    "Recycled LDPE, HDPE & PP granules and PP, HDPE & ABS grinding from MIDC Supa, Ahilyanagar. We also buy industrial plastic scrap. Since 2005.",
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "NK Plastics",
    locale: "en_IN",
    type: "website",
    images: [{ url: factory.src, width: factory.width, height: factory.height, alt: "NK Plastics storage sheds, MIDC Supa" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE}/#business`,
  name: biz.name,
  description: "Recycled plastic granules (LDPE, HDPE, PP), plastic grinding and scrap trading.",
  url: SITE,
  logo: `${SITE}${logo.src}`,
  image: `${SITE}${factory.src}`,
  telephone: biz.phone,
  email: biz.email,
  foundingDate: String(biz.since),
  taxID: biz.gstin,
  address: {
    "@type": "PostalAddress",
    streetAddress: biz.street,
    addressLocality: biz.city,
    addressRegion: biz.region,
    postalCode: biz.pin,
    addressCountry: "IN",
  },
  hasMap: biz.mapUrl,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  areaServed: { "@type": "State", name: "Maharashtra" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Recycled plastic materials",
    itemListElement: products.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Product", name: p.name, url: `${SITE}/products/${p.slug}` },
    })),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${plexMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(business)} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-ink focus:p-3 focus:text-paper">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
