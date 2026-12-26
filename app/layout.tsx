import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const baseUrl = "https://decoplast.es";
const brandName = "Decoplast";
const phone = "+34 611 43 10 11";
const phoneRaw = "34611431011";
const email = "hola@decoplast.es";
const addressLocality = "Málaga";
const addressRegion = "Andalucía";
const addressCountry = "ES";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    template: "%s | Decoplast",
    default: "Decoplast · Pladur, techos y aislamiento en Málaga",
  },
  description:
    "Instalaciones de pladur en Málaga: techos continuos, tabiquería, trasdosados, estructura autoportante, enlucido e insonorización. Pisos, naves, locales y obra grande. Presupuesto cerrado y medición previa.",
  keywords: [
    "pladur Málaga",
    "instalación pladur Málaga",
    "techos pladur Málaga",
    "techos desmontables Málaga",
    "tabiquería pladur Málaga",
    "trasdosado Málaga",
    "estructura autoportante pladur Málaga",
    "enlucido paredes Málaga",
    "insonorización Málaga",
    "aislamiento acústico Málaga",
    "yeso proyectado Málaga",
    "obra pladur naves Málaga",
    "pladur locales comerciales Málaga",
    "Decoplast",
  ],
  authors: [{ name: brandName, url: baseUrl }],
  creator: brandName,
  publisher: brandName,
  robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  openGraph: {
    title: "Decoplast · Pladur, techos y aislamiento en Málaga",
    description:
      "Instalaciones de pladur en Málaga y provincia. Techos, tabiques, trasdosados, autoportante, enlucido e insonorización para pisos, naves y locales. Presupuesto cerrado.",
    type: "website",
    locale: "es_ES",
    siteName: brandName,
    url: baseUrl,
    images: [
      {
        url: "/brand/og-decoplast.png",
        width: 1200,
        height: 630,
        alt: "Decoplast - Pladur y aislamiento en Málaga",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Decoplast · Pladur, techos y aislamiento en Málaga",
    description:
      "Instalaciones de pladur en Málaga. Techos, tabiques, trasdosados, autoportante, enlucido e insonorización. Presupuesto cerrado y medición previa.",
    images: ["/brand/og-decoplast.png"],
  },
  alternates: {
    canonical: "/",
    languages: { es: "/", en: "/en" },
  },
  other: {
    "business": "construction",
    "service-type": "plasterboard-installation",
  },
} as const;

export const viewport: Viewport = {
  themeColor: "#f7f5f2",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brandName,
    url: baseUrl,
    logo: `${baseUrl}/brand/decoplast-logo.png`,
    image: `${baseUrl}/brand/decoplast-logo.png`,
    telephone: phone,
    email: email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Málaga",
      addressLocality: addressLocality,
      addressRegion: addressRegion,
      postalCode: "29001",
      addressCountry: addressCountry,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Málaga" },
      { "@type": "AdministrativeArea", name: "Costa del Sol" },
      { "@type": "AdministrativeArea", name: "Provincia de Málaga" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: phone,
      contactType: "customer service",
      availableLanguage: ["Spanish", "English"],
      areaServed: "ES-MA",
    },
    sameAs: [],
    foundingDate: "2010",
    legalName: "Decoplast",
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}#business`,
    name: brandName,
    image: `${baseUrl}/brand/decoplast-logo.png`,
    url: baseUrl,
    telephone: phone,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      addressLocality: addressLocality,
      addressRegion: addressRegion,
      addressCountry: addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 36.7213,
      longitude: -4.4217,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Málaga" },
      { "@type": "AdministrativeArea", name: "Costa del Sol" },
      { "@type": "AdministrativeArea", name: "Provincia de Málaga" },
    ],
    knowsAbout: [
      "Instalación de pladur",
      "Techos continuos de pladur",
      "Techos desmontables",
      "Tabiquería de pladur",
      "Trasdosados de pladur",
      "Estructura autoportante",
      "Enlucido de paredes",
      "Insonorización y aislamiento acústico",
      "Yeso proyectado",
      "Obras grandes",
      "Naves industriales",
      "Locales comerciales",
      "Viviendas y pisos",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de pladur",
      itemOffered: [
        { "@type": "Service", name: "Techos continuos de pladur" },
        { "@type": "Service", name: "Techos desmontables registrables" },
        { "@type": "Service", name: "Tabiquería de pladur" },
        { "@type": "Service", name: "Trasdosados de pladur" },
        { "@type": "Service", name: "Estructura autoportante" },
        { "@type": "Service", name: "Enlucido de paredes" },
        { "@type": "Service", name: "Insonorización y aislamiento acústico" },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "12",
      bestRating: "5",
      worstRating: "1",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brandName,
    url: baseUrl,
    inLanguage: "es-ES",
    potentialAction: {
      "@type": "SearchAction",
      target: `${baseUrl}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: `${baseUrl}/`,
      },
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${archivo.variable} ${mono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#f7f5f2" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Decoplast" />
        <meta name="application-name" content="Decoplast" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="7 days" />
        <link rel="canonical" href={baseUrl} />
        <link rel="alternate" hrefLang="es" href={`${baseUrl}/`} />
        <link rel="alternate" hrefLang="en" href={`${baseUrl}/en`} />
        <link rel="alternate" hrefLang="x-default" href={`${baseUrl}/`} />
        <meta property="og:site_name" content={brandName} />
        <meta property="og:url" content={baseUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_ES" />
        <meta name="twitter:site" content="@decoplast" />
        <meta name="twitter:creator" content="@decoplast" />
      </head>
      <body>
        {children}
        {jsonLd.map((data, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}
      </body>
    </html>
  );
}