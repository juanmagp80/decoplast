import type { MetadataRoute } from "next";

const base = "https://decoplast.es";
const now = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/en",
    "/servicios",
    "/configurador",
    "/obras",
    "/empresas",
    "/contacto",
    "/faq",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "/" || path === "/en" ? 1 : 0.8,
    })),
  ];
}