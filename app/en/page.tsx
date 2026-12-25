import type { Metadata } from "next";
import Site from "@/components/Site";
import FaqJsonLd from "@/components/FaqJsonLd";

export const metadata: Metadata = {
  title: {
    template: "%s | Decoplast",
    default: "Decoplast · Drywall, ceilings and insulation in Málaga",
  },
  description:
    "Plasterboard installations in Málaga: continuous ceilings, partitions, wall linings, self-supporting walls, plastering and acoustic insulation. Apartments, warehouses, retail and large works. Fixed quotes and a survey first.",
  keywords: [
    "plasterboard Málaga",
    "drywall installation Málaga",
    "ceiling installation Málaga",
    "access ceiling Málaga",
    "plasterboard partitions Málaga",
    "wall lining Málaga",
    "self-supporting wall Málaga",
    "plastering Málaga",
    "acoustic insulation Málaga",
    "Decoplast",
  ],
  alternates: {
    canonical: "/en",
    languages: { es: "/", en: "/en" },
  },
  openGraph: {
    title: "Decoplast · Drywall, ceilings and insulation in Málaga",
    description:
      "Plasterboard installations in Málaga and province. Ceilings, partitions, linings, self-supporting walls, plastering and acoustic insulation for apartments, warehouses and retail units. Fixed quotes.",
    type: "website",
    locale: "en_GB",
    siteName: "Decoplast",
    url: "https://decoplast.es/en",
    images: [
      {
        url: "/brand/og-decoplast.png",
        width: 1200,
        height: 630,
        alt: "Decoplast - Drywall and insulation in Málaga",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Decoplast · Drywall, ceilings and insulation in Málaga",
    description:
      "Plasterboard installations in Málaga. Ceilings, partitions, linings, self-supporting walls, plastering and acoustic insulation. Fixed quotes and a survey first.",
    images: ["/brand/og-decoplast.png"],
  },
};

export default function Page() {
  return (
    <>
      <Site locale="en" />
      <FaqJsonLd locale="en" />
    </>
  );
}