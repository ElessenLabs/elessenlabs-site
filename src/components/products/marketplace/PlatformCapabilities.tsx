import type { ReactNode } from "react";

const capabilities = [
  {
    icon: "discovery",
    category: "MARKETPLACE",
    title: "Discovery & Matching",
    description:
      "Connect customers with relevant service providers.",
    features: [
      "Location-based search",
      "Service categories and filters",
      "Provider profiles",
      "Availability and matching",
    ],
  },
  {
    icon: "payments",
    category: "TRANSACTIONS",
    title: "Booking & Payments",
    description:
      "Manage transactions directly through your marketplace.",
    features: [
      "Service scheduling",
      "Booking management",
      "Integrated payments",
      "Flexible platform fees",
    ],
  },
  {
    icon: "communication",
    category: "COMMUNICATION",
    title: "Messaging & Communication",
    description:
      "Keep customers and providers connected.",
    features: [
      "In-platform messaging",
      "Voice and video calls",
      "Push notifications",
      "Booking status updates",
    ],
  },
  {
    icon: "trust",
    category: "TRUST & SAFETY",
    title: "Verification & Reviews",
    description:
      "Build trust and maintain service quality.",
    features: [
      "Identity verification",
      "Provider onboarding",
      "Ratings and reviews",
      "Content moderation",
    ],
  },
  {
    icon: "community",
    category: "ENGAGEMENT",
    title: "Community & Loyalty",
    description:
      "Encourage participation and repeat usage.",
    features: [
      "Community feeds",
      "Gamified rewards",
      "Referral programmes",
      "Provider visibility boosts",
    ],
  },
  {
    icon: "operations",
    category: "OPERATIONS",
    title: "Administration & Reporting",
    description:
      "Manage your marketplace from a central dashboard.",
    features: [
      "User and provider management",
      "Booking oversight",
      "Content administration",
      "Analytics and reporting",
    ],
  },
];

function CapabilityIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    discovery: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
        <circle cx="10.5" cy="9" r="1.5" />
        <path d="M7.5 13.5c1-2 5-2 6 0" />
      </>
    ),
    payments: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h4M14 15h4" />
      </>
    ),
    communication: (
      <>
        <path d="M3 4h18v13H9l-6 4Z" />
        <path d="M7 8h10M7 12h7" />
      </>
    ),
    trust: (
      <>
        <path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    community: (
      <>
        <circle cx="12" cy="7" r="3" />
        <circle cx="4.5" cy="10" r="2.5" />
        <circle cx="19.5" cy="10" r="2.5" />
        <path d="M6 21v-3a6 6 0 0 1 12 0v3M1 20v-3a4 4 0 0 1 5-4M23 20v-3a4 4 0 0 0-5-4" />
      </>
    ),
    operations: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 8h18M9 8v13M12 17v-3M15 17v-5M18 17v-7" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function PlatformCapabilities() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-32 bg-[var(--background)] text-[var(--text-strong)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:py-14">

        {/* Section introduction */}

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#FE5E04]" />

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C94A03] dark:text-[#FF9A62]">
                The technology
              </p>
            </div>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Your marketplace features.
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-6 text-[var(--text)] sm:text-base lg:justify-self-end">
            Choose the features your business needs today.
            Add more as your marketplace grows.
          </p>

        </div>

        {/* Compact capability grid */}

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

          {capabilities.map((capability) => (
            <article
              key={capability.icon}
              className="group rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors duration-300 hover:border-[#FE5E04]"
            >

              <div className="flex items-center gap-3">

                <div className="shrink-0 text-[#C94A03] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 dark:text-[#FF9A62]">
                  <CapabilityIcon name={capability.icon} />
                </div>

                <p className="text-[10px] font-semibold tracking-[0.16em] text-[var(--muted)]">
                  {capability.category}
                </p>

              </div>

              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">
                {capability.title}
              </h3>

              <p className="mt-2 text-sm leading-5 text-[var(--text)]">
                {capability.description}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3">

                {capability.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-5 text-[var(--text)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FE5E04]"
                    />

                    {feature}
                  </li>
                ))}

              </ul>

            </article>
          ))}

        </div>

        <p className="mt-5 text-sm leading-6 text-[var(--muted)]">
          Features are configurable. Optional modules and
          custom integrations are priced separately.
        </p>

      </div>
    </section>
  );
}