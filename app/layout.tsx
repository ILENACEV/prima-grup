import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { absoluteUrl, siteConfig } from "@/lib/site";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Агро суровини — Свети Николе`,
    template: `%s | ${siteConfig.legalName}`,
  },
  description: siteConfig.description,
  keywords: [
    "везива за балирање",
    "мрежи за балирање",
    "Cotesi Македонија",
    "Novatex SuperNova",
    "Tama Ecobull",
    "PP вреќи",
    "агро суровини",
    "Свети Николе",
    "Прима Груп",
    "балирка",
    "сема за пченка",
    "сема за сончоглед",
  ],
  openGraph: {
    type: "website",
    locale: "mk_MK",
    url: siteConfig.url,
    siteName: siteConfig.legalName,
    title: `${siteConfig.name} | Агро суровини — Свети Николе`,
    description: siteConfig.description,
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: siteConfig.legalName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Агро суровини — Свети Николе`,
    description: siteConfig.shortDescription,
    images: [absoluteUrl("/twitter-image")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.legalName,
    url: siteConfig.url,
    telephone: siteConfig.phoneDisplay,
    image: absoluteUrl("/opengraph-image"),
    address: {
      "@type": "PostalAddress",
      ...siteConfig.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHours: siteConfig.workingHours,
    sameAs: [siteConfig.whatsappUrl],
  };

  return (
    <html lang="mk">
      <body className="flex flex-col min-h-screen">
        {/* Google Analytics */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Viber/WhatsApp floating button */}
        <a
          href={siteConfig.viberUrl}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#7360f2] hover:bg-[#5a49d6] text-white font-semibold px-4 py-3 rounded-2xl shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 text-sm"
          aria-label="Контактирај нè на Viber"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M11.4 0C5.64 0 1.36 4.2 1.36 9.96c0 3.12 1.32 5.76 3.48 7.68v3.84l3.6-1.8c.96.24 1.92.36 2.88.36 5.76 0 10.08-4.2 10.08-9.96S17.16 0 11.4 0zm1.08 13.44l-2.52-2.64-4.8 2.64 5.28-5.64 2.64 2.64 4.8-2.64-5.4 5.64z" />
          </svg>
          <span className="hidden sm:inline">Viber</span>
        </a>
      </body>
    </html>
  );
}
