import type { Metadata, Viewport } from "next";
import { Jost, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

// PLACEHOLDER — replace with the salon's real domain when the site goes live.
const siteUrl = "https://www.nikkybawasalon.com";

const title =
  "Nikky Bawa Ladies Salon | Best Ladies Salon in Bhopal — Hair, Beauty & Bridal Makeup";
const description =
  "Nikky Bawa Ladies Salon — Bhopal's trusted ladies beauty salon since 1982. Premium hair, skin, nail care & bridal makeup services at Roshanpura, Bhopal. Book your appointment on WhatsApp: +91 99814 15156.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Nikky Bawa Ladies Salon",
    "Ladies Salon in Bhopal",
    "Best Ladies Salon Bhopal",
    "Ladies Beauty Salon Roshanpura Bhopal",
    "Bridal Makeup Bhopal",
    "Hair Salon for Women Bhopal",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Nikky Bawa Ladies Salon",
    title,
    description,
    locale: "en_IN",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1376,
        height: 768,
        alt: "Nikky Bawa Ladies Salon — premium ladies salon in Roshanpura, Bhopal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#221d19",
  width: "device-width",
  initialScale: 1,
};

/* LocalBusiness / BeautySalon structured data for local SEO */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": `${siteUrl}/#salon`,
  name: "Nikky Bawa Ladies Salon",
  alternateName: "Nikky Bawa",
  description,
  url: siteUrl,
  telephone: "+919981415156",
  foundingDate: "1982",
  image: `${siteUrl}/images/hero.jpg`,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Betwa Apartment, Roshanpura Square, Roshanpura",
    addressLocality: "Bhopal",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Bhopal" },
  sameAs: ["https://www.instagram.com/nikkybawa_ladiessalon_bhopal/"],
  makesOffer: [
    "Haircut & Styling",
    "Hair Colour",
    "Keratin Treatment",
    "Hair Spa",
    "Facials",
    "Skin Care",
    "Waxing",
    "Threading",
    "Manicure",
    "Pedicure",
    "Nail Art",
    "Party Makeup",
    "Engagement Makeup",
    "Bridal Makeup",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jost.variable} overflow-x-hidden`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
