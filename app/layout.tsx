import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FloatingButtons from "@/components/FloatingButtons";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pinnaclerofingmanchester.co.uk"),
  title: {
    default: "Pinnacle Roofing Manchester | Expert Roofers in Manchester",
    template: "%s | Pinnacle Roofing Manchester",
  },
  description:
    "Manchester's most trusted roofing company. Expert roof repairs, replacements, flat roofing, guttering & emergency callouts across Greater Manchester. NFRC registered. Free inspections.",
  keywords: [
    "roofing Manchester",
    "roofers Manchester",
    "roof repair Manchester",
    "emergency roofer Manchester",
    "flat roofing Manchester",
    "roof replacement Manchester",
    "NFRC roofer",
    "TrustMark roofer",
  ],
  authors: [{ name: "Pinnacle Roofing Manchester" }],
  creator: "Pinnacle Roofing Manchester",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.pinnacleroofingmanchester.co.uk",
    siteName: "Pinnacle Roofing Manchester",
    title: "Pinnacle Roofing Manchester | Expert Roofers in Manchester",
    description:
      "Manchester's most trusted roofing company. NFRC registered, fully insured, 10-year written guarantee on all work.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pinnacle Roofing Manchester",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pinnacle Roofing Manchester",
    description: "Expert roofers in Manchester. Free inspections, emergency callouts, 10-year guarantee.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.pinnacleroofingmanchester.co.uk",
  name: "Pinnacle Roofing Manchester",
  description:
    "Expert roofing services in Manchester and Greater Manchester. Roof repairs, replacements, flat roofing, guttering, fascias & emergency callouts.",
  url: "https://www.pinnacleroofingmanchester.co.uk",
  telephone: "0161 123 4567",
  email: "info@pinnacleroofingmanchester.co.uk",
  address: {
    "@type": "PostalAddress",
    streetAddress: "14 Trafford Industrial Estate",
    addressLocality: "Manchester",
    addressRegion: "Greater Manchester",
    postalCode: "M17 1JB",
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 53.4808,
    longitude: -2.2426,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "16:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "247",
    bestRating: "5",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Roofing Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Roof Repair" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Roof Replacement" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Flat Roofing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Emergency Roof Repair" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Guttering & Fascias" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Chimney Repair" } },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://www.pinnacleroofingmanchester.co.uk" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <FloatingButtons />
      </body>
    </html>
  );
}
