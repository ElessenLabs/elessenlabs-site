
import Link from "next/link";

export const metadata = {
  title: "White-Label Software & Marketplace Solutions",
  description:
    "Launch your own branded marketplace with configurable software for web, iOS and Android. Explore modular technology solutions from Elessen Labs.",
  alternates: {
    canonical: "https://www.elessenlabs.com/products",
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

export default function ProductsPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-28">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">
          ELESSEN LABS PRODUCTS
        </p>

        <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-tight tracking-tight text-foreground-strong sm:text-6xl lg:text-7xl">
          Technology built for business.
        </h1>

        <p className="mt-7 max-w-3xl text-xl leading-9 text-muted">
          Configurable technology platforms that help businesses
          launch faster, operate smarter and scale without
          building everything from scratch.
        </p>

        <div className="mt-16">
          <div className="overflow-hidden rounded-[32px] border border-border bg-surface">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-16">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                  MARKETPLACE TECHNOLOGY
                </p>

                <h2 className="mt-5 text-4xl font-bold tracking-tight text-foreground-strong">
                  Marketplace-as-a-Service
                </h2>

                <p className="mt-6 text-lg leading-8 text-muted">
                  Launch your own branded marketplace with
                  configurable technology, tailored capabilities
                  and managed infrastructure.
                </p>

                <p className="mt-5 leading-7 text-muted">
                  Choose the capabilities your business needs.
                  We configure, customise, deploy and manage
                  the technology behind your platform.
                </p>

                <Link
                  href="/products/marketplace"
                  className="mt-9 inline-flex items-center gap-3 rounded-xl bg-brand px-7 py-4 font-semibold !text-white transition hover:opacity-90"
                >
                  Explore the platform
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="flex flex-col justify-center bg-[#4E5964] p-8 text-white sm:p-12 lg:p-16">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FE5E04]">
                  YOUR BUSINESS. YOUR BRAND.
                </p>

                <h3 className="mt-5 text-3xl font-bold leading-tight">
                  One technology foundation.
                  Multiple business possibilities.
                </h3>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  {[
                    "Booking & Scheduling",
                    "Payments",
                    "Trust & Verification",
                    "Community",
                    "Rewards",
                    "Administration",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm font-medium"
                    >
                      {feature}
                    </div>
                  ))}
                </div>

                <p className="mt-8 text-sm leading-6 text-white/60">
                  Modular capabilities configured around
                  your business requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
