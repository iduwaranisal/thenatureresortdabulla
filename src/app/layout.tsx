import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/data/site";

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/fraunces-latin-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const manrope = localFont({
  src: [{ path: "./fonts/manrope-latin-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thenatureresort.lk"),
  title: {
    default: "The Nature Resort — A Garden Retreat in Dambulla, Sri Lanka",
    template: "%s · The Nature Resort, Dambulla",
  },
  description: site.description,
  keywords: [
    "The Nature Resort Dambulla",
    "Dambulla hotel",
    "Sigiriya accommodation",
    "Sri Lanka garden resort",
    "Dambulla cave temple hotel",
    "family run homestay Dambulla",
    "Cultural Triangle Sri Lanka",
  ],
  authors: [{ name: "The Nature Resort" }],
  creator: "The Nature Resort",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "The Nature Resort",
    title: "The Nature Resort — A Garden Retreat in Dambulla, Sri Lanka",
    description:
      "A family-run garden retreat in Dambulla — garden rooms, home-cooked breakfast and the Cultural Triangle at your door.",
    images: [
      {
        url: "/images/046_717026910.jpg",
        width: 1280,
        height: 720,
        alt: "The lush courtyard garden at The Nature Resort, Dambulla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Nature Resort — Dambulla, Sri Lanka",
    description:
      "Garden rooms, home-cooked breakfast and slow days in the heart of the Cultural Triangle.",
    images: ["/images/046_717026910.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#173B2C",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: site.name,
  description: site.description,
  url: "https://thenatureresort.lk",
  telephone: site.phone,
  email: site.email,
  image: [
    "https://thenatureresort.lk/images/046_717026910.jpg",
    "https://thenatureresort.lk/images/100_717027427.jpg",
    "https://thenatureresort.lk/images/097_717027401.jpg",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Aluthwaththa",
    addressLocality: "Dambulla",
    postalCode: "21100",
    addressRegion: "Matale District",
    addressCountry: "LK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.coordinates.lat,
    longitude: site.coordinates.lng,
  },
  checkinTime: "12:00",
  checkoutTime: "10:00",
  priceRange: "LKR 7,819+",
  currenciesAccepted: "LKR",
  paymentAccepted: "Cash, Credit Card",
  petsAllowed: true,
  numberOfRooms: 3,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating,
    bestRating: 10,
    reviewCount: site.reviewCount,
  },
  amenityFeature: [
    "Free parking",
    "Free breakfast",
    "Garden",
    "Terrace",
    "Airport shuttle",
    "Bicycle rental",
    "Room service",
    "24-hour front desk",
    "Pet friendly",
    "Non-smoking rooms",
  ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-ink antialiased">
        <div id="top" />
        <a
          href="#main"
          className="sr-only z-[120] rounded-full bg-forest px-5 py-3 text-sm text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
