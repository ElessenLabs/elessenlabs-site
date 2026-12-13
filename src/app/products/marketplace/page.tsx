import type { Metadata } from "next";

import MarketplaceHero from "../../../components/products/marketplace/MarketplaceHero";
import IndustryShowcase from "../../../components/products/marketplace/IndustryShowcase";
import PlatformCapabilities from "../../../components/products/marketplace/PlatformCapabilities";
import PawzyCaseStudy from "../../../components/products/marketplace/PawzyCaseStudy";
import LicensingModel from "../../../components/products/marketplace/LicensingModel";
import MarketplaceFAQ from "../../../components/products/marketplace/MarketplaceFAQ";

export const metadata: Metadata = {
  title: "White-Label Marketplace Software & App Development",
  description:
    "Build your own branded service marketplace from $4,490 USD plus licensing. Web, iOS and Android options, configurable features and dedicated infrastructure.",

  alternates: {
    canonical: "https://www.elessenlabs.com/products/marketplace",
  },

  openGraph: {
    title: "Build Your Own Marketplace | Elessen Labs",
    description:
      "Launch your marketplace without building from scratch. White-label technology, modular features and transparent pricing.",
    url: "https://www.elessenlabs.com/products/marketplace",
    siteName: "Elessen Labs",
    type: "website",
  },
};

const marketplaceSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Elessen Labs Marketplace-as-a-Service",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  url: "https://www.elessenlabs.com/products/marketplace",
  description:
    "Configurable white-label service marketplace software with booking, payments, provider management, messaging, verification, community and rewards capabilities.",

  provider: {
    "@type": "Organization",
    name: "Elessen Labs",
    url: "https://www.elessenlabs.com",
  },

  featureList: [
    "White-label marketplace software",
    "Web, iOS and Android deployment",
    "Booking and scheduling",
    "Integrated payments",
    "Provider management",
    "Identity verification",
    "Messaging and communication",
    "Community and rewards",
    "Administration dashboard",
    "Dedicated infrastructure",
    "Licensed source code access",
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.elessenlabs.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Products",
      item: "https://www.elessenlabs.com/products",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Marketplace",
      item: "https://www.elessenlabs.com/products/marketplace",
    },
  ],
};

export default function MarketplacePage() {
  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(marketplaceSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <MarketplaceHero />
      <IndustryShowcase />
      <PlatformCapabilities />
      <PawzyCaseStudy />
      <LicensingModel />
      <MarketplaceFAQ />
    </div>
  );
}