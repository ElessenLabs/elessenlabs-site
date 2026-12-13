import type { Metadata } from "next";

import MarketplaceConfigurator from "../../../../components/products/marketplace/MarketplaceConfigurator";

export const metadata: Metadata = {
  title: "Build & Price Your Marketplace",
  description:
    "Configure your own branded marketplace, select platforms and features, and calculate your estimated implementation and software licensing costs.",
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