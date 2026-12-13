// Elessen Labs — Marketplace Build & Price
// All prices are in USD.

export const currency = "USD";

export const baseMarketplace = {
  name: "Marketplace essentials",
  setupPrice: 2995,
  features: [
    "White-label branding",
    "Customer and provider registration",
    "Account and profile management",
    "Service categories",
    "Location-based search",
    "Provider profiles and rates",
    "Booking and scheduling",
    "Booking history",
    "Administration dashboard",
    "Basic analytics",
    "Dedicated source code repository",
    "Standard deployment and testing",
  ],
};

export const industries = [
  "Home Services",
  "Beauty & Wellness",
  "Fitness & Sports",
  "Education",
  "Automotive",
  "Professional Services",
  "Events & Experiences",
  "Property Services",
  "Other",
];

// PLATFORM OPTIONS

export const platforms = [
  {
    id: "web",
    name: "Web marketplace",
    description: "Responsive browser-based marketplace.",
    setupPrice: 1495,
    channels: ["web"],
  },
  {
    id: "ios",
    name: "iOS application",
    description: "Branded iPhone application.",
    setupPrice: 1495,
    channels: ["ios"],
  },
  {
    id: "android",
    name: "Android application",
    description: "Branded Android application.",
    setupPrice: 1495,
    channels: ["android"],
  },
  {
    id: "mobile",
    name: "iOS + Android",
    description: "Both mobile applications.",
    setupPrice: 2495,
    channels: ["ios", "android"],
    savings: 495,
  },
  {
    id: "web-ios",
    name: "Web + iOS",
    description: "Web marketplace and iPhone application.",
    setupPrice: 2495,
    channels: ["web", "ios"],
    savings: 495,
  },
  {
    id: "web-android",
    name: "Web + Android",
    description: "Web marketplace and Android application.",
    setupPrice: 2495,
    channels: ["web", "android"],
    savings: 495,
  },
  {
    id: "all",
    name: "Web + iOS + Android",
    description: "Complete cross-platform marketplace.",
    setupPrice: 3495,
    channels: ["web", "ios", "android"],
    savings: 990,
  },
];

// FEATURE TYPES

export type MarketplaceModule = {
  id: string;
  name: string;
  description: string;
  setupPrice: number;
  dependencies?: string[];
  mobileRequired?: boolean;
};

export type MarketplaceModuleGroup = {
  id: string;
  name: string;
  description: string;
  modules: MarketplaceModule[];
};

// OPTIONAL FEATURES

export const moduleGroups: MarketplaceModuleGroup[] = [
  {
    id: "payments",
    name: "Payments & revenue",
    description:
      "Accept payments and manage marketplace revenue.",
    modules: [
      {
        id: "payments",
        name: "Integrated payments",
        description:
          "Accept customer payments through your own payment gateway.",
        setupPrice: 595,
      },
      {
        id: "commissions",
        name: "Platform commissions",
        description:
          "Configure customer and provider service fees.",
        setupPrice: 395,
        dependencies: ["payments"],
      },
      {
        id: "payouts",
        name: "Provider payout management",
        description:
          "Manage payments to your service providers.",
        setupPrice: 595,
        dependencies: ["payments"],
      },
      {
        id: "discounts",
        name: "Promotional codes & discounts",
        description:
          "Create promotional offers and booking discounts.",
        setupPrice: 295,
        dependencies: ["payments"],
      },
    ],
  },
  {
    id: "communication",
    name: "Communication",
    description:
      "Connect customers and service providers.",
    modules: [
      {
        id: "messaging",
        name: "In-app messaging",
        description:
          "Direct messaging between marketplace users.",
        setupPrice: 495,
      },
      {
        id: "voice",
        name: "Voice calling",
        description:
          "Voice communication between marketplace users.",
        setupPrice: 395,
        dependencies: ["messaging"],
      },
      {
        id: "video",
        name: "Video calling",
        description:
          "Integrated video communication.",
        setupPrice: 595,
        dependencies: ["messaging"],
      },
      {
        id: "notifications",
        name: "Push notifications",
        description:
          "Mobile booking reminders, alerts and announcements.",
        setupPrice: 295,
        mobileRequired: true,
      },
      {
        id: "emails",
        name: "Automated lifecycle emails",
        description:
          "Automated customer and provider email communications.",
        setupPrice: 395,
      },
    ],
  },
  {
    id: "trust",
    name: "Trust & safety",
    description:
      "Build trust and manage service provider quality.",
    modules: [
      {
        id: "verification",
        name: "Identity & selfie verification",
        description:
          "Provider identity verification workflows.",
        setupPrice: 595,
      },
      {
        id: "reviews",
        name: "Ratings & reviews",
        description:
          "Customer feedback and provider ratings.",
        setupPrice: 295,
      },
      {
        id: "training",
        name: "Provider training & assessments",
        description:
          "Onboarding tutorials, training and knowledge assessments.",
        setupPrice: 695,
      },
      {
        id: "certifications",
        name: "Certification & insurance documents",
        description:
          "Collect and manage provider qualifications and documents.",
        setupPrice: 395,
      },
      {
        id: "moderation",
        name: "Content moderation tools",
        description:
          "Review and manage user-generated content.",
        setupPrice: 395,
      },
    ],
  },
  {
    id: "community",
    name: "Community & social",
    description:
      "Create an engaged community around your marketplace.",
    modules: [
      {
        id: "community",
        name: "Community feed",
        description:
          "User posts, discussions and community engagement.",
        setupPrice: 995,
      },
      {
        id: "local-content",
        name: "Location-based community content",
        description:
          "Organise community content by city or location.",
        setupPrice: 495,
        dependencies: ["community"],
      },
      {
        id: "short-video",
        name: "Short-form video feed",
        description:
          "Publish and discover short-form community videos.",
        setupPrice: 795,
        dependencies: ["community"],
      },
      {
        id: "streaming",
        name: "Live streaming",
        description:
          "Real-time video broadcasting within your community.",
        setupPrice: 995,
        dependencies: ["community"],
      },
    ],
  },
  {
    id: "growth",
    name: "Gamification & growth",
    description:
      "Reward participation and encourage repeat usage.",
    modules: [
      {
        id: "wallet",
        name: "Points & rewards wallet",
        description:
          "A virtual rewards wallet for earning and managing points.",
        setupPrice: 795,
      },
      {
        id: "badges",
        name: "Achievements & badges",
        description:
          "Recognise milestones and user achievements.",
        setupPrice: 395,
      },
      {
        id: "redemption",
        name: "Rewards redemption",
        description:
          "Allow users to redeem earned rewards.",
        setupPrice: 495,
        dependencies: ["wallet"],
      },
      {
        id: "boosts",
        name: "Provider visibility boosts",
        description:
          "Allow providers to increase their marketplace visibility.",
        setupPrice: 495,
        dependencies: ["wallet"],
      },
      {
        id: "referrals",
        name: "Referral programme",
        description:
          "Track referrals and reward customer acquisition.",
        setupPrice: 395,
      },
      {
        id: "ambassadors",
        name: "Ambassador programme",
        description:
          "Ambassador dashboards, referral links and performance tracking.",
        setupPrice: 795,
        dependencies: ["referrals"],
      },
      {
        id: "partners",
        name: "Partner hub",
        description:
          "Partner onboarding, referral tracking and management.",
        setupPrice: 995,
      },
    ],
  },
  {
    id: "operations",
    name: "Business intelligence & operations",
    description:
      "Manage and understand marketplace performance.",
    modules: [
      {
        id: "analytics",
        name: "Advanced analytics",
        description:
          "Extended marketplace reporting and performance insights.",
        setupPrice: 495,
      },
      {
        id: "lifecycle",
        name: "Customer lifecycle management",
        description:
          "Manage customer and provider engagement journeys.",
        setupPrice: 595,
        dependencies: ["emails"],
      },
      {
        id: "permissions",
        name: "Advanced admin permissions",
        description:
          "Role-based administration and access controls.",
        setupPrice: 395,
      },
    ],
  },
];

// LICENSING TIERS

export const licensingTiers = [
  {
    id: "essential",
    name: "Essential",
    maxModules: 5,
    monthlyPrice: 199,
  },
  {
    id: "growth",
    name: "Growth",
    maxModules: 12,
    monthlyPrice: 349,
  },
  {
    id: "advanced",
    name: "Advanced",
    maxModules: 20,
    monthlyPrice: 499,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    maxModules: Infinity,
    monthlyPrice: 699,
  },
];

export const licensingOptions = [
  {
    id: "managed",
    name: "Managed licensing",
    description:
      "Ongoing software licensing, standard updates and agreed technical support.",
  },
  {
    id: "perpetual",
    name: "Perpetual licensing",
    description:
      "Perpetual software usage rights with independent maintenance. Quoted separately.",
  },
];

// PROJECT REQUIREMENTS

export const revenueModels = [
  "Commission per booking",
  "Subscriptions",
  "Listing fees",
  "Multiple revenue streams",
  "No transaction fees",
  "Not decided",
];

export const timelineOptions = [
  "As soon as possible",
  "Within 3 months",
  "3–6 months",
  "6–12 months",
  "Flexible",
];

// FEATURES REQUIRING INDIVIDUAL SCOPING

export const customRequirements = [
  "Subscription billing",
  "Multi-language support",
  "Multi-currency support",
  "Third-party integrations",
  "Custom booking workflows",
  "Data migration",
  "Industry-specific features",
  "Additional compliance requirements",
];

// PRICING UTILITIES

export const allModules = moduleGroups.flatMap(
  (group) => group.modules
);

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getLicensingTier(moduleCount: number) {
  return (
    licensingTiers.find(
      (tier) => moduleCount <= tier.maxModules
    ) ?? licensingTiers[licensingTiers.length - 1]
  );
}

// Resolve all required feature dependencies.

export function resolveDependencies(
  moduleIds: string[]
): string[] {
  const selected = new Set<string>();

  function addModule(id: string) {
    if (selected.has(id)) return;

    const module = allModules.find(
      (item) => item.id === id
    );

    if (!module) return;

    selected.add(id);

    module.dependencies?.forEach(addModule);
  }

  moduleIds.forEach(addModule);

  return Array.from(selected);
}

// Remove a module and any features that depend on it.

export function removeModuleWithDependents(
  moduleIds: string[],
  moduleId: string
): string[] {
  const selected = new Set(moduleIds);

  function removeModule(id: string) {
    if (!selected.has(id)) return;

    selected.delete(id);

    allModules
      .filter((module) =>
        module.dependencies?.includes(id)
      )
      .forEach((module) => removeModule(module.id));
  }

  removeModule(moduleId);

  return Array.from(selected);
}

// Calculate the selected marketplace investment.

export function calculateMarketplacePrice(
  platformId: string,
  moduleIds: string[]
) {
  const platform = platforms.find(
    (item) => item.id === platformId
  );

  if (!platform) {
    throw new Error("Invalid marketplace platform.");
  }

  const resolvedIds = resolveDependencies(moduleIds);

  const hasMobile = platform.channels.some(
    (channel) => channel === "ios" || channel === "android"
  );

  const selectedModules = allModules.filter(
    (module) =>
      resolvedIds.includes(module.id) &&
      (!module.mobileRequired || hasMobile)
  );

  const modulesPrice = selectedModules.reduce(
    (total, module) => total + module.setupPrice,
    0
  );

  const setupTotal =
    baseMarketplace.setupPrice +
    platform.setupPrice +
    modulesPrice;

  const tier = getLicensingTier(
    selectedModules.length
  );

  return {
    platform,
    selectedModules,
    moduleCount: selectedModules.length,
    basePrice: baseMarketplace.setupPrice,
    platformPrice: platform.setupPrice,
    modulesPrice,
    setupTotal,
    licensingTier: tier,
    monthlyPrice: tier.monthlyPrice,
    annualLicensing: tier.monthlyPrice * 12,
    firstYearTotal:
      setupTotal + tier.monthlyPrice * 12,
  };
}