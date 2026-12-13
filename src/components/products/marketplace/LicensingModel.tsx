import type { ReactNode } from "react";

const ownership = [
  {
    icon: "brand",
    title: "Your brand",
    description:
      "Your name, visual identity, domain, pricing and customer relationships.",
  },
  {
    icon: "code",
    title: "Source code access",
    description:
      "Access your implemented source code through a dedicated repository under an agreed software licence.",
  },
  {
    icon: "infrastructure",
    title: "Your infrastructure",
    description:
      "Your cloud environment, hosting, databases, payment gateways and developer accounts.",
  },
  {
    icon: "data",
    title: "Your data",
    description:
      "Your customer and operational data remain under your control in an independent environment.",
  },
];

const licensingOptions = [
  {
    id: "managed",
    label: "Recurring licence",
    title: "Managed licensing",
    description:
      "For businesses that want ongoing software updates and technical support.",
    features: [
      "Source code access",
      "Ongoing software usage rights",
      "Standard software updates",
      "Agreed technical support",
    ],
  },
  {
    id: "perpetual",
    label: "Separately quoted",
    title: "Perpetual licensing",
    description:
      "For businesses that prefer to operate and maintain their marketplace independently.",
    features: [
      "Source code access",
      "Perpetual software usage rights",
      "Independent maintenance rights",
      "Optional ongoing support",
    ],
  },
];

function OwnershipIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    brand: (
      <>
        <path d="M3 3h8l10 10-8 8L3 11Z" />
        <circle cx="7.5" cy="7.5" r="1.5" />
      </>
    ),
    code: (
      <>
        <rect x="2" y="3" width="20" height="18" rx="2" />
        <path d="M2 7h20M8 11l-3 3 3 3M16 11l3 3-3 3M13 10l-2 8" />
      </>
    ),
    infrastructure: (
      <>
        <rect x="3" y="3" width="18" height="8" rx="2" />
        <rect x="3" y="13" width="18" height="8" rx="2" />
        <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
      </>
    ),
    data: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0" />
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

export default function LicensingModel() {
  return (
    <section
      id="licensing"
      className="scroll-mt-32 bg-[var(--background)] text-[var(--text-strong)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:py-14">

        {/* Ownership introduction */}

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#FE5E04]" />

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C94A03] dark:text-[#FF9A62]">
                Ownership & independence
              </p>
            </div>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Your business. Your control.
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-6 text-[var(--text)] sm:text-base lg:justify-self-end">
            We provide the technology. You retain control
            of your business, infrastructure, accounts and data.
          </p>

        </div>

        {/* Ownership pillars */}

        <div className="mt-7 grid grid-cols-2 border-l border-t border-[var(--border)] lg:grid-cols-4">

          {ownership.map((item) => (
            <article
              key={item.icon}
              className="group min-w-0 border-b border-r border-[var(--border)] p-4 transition-colors duration-300 hover:bg-[var(--surface-soft)] sm:p-5"
            >
              <div className="text-[#C94A03] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 dark:text-[#FF9A62]">
                <OwnershipIcon name={item.icon} />
              </div>

              <h3 className="mt-3 text-base font-semibold leading-snug tracking-tight">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-5 text-[var(--text)] sm:text-sm">
                {item.description}
              </p>
            </article>
          ))}

        </div>

        {/* Commercial model */}

        <div className="mt-10">

          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#FE5E04]" />

            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C94A03] dark:text-[#FF9A62]">
              Commercial model
            </p>
          </div>

          <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Flexible licensing.
          </h3>

          {/* Implementation applies to both options */}

          <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] p-4 sm:p-5">

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">

              <h4 className="text-base font-semibold">
                One-time implementation
              </h4>

              <span className="rounded-md border border-[var(--border)] px-2 py-1 text-xs font-medium text-[var(--muted)]">
                Applies to both licences
              </span>

            </div>

            <p className="mt-2 text-sm leading-6 text-[var(--text)]">
              Your selected platforms and features,
              white-label branding, configuration,
              integrations, deployment and handover.
            </p>

          </div>

          {/* Licensing alternatives */}

          <div className="mt-3 grid gap-3 md:grid-cols-2">

            {licensingOptions.map((option) => (
              <article
                key={option.id}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors duration-300 hover:border-[#FE5E04] sm:p-6"
              >

                <p className="text-xs font-semibold uppercase tracking-wider text-[#C94A03] dark:text-[#FF9A62]">
                  {option.label}
                </p>

                <h4 className="mt-2 text-xl font-semibold tracking-tight">
                  {option.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                  {option.description}
                </p>

                <ul className="mt-4 grid gap-x-4 gap-y-2 border-t border-[var(--border)] pt-4 sm:grid-cols-2">

                  {option.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm leading-5 text-[var(--text)]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FE5E04"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      >
                        <path d="m5 12 4 4L19 6" />
                      </svg>

                      <span>{feature}</span>
                    </li>
                  ))}

                </ul>

              </article>
            ))}

          </div>

        </div>

        {/* Infrastructure and commercial disclosure */}

        <div className="mt-6 flex items-start gap-4 rounded-lg border border-[var(--border)] p-4 sm:p-5">

          <div className="shrink-0 text-[#C94A03] dark:text-[#FF9A62]">
            <OwnershipIcon name="infrastructure" />
          </div>

          <div>
            <h4 className="text-sm font-semibold sm:text-base">
              No shared infrastructure. No mandatory revenue sharing.
            </h4>

            <p className="mt-1.5 text-sm leading-6 text-[var(--text)]">
              You contract and pay for your infrastructure
              and third-party services directly. Elessen Labs
              charges for implementation, licensing and agreed
              technical services, rather than taking a percentage
              of your marketplace transactions.
            </p>
          </div>

        </div>

        <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
          Source code access, usage rights, maintenance,
          modification and redistribution restrictions
          are subject to your individual licensing agreement.
          Elessen Labs retains ownership of its underlying
          software and intellectual property.
        </p>

      </div>
    </section>
  );
}