import Link from "next/link";

const faqs = [
  {
    question: "What is included in the starting price?",
    answer:
      "The starting price includes the essential marketplace functionality, white-label branding, one selected platform, standard configuration, deployment and testing. Optional modules, additional platforms and software licensing are calculated separately.",
  },
  {
    question: "Can I use my own brand and domain?",
    answer:
      "Yes. Your marketplace operates under your own business name, logo, colours, domain and visual identity. Your customers interact with your brand, not Elessen Labs or Pawzy.",
  },
  {
    question: "Do I get access to the source code?",
    answer:
      "Yes. Your implemented marketplace is delivered through a dedicated source code repository. Usage, modification and maintenance rights are governed by your software licence. Elessen Labs retains ownership of its underlying intellectual property.",
  },
  {
    question: "Who pays for hosting and third-party services?",
    answer:
      "You own and pay directly for your cloud infrastructure, databases, payment gateways, developer accounts and any third-party services required by your selected features. These costs are not included in the software pricing.",
  },
  {
    question: "Does Elessen Labs take a percentage of my bookings?",
    answer:
      "No. There is no mandatory revenue sharing. You determine your own marketplace pricing, commissions and revenue model. Elessen Labs charges for implementation, software licensing and agreed technical services.",
  },
  {
    question: "Can I add more features after launch?",
    answer:
      "Yes. You can start with essential marketplace functionality and add compatible modules as your business grows. Additional implementation costs and licensing adjustments may apply.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Implementation depends on your selected platforms, features, integrations and customisation requirements. We confirm the delivery schedule after reviewing your configuration.",
  },
  {
    question: "What if I need features that are not listed?",
    answer:
      "We can assess custom booking workflows, subscription models, industry-specific functionality, additional integrations and other requirements as part of your proposal.",
  },
  {
    question: "What if the estimated price exceeds my budget?",
    answer:
      "Share your available budget and business priorities with us. We can explore a phased implementation, a smaller initial configuration or alternative licensing arrangements.",
  },
  {
    question: "Is the Build & Price estimate a binding quotation?",
    answer:
      "No. The configurator provides an indicative software estimate based on your selections. Final pricing, delivery timelines, technical requirements and licensing terms are confirmed in your individual proposal.",
  },
];

export default function MarketplaceFAQ() {
  return (
    <>
      {/* Frequently asked questions */}

      <section
        id="faq"
        className="scroll-mt-32 bg-[var(--surface-soft)] text-[var(--text-strong)] transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:py-14">

          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

            {/* Introduction */}

            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#FE5E04]" />

                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C94A03] dark:text-[#FF9A62]">
                  Frequently asked questions
                </p>
              </div>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Good to know.
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--text)] sm:text-base">
                Everything you need to know before building
                your own marketplace.
              </p>

              <p className="mt-5 text-sm text-[var(--muted)]">
                Have a different question?
              </p>

              <Link
                href="/#contact"
                className="mt-2 inline-flex items-center gap-3 border-b border-[#FE5E04] pb-1 text-sm font-semibold !text-[var(--text-strong)] transition hover:opacity-75"
              >
                Talk to us
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            {/* Expandable questions */}

            <div className="border-t border-[var(--border)]">

              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  name="marketplace-faq"
                  className="group border-b border-[var(--border)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold leading-6 transition hover:text-[#C94A03] focus-visible:outline-2 focus-visible:outline-[#FE5E04] dark:hover:text-[#FF9A62] sm:text-base [&::-webkit-details-marker]:hidden">

                    <span>{faq.question}</span>

                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center text-xl font-normal text-[#C94A03] transition-transform duration-200 group-open:rotate-45 dark:text-[#FF9A62]"
                    >
                      +
                    </span>

                  </summary>

                  <p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-[var(--text)]">
                    {faq.answer}
                  </p>

                </details>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* Final conversion section */}

      <section className="bg-[#222C36] text-white">

        <div className="relative mx-auto max-w-7xl overflow-hidden px-6 py-12 sm:px-8 lg:py-16">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">

            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#FE5E04]" />

                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF9A62]">
                  Build & Price
                </p>
              </div>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Build your marketplace.
                <span className="block text-[#FE5E04]">
                  On your terms.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Select your platforms, choose your features
                and see your estimated investment in real time.
                No commitment required.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end">

              <Link
                href="/products/marketplace/configure"
                className="inline-flex items-center gap-10 rounded-lg bg-[#FE5E04] px-7 py-4 text-base font-semibold !text-white transition hover:bg-[#E95404] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:hover:-translate-y-1"
              >
                Build & Price
                <span aria-hidden="true">↗</span>
              </Link>

              <p className="mt-4 text-sm text-slate-300">
                Have a specific budget in mind?
              </p>

              <Link
                href="/products/marketplace/configure?intent=budget"
                className="mt-2 inline-flex items-center gap-3 border-b border-[#FE5E04] pb-1 text-sm font-medium !text-white transition hover:opacity-75"
              >
                Explore budget options
                <span aria-hidden="true">↗</span>
              </Link>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}