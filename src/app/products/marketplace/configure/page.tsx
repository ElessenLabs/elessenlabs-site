import type { Metadata } from "next";

import MarketplaceConfigurator from "../../../../components/products/marketplace/MarketplaceConfigurator";

export const metadata: Metadata = {
  title: "Marketplace App Development Cost | Build & Price",
  description:
    "How much does it cost to build a marketplace app? Configure your own web, iOS and Android marketplace, choose features and calculate your estimated development and licensing costs.",
  alternates: {
    canonical:
      "https://www.elessenlabs.com/products/marketplace/configure",
  },
  openGraph: {
    title: "Build & Price Your Marketplace | Elessen Labs",
    description:
      "Configure your own branded marketplace and get transparent implementation and licensing estimates online.",
    url: "https://www.elessenlabs.com/products/marketplace/configure",
    siteName: "Elessen Labs",
    type: "website",
  },
};

export default async function ConfigureMarketplacePage({
  searchParams,
}: {
  searchParams: Promise<{
    intent?: string | string[];
  }>;
}) {
  const params = await searchParams;

  return (
    <MarketplaceConfigurator
      budgetIntent={params.intent === "budget"}
    />
  );
}