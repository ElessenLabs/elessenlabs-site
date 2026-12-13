import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.elessenlabs.com";

  return [
    {
      url: baseUrl,
    },
    {
      url: `${baseUrl}/products`,
    },
    {
      url: `${baseUrl}/products/marketplace`,
    },
    {
      url: `${baseUrl}/products/marketplace/configure`,
    },
    {
      url: `${baseUrl}/experience`,
    },
    {
      url: `${baseUrl}/how-we-help`,
    },
    {
      url: `${baseUrl}/readiness`,
    },
  ];
}