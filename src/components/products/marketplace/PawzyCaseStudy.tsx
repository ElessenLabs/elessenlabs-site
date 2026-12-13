"use client";

import { useState } from "react";
import Image from "next/image";

const screens = [
  {
    name: "Marketplace",
    image: "/work/Pet Care 1 1.png",
    title: "Service discovery",
    description:
      "Customers can browse local providers, compare rates and find the services they need.",
  },
  {
    name: "Customer experience",
    image: "/work/1 Pet Care_ 1.png",
    title: "Customer onboarding",
    description:
      "Guide new customers through registration, profile setup and their first booking.",
  },
  {
    name: "Rewards & loyalty",
    image: "/work/6 Provider 1 1.png",
    title: "Rewards and provider growth",
    description:
      "Reward participation and give service providers tools to increase their visibility.",
  },
  {
    name: "Community",
    image: "/work/community 3.png",
    title: "Community features",
    description:
      "Bring customers and providers together through local discussions, updates and shared interests.",
  },
];

export default function PawzyCaseStudy() {
  const [activeScreen, setActiveScreen] = useState(0);

  const screen = screens[activeScreen];

  return (
    <section
      id="showcase"
      className="scroll-mt-32 bg-[var(--surface-soft)] text-[var(--text-strong)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:py-14">

        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">

          {/* Product introduction */}

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#FE5E04]" />

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C94A03] dark:text-[#FF9A62]">
                Product showcase
              </p>
            </div>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Meet Pawzy™
            </h2>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-500"
              />

              <span className="text-xs font-medium text-[var(--text)]">
                Live product
              </span>
            </div>

            <p className="mt-4 text-lg font-medium leading-7">
              A live marketplace built with our technology.
            </p>

            <p className="mt-3 max-w-lg text-sm leading-6 text-[var(--text)] sm:text-base">
              Pawzy combines pet-care bookings, payments,
              community and rewards in one platform.
              The same underlying technology can be
              adapted to your industry.
            </p>

            {/* Feature selection */}

            <div className="mt-6 overflow-hidden rounded-lg border border-[var(--border)]">

              {screens.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={activeScreen === index}
                  onClick={() => setActiveScreen(index)}
                  className={`flex w-full items-center justify-between gap-4 border-b border-[var(--border)] px-4 py-3 text-left text-sm transition-colors duration-200 last:border-b-0 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FE5E04] ${
                    activeScreen === index
                      ? "bg-[var(--surface)] font-semibold text-[#C94A03] dark:text-[#FF9A62]"
                      : "text-[var(--text)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="flex items-center gap-3">

                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        activeScreen === index
                          ? "bg-[#FE5E04]"
                          : "bg-[var(--border-solid)]"
                      }`}
                    />

                    {item.name}

                  </span>

                  <span aria-hidden="true">
                    {activeScreen === index ? "→" : "›"}
                  </span>
                </button>
              ))}

            </div>

            {/* Platform availability */}

            <div className="mt-5 flex flex-wrap gap-2">

              {["iOS", "Android", "Web", "Admin"].map(
                (platform) => (
                  <span
                    key={platform}
                    className="rounded-md border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--muted)]"
                  >
                    {platform}
                  </span>
                )
              )}

            </div>

            <a
              href="https://www.pawzy.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-3 border-b border-[#FE5E04] pb-1 text-sm font-semibold !text-[var(--text-strong)] transition hover:opacity-75"
            >
              Visit Pawzy
              <span aria-hidden="true">↗</span>
            </a>

          </div>

          {/* Interactive product gallery */}

          <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">

            {/* Gallery header */}

            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">

              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                Pawzy / Mobile
              </span>

              <span className="text-xs tabular-nums text-[var(--muted)]">
                {String(activeScreen + 1).padStart(2, "0")}
                {" / "}
                {String(screens.length).padStart(2, "0")}
              </span>

            </div>

            {/* Product imagery */}

            <div className="relative flex items-center justify-center overflow-hidden px-5 py-4">

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at center, rgba(102, 0, 255, 0.09), transparent 65%)",
                }}
              />

              <div className="relative h-[340px] w-full max-w-[300px] sm:h-[400px]">

                <Image
                  key={screen.image}
                  src={screen.image}
                  alt={`Pawzy ${screen.title}`}
                  fill
                  sizes="(max-width: 640px) 260px, 300px"
                  className="object-contain"
                />

              </div>

            </div>

            {/* Screen description and navigation */}

            <div className="border-t border-[var(--border)] px-5 py-4">

              <div className="flex items-start justify-between gap-4">

                <div aria-live="polite">

                  <h3 className="text-base font-semibold">
                    {screen.title}
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-[var(--text)]">
                    {screen.description}
                  </p>

                </div>

                <div className="flex shrink-0 items-center gap-2">

                  <button
                    type="button"
                    aria-label="Previous product screen"
                    onClick={() =>
                      setActiveScreen(
                        (current) =>
                          (current - 1 + screens.length) %
                          screens.length
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-strong)] transition hover:border-[#FE5E04] hover:text-[#FE5E04]"
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    aria-label="Next product screen"
                    onClick={() =>
                      setActiveScreen(
                        (current) =>
                          (current + 1) % screens.length
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-strong)] transition hover:border-[#FE5E04] hover:text-[#FE5E04]"
                  >
                    →
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}