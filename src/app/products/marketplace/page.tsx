import type { Metadata } from "next";

import MarketplaceHero from "../../../components/products/marketplace/MarketplaceHero";
import IndustryShowcase from "../../../components/products/marketplace/IndustryShowcase";
import PlatformCapabilities from "../../../components/products/marketplace/PlatformCapabilities";
import PawzyCaseStudy from "../../../components/products/marketplace/PawzyCaseStudy";
import LicensingModel from "../../../components/products/marketplace/LicensingModel";
import MarketplaceFAQ from "../../../components/products/marketplace/MarketplaceFAQ";

export const metadata: Metadata = {
  title: "Marketplace-as-a-Service",
  description:
    "Build your own branded service marketplace with transparent pricing, configurable features, source code access and client-owned infrastructure from Elessen Labs.",
};

export default function MarketplacePage() {
  return (
    <div className="bg-background">
      <MarketplaceHero />
      <IndustryShowcase />
      <PlatformCapabilities />
      <PawzyCaseStudy />
      <LicensingModel />
      <MarketplaceFAQ />
    </div>
  );
}