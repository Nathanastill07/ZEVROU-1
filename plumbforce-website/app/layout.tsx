import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PlumbForce W.A - Plumbing and Gas Experts in Joondalup",
  description:
    "Licensed plumbing, gasfitting and drainage services in Joondalup and northern suburbs. Local family-owned business with over 15 years experience in WA. Certified plumbers and gasfitters.",
  keywords: [
    "plumber Joondalup",
    "gasfitter Perth",
    "drainage services WA",
    "plumbing northern suburbs",
    "emergency plumber",
    "gas fitting Joondalup",
  ],
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://plumbforcewa.com.au",
    siteName: "PlumbForce W.A",
    title: "PlumbForce W.A - Plumbing and Gas Experts in Joondalup",
    description:
      "Licensed plumbing, gasfitting and drainage services in Joondalup and northern suburbs. Over 15 years experience in WA.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PlumbForce W.A - Professional Plumbing Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PlumbForce W.A - Plumbing and Gas Experts in Joondalup",
    description:
      "Licensed plumbing, gasfitting and drainage services in Joondalup. Over 15 years experience in WA.",
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: "PlumbForce W.A",
    url: "https://plumbforcewa.com.au",
    logo: "https://plumbforcewa.com.au/images/logo.png",
    image: "https://plumbforcewa.com.au/images/og-image.jpg",
    description:
      "Licensed plumbing, gasfitting and drainage services in Joondalup and northern suburbs of Perth, Western Australia.",
    telephone: "+61417912736",
    email: "UNSPECIFIED",
    address: {
      "@type": "PostalAddress",
      streetAddress: "UNSPECIFIED",
      addressLocality: "Joondalup",
      addressRegion: "WA",
      postalCode: "UNSPECIFIED",
      addressCountry: "AU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "UNSPECIFIED",
      longitude: "UNSPECIFIED",
    },
    areaServed: {
      "@type": "State",
      name: "Western Australia",
    },
    priceRange: "$$",
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "UNSPECIFIED - Licence Number",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "UNSPECIFIED",
      closes: "UNSPECIFIED",
    },
  };

  return (
    <html lang="en-AU">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
