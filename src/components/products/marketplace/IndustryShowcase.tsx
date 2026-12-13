import type { ReactNode } from "react";

const industries = [
  {
    name: "Home Services",
    description: "Cleaning, repairs, maintenance and trades.",
    icon: "home",
  },
  {
    name: "Beauty & Wellness",
    description: "Salons, therapists and personal care.",
    icon: "beauty",
  },
  {
    name: "Fitness & Sports",
    description: "Trainers, coaches and instructors.",
    icon: "fitness",
  },
  {
    name: "Education",
    description: "Tutors, mentors and learning specialists.",
    icon: "education",
  },
  {
    name: "Automotive",
    description: "Mechanics, detailing and vehicle services.",
    icon: "automotive",
  },
  {
    name: "Professional Services",
    description: "Consultants, freelancers and specialists.",
    icon: "professional",
  },
  {
    name: "Events & Experiences",
    description: "Event professionals and activities.",
    icon: "events",
  },
  {
    name: "Property Services",
    description: "Property management and specialist services.",
    icon: "property",
  },
];

function IndustryIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    home: (
      <>
        <path d="M3 11 12 3l9 8" />
        <path d="M5 10v11h14V10" />
        <path d="M9 21v-7h6v7" />
      </>
    ),
    beauty: (
      <>
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="m8 8 13 13M8 16 21 3" />
      </>
    ),
    fitness: (
      <>
        <rect x="2" y="8" width="4" height="8" rx="1" />
        <rect x="18" y="8" width="4" height="8" rx="1" />
        <path d="M6 12h12M9 5v14M15 5v14" />
      </>
    ),
    education: (
      <>
        <path d="m2 9 10-5 10 5-10 5Z" />
        <path d="M6 11v6c4 4 8 4 12 0v-6M22 9v8" />
      </>
    ),
    automotive: (
      <>
        <path d="m5 11 2-6h10l2 6" />
        <rect x="3" y="11" width="18" height="7" rx="2" />
        <path d="M5 18v3M19 18v3M7 14h2M15 14h2" />
      </>
    ),
    professional: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V3h8v4M3 12h18M10 12v3h4v-3" />
      </>
    ),
    events: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4M17 3v4M3 10h18" />
        <path d="m9 15 2 2 4-4" />
      </>
    ),
    property: (
      <>
        <path d="M3 21h18M5 21V7h9v14M14 21V3h5v18" />
        <path d="M8 10h3M8 14h3M8 18h3M16 7h1M16 11h1M16 15h1" />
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
      className="h-7 w-7 sm:h-8 sm:w-8"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function IndustryShowcase() {
  return (
    <section
      id="industries"
      className="scroll-mt-32 bg-[var(--surface-soft)] text-[var(--text-strong)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:py-14">

        {/* Section introduction */}

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#FE5E04]" />

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C94A03] dark:text-[#FF9A62]">
                Industries we serve
              </p>
            </div>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Built for service businesses.
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-6 text-[var(--text)] sm:text-base lg:justify-self-end">
            From local services to professional networks,
            our marketplace technology adapts to your industry.
          </p>

        </div>

        {/* Compact industry directory */}

        <div className="mt-7 grid grid-cols-2 border-l border-t border-[var(--border)] lg:grid-cols-4">

          {industries.map((industry) => (
            <article
              key={industry.name}
              className="group min-w-0 border-b border-r border-[var(--border)] p-4 transition-colors duration-300 hover:bg-[var(--surface)] sm:p-5"
            >
              <div className="text-[#C94A03] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 dark:text-[#FF9A62]">
                <IndustryIcon name={industry.icon} />
              </div>

              <h3 className="mt-3 text-sm font-semibold leading-snug tracking-tight sm:text-base">
                {industry.name}
              </h3>

              <p className="mt-1.5 text-xs leading-5 text-[var(--text)] sm:text-sm">
                {industry.description}
              </p>
            </article>
          ))}

        </div>

        <p className="mt-5 text-sm text-[var(--muted)]">
          Other industries and specialised business models
          can also be accommodated, subject to project requirements.
        </p>

      </div>
    </section>
  );
}