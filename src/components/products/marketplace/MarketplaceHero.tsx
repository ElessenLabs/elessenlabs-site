"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  baseMarketplace,
  platforms,
  licensingTiers,
  formatPrice,
} from "../../../data/marketplaceModules";

const modules = [
  { x: 100, y: 85, label: "Discovery", number: "01" },
  { x: 400, y: 85, label: "Booking", number: "02" },
  { x: 55, y: 235, label: "Payments", number: "03" },
  { x: 445, y: 235, label: "Community", number: "04" },
  { x: 100, y: 385, label: "Trust", number: "05" },
  { x: 400, y: 385, label: "Rewards", number: "06" },
];

const startingPrice =
  baseMarketplace.setupPrice +
  Math.min(...platforms.map((platform) => platform.setupPrice));

const startingLicence = Math.min(
  ...licensingTiers.map((tier) => tier.monthlyPrice)
);

export default function MarketplaceHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[var(--background)] text-[var(--text-strong)] transition-colors duration-300">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 py-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-14">

        {/* Hero content */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#FE5E04]" />

            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C94A03] dark:text-[#FF9A62]">
              White-label marketplace software
            </p>
          </div>

          <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            Your marketplace.

            <span className="block">
              Your brand.
            </span>

            <span className="block text-[#C94A03] dark:text-[#FE5E04]">
              Our technology.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-[var(--text)] sm:text-lg">
            Build your own branded service marketplace for web,
            iOS and Android without developing software from scratch.
            Choose your platforms, customise your features and
            launch under your own brand.
        </p>

          {/* Starting price */}

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                Implementation from
              </p>

              <p className="mt-1 text-3xl font-bold tracking-tight">
                {formatPrice(startingPrice)}
                <span className="ml-2 text-xs font-medium text-[var(--muted)]">
                  USD
                </span>
              </p>
            </div>

            <div className="border-l border-[var(--border)] pl-6">
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                Software licence from
              </p>

              <p className="mt-1 text-2xl font-semibold tracking-tight">
                {formatPrice(startingLicence)}
                <span className="text-sm font-normal text-[var(--muted)]">
                  /month
                </span>
              </p>
            </div>

          </div>

          <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
            Your infrastructure. Your accounts. No mandatory
            revenue sharing.
          </p>

          {/* Primary actions */}

          <div className="mt-7 flex flex-wrap items-center gap-5">

            {/* Recurring animated Build & Price CTA */}

            <motion.div
              className="inline-flex rounded-lg"
              initial={{
                y: 0,
                boxShadow: "0 0 0 0px rgba(254,94,4,0)",
              }}
              animate={
                reduceMotion
                  ? {
                      y: 0,
                      boxShadow: "0 0 0 0px rgba(254,94,4,0)",
                    }
                  : {
                      y: [0, -5, 0, -3, 0],
                      boxShadow: [
                        "0 0 0 0px rgba(254,94,4,0)",
                        "0 0 0 8px rgba(254,94,4,0.18)",
                        "0 0 0 3px rgba(254,94,4,0.10)",
                        "0 0 0 6px rgba(254,94,4,0.15)",
                        "0 0 0 0px rgba(254,94,4,0)",
                      ],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 1,
                      repeat: Infinity,
                      repeatDelay: 4,
                      delay: 2,
                      ease: "easeInOut",
                    }
              }
            >
              <motion.div
                whileHover={
                  reduceMotion ? undefined : { scale: 1.04 }
                }
                whileTap={
                  reduceMotion ? undefined : { scale: 0.98 }
                }
                transition={{ duration: 0.2 }}
              >
                <Link
                  href="/products/marketplace/configure"
                  className="inline-flex items-center gap-8 rounded-lg bg-[#FE5E04] px-6 py-3.5 font-semibold !text-white transition hover:bg-[#E95404] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FE5E04]"
                >
                  Build & Price

                  <motion.span
                    aria-hidden="true"
                    animate={
                      reduceMotion
                        ? { x: 0, y: 0 }
                        : {
                            x: [0, 4, 0],
                            y: [0, -4, 0],
                          }
                    }
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 1,
                            repeat: Infinity,
                            repeatDelay: 4,
                            delay: 2,
                            ease: "easeInOut",
                          }
                    }
                  >
                    ↗
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>

            <a
              href="#capabilities"
              className="border-b border-[var(--border)] pb-1 text-sm font-medium !text-[var(--text-strong)] transition hover:border-[#FE5E04]"
            >
              Explore features
            </a>

          </div>

          <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
            Estimated software pricing. Infrastructure,
            third-party fees and taxes are excluded.
          </p>

        </motion.div>

        {/* Marketplace architecture */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.97 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <svg
            viewBox="0 0 500 480"
            className="mx-auto w-full max-w-[460px]"
            role="img"
            aria-label="Modular marketplace architecture connecting discovery, booking, payments, community, trust and rewards"
          >
            <defs>
              <pattern
                id="marketplace-grid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="1"
                  cy="1"
                  r="0.8"
                  fill="#8794A0"
                  opacity="0.25"
                />
              </pattern>
            </defs>

            <rect
              width="500"
              height="480"
              fill="url(#marketplace-grid)"
            />

            <circle
              cx="250"
              cy="235"
              r="170"
              fill="none"
              stroke="#63717E"
              strokeDasharray="3 7"
              opacity="0.45"
            />

            <circle
              cx="250"
              cy="235"
              r="125"
              fill="none"
              stroke="#63717E"
              opacity="0.25"
            />

            {modules.map((module) => (
              <g key={module.number}>
                <line
                  x1="250"
                  y1="235"
                  x2={module.x}
                  y2={module.y}
                  stroke="#FE5E04"
                  strokeWidth="1"
                  opacity="0.5"
                />

                {!reduceMotion && (
                  <motion.circle
                    r="3"
                    fill="#FE5E04"
                    initial={{
                      cx: 250,
                      cy: 235,
                      opacity: 0,
                    }}
                    animate={{
                      cx: [250, module.x],
                      cy: [235, module.y],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      repeatDelay: 1.5,
                      delay: Number(module.number) * 0.35,
                    }}
                  />
                )}

                <rect
                  x={module.x - 52}
                  y={module.y - 27}
                  width="104"
                  height="54"
                  rx="7"
                  fill="var(--surface-soft)"
                  stroke="#65717C"
                  strokeWidth="0.8"
                />

                <text
                  x={module.x - 40}
                  y={module.y - 9}
                  fill="#FE5E04"
                  fontSize="9"
                  letterSpacing="1.5"
                >
                  {module.number}
                </text>

                <text
                  x={module.x}
                  y={module.y + 11}
                  textAnchor="middle"
                  fill="var(--text-strong)"
                  fontSize="12"
                  fontWeight="500"
                >
                  {module.label}
                </text>
              </g>
            ))}

            {/* Central marketplace core */}

            <rect
              x="168"
              y="153"
              width="164"
              height="164"
              rx="18"
              fill="var(--background)"
              stroke="#FE5E04"
              strokeWidth="1.2"
            />

            <rect
              x="178"
              y="163"
              width="144"
              height="144"
              rx="12"
              fill="#FE5E04"
            />

            <g
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M250 183 L280 198 L250 213 L220 198 Z" />
              <path d="M220 209 L250 224 L280 209" />
              <path d="M220 220 L250 235 L280 220" />
            </g>

            <text
              x="250"
              y="260"
              textAnchor="middle"
              fill="white"
              fontSize="10"
              letterSpacing="2"
            >
              YOUR
            </text>

            <text
              x="250"
              y="279"
              textAnchor="middle"
              fill="white"
              fontSize="14"
              fontWeight="700"
            >
              MARKETPLACE
            </text>

            <text
              x="250"
              y="456"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="9"
              letterSpacing="2.5"
            >
              MODULAR PLATFORM ARCHITECTURE
            </text>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}