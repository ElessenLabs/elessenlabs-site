"use client";

import { useState, useRef } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import TurnstileVerification from "./TurnstileVerification";
import CountrySelector from "./CountrySelector";

import {
  baseMarketplace,
  industries,
  platforms,
  moduleGroups,
  allModules,
  licensingTiers,
  licensingOptions,
  revenueModels,
  timelineOptions,
  customRequirements,
  formatPrice,
  calculateMarketplacePrice,
  resolveDependencies,
  removeModuleWithDependents,
} from "../../../data/marketplaceModules";

const steps = [
  "Industry",
  "Platforms",
  "Features",
  "Licence",
  "Review",
];

const industryIcons = [
  "home",
  "wellness",
  "fitness",
  "education",
  "automotive",
  "professional",
  "events",
  "property",
  "other",
];

const groupIcons: Record<string, string> = {
  payments: "payments",
  communication: "communication",
  trust: "trust",
  community: "community",
  growth: "growth",
  operations: "operations",
};

const inputClass =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-strong)] outline-none transition focus:border-[#FE5E04]";

const primaryButton =
  "inline-flex items-center justify-center gap-3 rounded-lg bg-[#FE5E04] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#E95404] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE5E04]";

const secondaryButton =
  "inline-flex items-center justify-center gap-3 rounded-lg border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--text-strong)] transition hover:border-[#FE5E04] disabled:cursor-not-allowed disabled:opacity-40";

function ConfigIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  const paths: Record<string, ReactNode> = {
    home: (
      <>
        <path d="m2 11 10-9 10 9M5 9v12h14V9" />
        <path d="M9 21v-8h6v8" />
      </>
    ),
    wellness: (
      <>
        <path d="M12 21C3 17 2 9 3 5c5 0 8 3 9 7 1-4 4-7 9-7 1 4 0 12-9 16Z" />
        <path d="M12 12v9" />
      </>
    ),
    fitness: (
      <>
        <path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12" />
      </>
    ),
    education: (
      <>
        <path d="m2 9 10-5 10 5-10 5Z" />
        <path d="M6 11v6c4 3 8 3 12 0v-6M22 9v8" />
      </>
    ),
    automotive: (
      <>
        <path d="m5 10 2-6h10l2 6M3 10h18v8H3Z" />
        <path d="M5 18v3M19 18v3M6 14h2M16 14h2" />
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
        <path d="M7 2v6M17 2v6M3 10h18M8 14h2M14 14h2M8 17h2" />
      </>
    ),
    property: (
      <>
        <path d="M3 21V3h12v18M15 9h6v12M1 21h22" />
        <path d="M7 7h4M7 11h4M7 15h4M17 13h2M17 17h2" />
      </>
    ),
    other: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M17.5 14v7M14 17.5h7" />
      </>
    ),
    web: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M12 17v4M7 21h10" />
      </>
    ),
    mobile: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 5h4M11 19h2" />
      </>
    ),
    bundle: (
      <>
        <rect x="2" y="3" width="15" height="12" rx="1" />
        <path d="M9 15v5M5 20h8" />
        <rect x="15" y="9" width="7" height="13" rx="1" />
        <path d="M17 19h3" />
      </>
    ),
    payments: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h5" />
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
        <path d="m12 2 9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    community: (
      <>
        <circle cx="12" cy="7" r="3" />
        <circle cx="4" cy="10" r="2" />
        <circle cx="20" cy="10" r="2" />
        <path d="M6 21v-3a6 6 0 0 1 12 0v3M1 20v-3a4 4 0 0 1 4-4M23 20v-3a4 4 0 0 0-4-4" />
      </>
    ),
    growth: (
      <>
        <path d="m3 19 7-7 4 4 7-12M15 4h6v6" />
      </>
    ),
    operations: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 8h18M9 8v13M12 17v-3M15 17v-5M18 17v-7" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    arrow: <path d="M3 12h18m-7-7 7 7-7 7" />,
    chevron: <path d="m6 9 6 6 6-6" />,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name] ?? paths.other}
    </svg>
  );
}

function SelectionIndicator({
  selected,
}: {
  selected: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
        selected
          ? "border-[#FE5E04] bg-[#FE5E04] text-white"
          : "border-[var(--border-solid)]"
      }`}
    >
      {selected && (
        <ConfigIcon name="check" className="h-3.5 w-3.5" />
      )}
    </span>
  );
}

export default function MarketplaceConfigurator({
  budgetIntent = false,
}: {
  budgetIntent?: boolean;
}) {
  const [step, setStep] = useState(0);
  const [industry, setIndustry] = useState("");
  const [otherIndustry, setOtherIndustry] = useState("");
  const [platformId, setPlatformId] = useState("web");
  const [moduleIds, setModuleIds] = useState<string[]>([]);
  const [licence, setLicence] = useState("managed");

  const [expandedGroups, setExpandedGroups] = useState<
    string[]
  >(["payments"]);

  const [notice, setNotice] = useState("");
  const [showMobileSummary, setShowMobileSummary] =
    useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  
  const [emailTouched, setEmailTouched] = useState(false);

const emailValid =
  /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/
    .test(email.trim());

const emailDomain =
  email.trim().toLowerCase().split("@")[1] || "";

const commonDomainTypos: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.co": "gmail.com",
  "hotnail.com": "hotmail.com",
  "hotmal.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outlook.con": "outlook.com",
  "yaho.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "icloud.con": "icloud.com",
};

const suggestedDomain = Object.prototype.hasOwnProperty.call(commonDomainTypos, emailDomain) ? commonDomainTypos[emailDomain] : undefined;


  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [country, setCountry] = useState("");
  const [revenueModel, setRevenueModel] = useState("");
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [requirements, setRequirements] = useState<
    string[]
  >([]);
  const [notes, setNotes] = useState("");
  const [budgetEnquiry, setBudgetEnquiry] =
    useState(budgetIntent);

  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const submissionLock = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const contentRef = useRef<HTMLDivElement>(null);

  const pricing = calculateMarketplacePrice(
    platformId,
    moduleIds
  );

  const hasMobile = pricing.platform.channels.some(
    (channel) =>
      channel === "ios" || channel === "android"
  );

  const isManaged = licence === "managed";

  const selectedIndustry =
    industry === "Other" ? otherIndustry.trim() : industry;

  const industryComplete =
    industry !== "" &&
    (industry !== "Other" || otherIndustry.trim() !== "");

  function goToStep(nextStep: number) {
    if (nextStep > 0 && !industryComplete) {
      setStep(0);
      setNotice("Please select or specify your industry.");
      return;
    }

    setStep(nextStep);
    setNotice("");
    setError("");

    requestAnimationFrame(() => {
      contentRef.current?.scrollIntoView({
        behavior: "auto",
        block: "start",
      });

      contentRef.current?.focus({
        preventScroll: true,
      });
    });
  }

  function selectPlatform(id: string) {
    const platform = platforms.find(
      (item) => item.id === id
    );

    if (!platform) return;

    const supportsMobile = platform.channels.some(
      (channel) =>
        channel === "ios" || channel === "android"
    );

    let nextIds = [...moduleIds];

    if (!supportsMobile) {
      allModules
        .filter((module) => module.mobileRequired)
        .forEach((module) => {
          nextIds = removeModuleWithDependents(
            nextIds,
            module.id
          );
        });
    }

    const removed = allModules.filter(
      (module) =>
        moduleIds.includes(module.id) &&
        !nextIds.includes(module.id)
    );

    setPlatformId(id);
    setModuleIds(nextIds);

    setNotice(
      removed.length
        ? `Removed ${removed
            .map((module) => module.name)
            .join(", ")} because the selected platform does not support these features.`
        : ""
    );
  }

  function toggleModule(id: string) {
    const module = allModules.find(
      (item) => item.id === id
    );

    if (!module) return;
    if (module.mobileRequired && !hasMobile) return;

    const alreadySelected = moduleIds.includes(id);

    const nextIds = alreadySelected
      ? removeModuleWithDependents(moduleIds, id)
      : resolveDependencies([...moduleIds, id]);

    const affected = allModules.filter((item) =>
      alreadySelected
        ? moduleIds.includes(item.id) &&
          !nextIds.includes(item.id) &&
          item.id !== id
        : nextIds.includes(item.id) &&
          !moduleIds.includes(item.id) &&
          item.id !== id
    );

    setModuleIds(nextIds);

    setNotice(
      affected.length
        ? `${
            alreadySelected
              ? "Dependent features also removed:"
              : "Required features automatically added:"
          } ${affected
            .map((item) => item.name)
            .join(", ")}.`
        : ""
    );
  }

  function toggleGroup(id: string) {
    setExpandedGroups((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function toggleRequirement(requirement: string) {
    setRequirements((current) =>
      current.includes(requirement)
        ? current.filter((item) => item !== requirement)
        : [...current, requirement]
    );
  }

  async function submitProposal(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (submitting || submitted || submissionLock.current) return;

    if (!name.trim() || !emailValid || !country) {
      setEmailTouched(true);
      setError("Please complete all required contact details.");
      return;
    }

if (!turnstileToken) {
  setError("Please complete the security verification.");
  return;
}

    if (!industryComplete) {
      goToStep(0);
      return;
    }

    if (!consent) {
      setError(
        "Please confirm that we may contact you about your request."
      );
      return;
    }

    submissionLock.current = true;
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        "/api/marketplace/proposal",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            industry: selectedIndustry,
            platformId,
            moduleIds,
            licence,
            name: name.trim(),
            email: email.trim(),
            company: company.trim(),
            website: website.trim(),
            country: country.trim(),
            revenueModel,
            timeline,
            budget: budget.trim(),
            requirements,
            notes: notes.trim(),
            budgetEnquiry,
            consent,
            honeypot,
            turnstileToken,
          }),
        }
      );

      const result = await response
        .json()
        .catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.error ??
            "Your request could not be submitted. Please try again."
        );
      }

      setSubmitted(true);

      requestAnimationFrame(() => {
        contentRef.current?.scrollIntoView({
          behavior: "auto",
          block: "start",
        });
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
       submissionLock.current = false;
       setSubmitting(false);
       setTurnstileToken("");
       setTurnstileResetKey((current) => current + 1);
}
  }

  function PriceSummary() {
    return (
      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">

        <div className="border-b border-[var(--border)] px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C94A03] dark:text-[#FF9A62]">
            Your configuration
          </p>

          <h2 className="mt-2 text-lg font-semibold">
            {selectedIndustry || "Your marketplace"}
          </h2>

          <p className="mt-1 text-xs text-[var(--muted)]">
            {pricing.platform.name}
          </p>
        </div>

        <div className="space-y-3 px-5 py-5">

          <div className="flex justify-between gap-3 text-sm">
            <span className="text-[var(--text)]">
              Marketplace essentials
            </span>
            <span className="shrink-0 font-medium tabular-nums">
              {formatPrice(pricing.basePrice)}
            </span>
          </div>

          <div className="flex justify-between gap-3 text-sm">
            <span className="text-[var(--text)]">
              Selected platforms
            </span>
            <span className="shrink-0 font-medium tabular-nums">
              {formatPrice(pricing.platformPrice)}
            </span>
          </div>

          <div className="flex justify-between gap-3 text-sm">
            <span className="text-[var(--text)]">
              Optional features ({pricing.moduleCount})
            </span>
            <span className="shrink-0 font-medium tabular-nums">
              {formatPrice(pricing.modulesPrice)}
            </span>
          </div>

          {pricing.selectedModules.length > 0 && (
            <details className="text-xs">
              <summary className="cursor-pointer text-[var(--muted)]">
                View selected features
              </summary>

              <div className="mt-3 max-h-48 space-y-2 overflow-y-auto">
                {pricing.selectedModules.map((module) => (
                  <div
                    key={module.id}
                    className="flex justify-between gap-3 text-[var(--text)]"
                  >
                    <span>{module.name}</span>
                    <span className="shrink-0 tabular-nums">
                      {formatPrice(module.setupPrice)}
                    </span>
                  </div>
                ))}
              </div>
            </details>
          )}

          {"savings" in pricing.platform &&
            pricing.platform.savings && (
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Platform bundle savings:{" "}
                {formatPrice(pricing.platform.savings)}
              </p>
            )}

        </div>

        <div className="border-y border-[var(--border)] bg-[var(--surface-soft)] px-5 py-5">

          <p className="text-xs font-medium text-[var(--muted)]">
            Estimated implementation
          </p>

          <p
            aria-live="polite"
            className="mt-1 text-4xl font-bold tracking-tight text-[#C94A03] tabular-nums dark:text-[#FF9A62]"
          >
            {formatPrice(pricing.setupTotal)}
          </p>

          <p className="mt-1 text-xs text-[var(--muted)]">
            One-time investment · USD
          </p>

          <div className="mt-5 border-t border-[var(--border)] pt-4">

            <p className="text-xs font-medium text-[var(--muted)]">
              {isManaged
                ? `${pricing.licensingTier.name} software licence`
                : "Perpetual software licence"}
            </p>

            {isManaged ? (
              <p className="mt-1 text-2xl font-semibold tabular-nums">
                {formatPrice(pricing.monthlyPrice)}
                <span className="text-sm font-normal text-[var(--muted)]">
                  /month
                </span>
              </p>
            ) : (
              <p className="mt-1 text-xl font-semibold">
                Custom quote
              </p>
            )}

          </div>

        </div>

        <div className="px-5 py-5">

          {isManaged && (
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-[var(--text)]">
                Estimated first year
              </span>

              <span className="font-semibold tabular-nums">
                {formatPrice(pricing.firstYearTotal)}
              </span>
            </div>
          )}

          <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
            Indicative software pricing. Infrastructure,
            third-party fees, custom requirements and taxes
            are excluded.
          </p>

          {!submitted && (
            <button
              type="button"
              onClick={() => {
                setBudgetEnquiry(true);
                goToStep(4);
              }}
              className="mt-4 border-b border-[#FE5E04] pb-1 text-left text-xs font-semibold text-[var(--text-strong)] transition hover:text-[#FE5E04]"
            >
              Working with a specific budget? ↗
            </button>
          )}

        </div>

      </div>
    );
  }

  return (
    <section className="min-h-[80vh] bg-[var(--background)] pb-28 text-[var(--text-strong)] transition-colors duration-300 lg:pb-14">

      <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8">

        <Link
          href="/products/marketplace"
          className="inline-flex items-center gap-2 text-sm !text-[var(--muted)] transition hover:!text-[#FE5E04]"
        >
          <span aria-hidden="true">←</span>
          Back to marketplace overview
        </Link>

        {/* Page introduction */}

        <div className="mt-7 flex items-center gap-3">
          <span className="h-px w-10 bg-[#FE5E04]" />

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C94A03] dark:text-[#FF9A62]">
            Build & Price
          </p>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Build your marketplace.
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text)] sm:text-base">
          Choose your platforms, customise your features
          and see your estimated investment in real time.
        </p>

        {budgetEnquiry && !submitted && (
          <div className="mt-5 rounded-lg border border-[#FE5E04]/40 bg-[var(--surface)] p-4 text-sm leading-6">
            Working with a specific budget? Configure your
            preferred marketplace and share your available
            budget in the final step. We can explore a
            phased implementation with you.
          </div>
        )}

        {/* Step navigation */}

        {!submitted && (
          <nav
            aria-label="Configuration progress"
            className="mt-8 grid grid-cols-5 gap-2 sm:gap-4"
          >
            {steps.map((label, index) => (
              <button
                key={label}
                type="button"
                disabled={index > 0 && !industryComplete}
                aria-current={
                  step === index ? "step" : undefined
                }
                onClick={() => goToStep(index)}
                className="min-w-0 text-left disabled:cursor-not-allowed disabled:opacity-50"
              >
                <div
                  className={`h-1 rounded-full transition-colors ${
                    index <= step
                      ? "bg-[#FE5E04]"
                      : "bg-[var(--border-solid)]"
                  }`}
                />

                <div className="mt-2 flex items-center gap-2">

                  <span
                    className={`text-xs font-semibold ${
                      index === step
                        ? "text-[#C94A03] dark:text-[#FF9A62]"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`hidden text-sm sm:block ${
                      index === step
                        ? "font-semibold"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {label}
                  </span>

                </div>

                <span className="mt-1 block text-[10px] sm:hidden">
                  {label}
                </span>
              </button>
            ))}
          </nav>
        )}

        {/* Main configuration layout */}

        <div className="mt-7 grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_370px]">

          <div
            ref={contentRef}
            tabIndex={-1}
            className="min-w-0 scroll-mt-36 outline-none"
          >

            {notice && !submitted && (
              <div
                role="status"
                className="mb-4 rounded-lg border border-[#FE5E04]/40 bg-[var(--surface)] p-4 text-sm leading-6 text-[var(--text)]"
              >
                {notice}
              </div>
            )}

            {/* Successful submission */}

            {submitted ? (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <ConfigIcon
                    name="check"
                    className="h-7 w-7"
                  />
                </div>

                <h2 className="mt-5 text-3xl font-bold tracking-tight">
                  Request received.
                </h2>

                <p className="mt-4 max-w-lg text-base leading-7 text-[var(--text)]">
                  Thank you, {name}. We will review your
                  marketplace configuration and contact you
                  about your requirements, pricing and next
                  steps.
                </p>

                <Link
                  href="/products/marketplace"
                  className="mt-6 inline-flex rounded-lg bg-[#FE5E04] px-6 py-3 text-sm font-semibold !text-white"
                >
                  Back to marketplace overview
                </Link>

              </div>
            ) : (
              <>
                {/* STEP 1 — INDUSTRY */}

                {step === 0 && (
                  <div>

                    <h2 className="text-2xl font-bold tracking-tight">
                      Choose your industry.
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                      What type of service marketplace
                      are you building?
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">

                      {industries.map((item, index) => (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={industry === item}
                          onClick={() => {
                            setIndustry(item);
                            setNotice("");
                          }}
                          className={`group rounded-lg border p-4 text-left transition sm:p-5 ${
                            industry === item
                              ? "border-[#FE5E04] bg-[#FE5E04]/5"
                              : "border-[var(--border)] bg-[var(--surface)] hover:border-[#FE5E04]"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">

                            <ConfigIcon
                              name={industryIcons[index]}
                              className="h-8 w-8 text-[#C94A03] dark:text-[#FF9A62]"
                            />

                            <SelectionIndicator
                              selected={industry === item}
                            />

                          </div>

                          <p className="mt-4 text-sm font-semibold leading-snug">
                            {item}
                          </p>

                        </button>
                      ))}

                    </div>

                    {industry === "Other" && (
                      <label className="mt-5 block">
                        <span className="mb-2 block text-sm font-medium">
                          Tell us about your industry
                        </span>

                        <input
                          value={otherIndustry}
                          onChange={(event) =>
                            setOtherIndustry(
                              event.target.value
                            )
                          }
                          maxLength={120}
                          placeholder="e.g. Equipment rental"
                          className={inputClass}
                        />
                      </label>
                    )}

                  </div>
                )}

                {/* STEP 2 — PLATFORMS */}

                {step === 1 && (
                  <div>

                    <h2 className="text-2xl font-bold tracking-tight">
                      Choose your platforms.
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                      Select a single platform or combine
                      multiple platforms at a reduced price.
                    </p>

                    <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] p-4">

                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm font-semibold">
                          Marketplace essentials
                        </h3>

                        <span className="font-semibold tabular-nums">
                          {formatPrice(
                            baseMarketplace.setupPrice
                          )}
                        </span>
                      </div>

                      <details className="mt-3 text-sm">

                        <summary className="cursor-pointer text-[var(--muted)]">
                          View included functionality
                        </summary>

                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {baseMarketplace.features.map(
                            (feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2 text-xs leading-5 text-[var(--text)]"
                              >
                                <ConfigIcon
                                  name="check"
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FE5E04]"
                                />
                                {feature}
                              </li>
                            )
                          )}
                        </ul>

                      </details>

                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">

                      {platforms.map((platform) => (
                        <button
                          key={platform.id}
                          type="button"
                          aria-pressed={
                            platformId === platform.id
                          }
                          onClick={() =>
                            selectPlatform(platform.id)
                          }
                          className={`rounded-lg border p-4 text-left transition ${
                            platformId === platform.id
                              ? "border-[#FE5E04] bg-[#FE5E04]/5"
                              : "border-[var(--border)] bg-[var(--surface)] hover:border-[#FE5E04]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">

                            <ConfigIcon
                              name={
                                platform.channels.length > 1
                                  ? "bundle"
                                  : platform.id === "web"
                                    ? "web"
                                    : "mobile"
                              }
                              className="h-8 w-8 text-[#C94A03] dark:text-[#FF9A62]"
                            />

                            <SelectionIndicator
                              selected={
                                platformId === platform.id
                              }
                            />

                          </div>

                          <h3 className="mt-3 text-sm font-semibold">
                            {platform.name}
                          </h3>

                          <p className="mt-1 text-xs leading-5 text-[var(--text)]">
                            {platform.description}
                          </p>

                          <p className="mt-3 text-lg font-semibold tabular-nums">
                            +{formatPrice(platform.setupPrice)}
                          </p>

                          {"savings" in platform &&
                            platform.savings && (
                              <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                                Save{" "}
                                {formatPrice(
                                  platform.savings
                                )}
                              </p>
                            )}

                        </button>
                      ))}

                    </div>

                  </div>
                )}

                {/* STEP 3 — OPTIONAL FEATURES */}

                {step === 2 && (
                  <div>

                    <div className="flex flex-wrap items-start justify-between gap-3">

                      <div>
                        <h2 className="text-2xl font-bold tracking-tight">
                          Customise your features.
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                          Add the functionality your
                          marketplace needs.
                        </p>
                      </div>

                      <span className="rounded-md border border-[var(--border)] px-3 py-2 text-xs font-semibold">
                        {pricing.moduleCount} selected
                      </span>

                    </div>

                    <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
                      Required dependencies are added
                      automatically and included in your
                      estimate.
                    </p>

                    <div className="mt-5 space-y-3">

                      {moduleGroups.map((group) => {
                        const expanded =
                          expandedGroups.includes(group.id);

                        const selectedCount =
                          group.modules.filter((module) =>
                            moduleIds.includes(module.id)
                          ).length;

                        return (
                          <div
                            key={group.id}
                            className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
                          >

                            <button
                              type="button"
                              aria-expanded={expanded}
                              aria-controls={`modules-${group.id}`}
                              onClick={() =>
                                toggleGroup(group.id)
                              }
                              className="flex w-full items-center gap-3 p-4 text-left sm:p-5"
                            >

                              <ConfigIcon
                                name={groupIcons[group.id]}
                                className="h-7 w-7 shrink-0 text-[#C94A03] dark:text-[#FF9A62]"
                              />

                              <div className="min-w-0 flex-1">
                                <h3 className="text-sm font-semibold sm:text-base">
                                  {group.name}
                                </h3>

                                <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                                  {group.description}
                                </p>
                              </div>

                              <span className="shrink-0 text-xs text-[var(--muted)]">
                                {selectedCount}/
                                {group.modules.length}
                              </span>

                              <ConfigIcon
                                name="chevron"
                                className={`h-5 w-5 shrink-0 transition-transform ${
                                  expanded
                                    ? "rotate-180"
                                    : ""
                                }`}
                              />

                            </button>

                            {expanded && (
                              <div
                                id={`modules-${group.id}`}
                                className="border-t border-[var(--border)]"
                              >

                                {group.modules.map(
                                  (module) => {
                                    const selected =
                                      moduleIds.includes(
                                        module.id
                                      );

                                    const unavailable =
                                      module.mobileRequired &&
                                      !hasMobile;

                                    const dependencies =
                                      module.dependencies
                                        ?.map(
                                          (id) =>
                                            allModules.find(
                                              (item) =>
                                                item.id === id
                                            )?.name
                                        )
                                        .filter(Boolean);

                                    return (
                                      <label
                                        key={module.id}
                                        className={`flex items-start gap-3 border-b border-[var(--border)] p-4 last:border-b-0 sm:p-5 ${
                                          unavailable
                                            ? "cursor-not-allowed opacity-50"
                                            : "cursor-pointer hover:bg-[var(--surface-soft)]"
                                        } ${
                                          selected
                                            ? "bg-[#FE5E04]/5"
                                            : ""
                                        }`}
                                      >

                                        <input
                                          type="checkbox"
                                          checked={selected}
                                          disabled={
                                            unavailable
                                          }
                                          onChange={() =>
                                            toggleModule(
                                              module.id
                                            )
                                          }
                                          className="mt-1 h-4 w-4 shrink-0 accent-[#FE5E04]"
                                        />

                                        <div className="min-w-0 flex-1">

                                          <p className="text-sm font-semibold">
                                            {module.name}
                                          </p>

                                          <p className="mt-1 text-xs leading-5 text-[var(--text)]">
                                            {
                                              module.description
                                            }
                                          </p>

                                          {dependencies &&
                                            dependencies.length >
                                              0 && (
                                              <p className="mt-2 text-xs text-[var(--muted)]">
                                                Requires:{" "}
                                                {dependencies.join(
                                                  ", "
                                                )}
                                              </p>
                                            )}

                                          {unavailable && (
                                            <p className="mt-2 text-xs font-medium">
                                              Requires iOS
                                              or Android.
                                            </p>
                                          )}

                                        </div>

                                        <span className="shrink-0 text-sm font-semibold tabular-nums">
                                          +
                                          {formatPrice(
                                            module.setupPrice
                                          )}
                                        </span>

                                      </label>
                                    );
                                  }
                                )}

                              </div>
                            )}

                          </div>
                        );
                      })}

                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setModuleIds([]);
                        setNotice(
                          "All optional features removed."
                        );
                      }}
                      disabled={moduleIds.length === 0}
                      className="mt-4 text-xs font-medium text-[var(--muted)] underline underline-offset-4 disabled:opacity-40"
                    >
                      Clear optional features
                    </button>

                  </div>
                )}

                {/* STEP 4 — LICENSING */}

                {step === 3 && (
                  <div>

                    <h2 className="text-2xl font-bold tracking-tight">
                      Choose your licence.
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                      Select how you want to operate and
                      maintain your marketplace after launch.
                    </p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">

                      {licensingOptions.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={licence === option.id}
                          onClick={() =>
                            setLicence(option.id)
                          }
                          className={`rounded-lg border p-5 text-left transition ${
                            licence === option.id
                              ? "border-[#FE5E04] bg-[#FE5E04]/5"
                              : "border-[var(--border)] bg-[var(--surface)] hover:border-[#FE5E04]"
                          }`}
                        >

                          <div className="flex items-start justify-between gap-3">

                            <p className="text-xs font-semibold uppercase tracking-wider text-[#C94A03] dark:text-[#FF9A62]">
                              {option.id === "managed"
                                ? "Recurring licence"
                                : "Separately quoted"}
                            </p>

                            <SelectionIndicator
                              selected={
                                licence === option.id
                              }
                            />

                          </div>

                          <h3 className="mt-4 text-lg font-semibold">
                            {option.name}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                            {option.description}
                          </p>

                          <p className="mt-5 text-2xl font-semibold tabular-nums">
                            {option.id === "managed"
                              ? formatPrice(
                                  pricing.monthlyPrice
                                )
                              : "Custom quote"}

                            {option.id === "managed" && (
                              <span className="text-xs font-normal text-[var(--muted)]">
                                /month
                              </span>
                            )}
                          </p>

                        </button>
                      ))}

                    </div>

                    {isManaged && (
                      <div className="mt-6 overflow-hidden rounded-lg border border-[var(--border)]">

                        <div className="border-b border-[var(--border)] bg-[var(--surface-soft)] p-4">

                          <h3 className="text-sm font-semibold">
                            Managed licensing tiers
                          </h3>

                          <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                            Your tier is calculated
                            automatically based on the
                            number of optional modules.
                          </p>

                        </div>

                        {licensingTiers.map((tier) => {
                          const active =
                            tier.id ===
                            pricing.licensingTier.id;

                          return (
                            <div
                              key={tier.id}
                              className={`flex items-center justify-between gap-3 border-b border-[var(--border)] p-4 last:border-b-0 ${
                                active
                                  ? "bg-[#FE5E04]/5"
                                  : "bg-[var(--surface)]"
                              }`}
                            >

                              <div>
                                <p className="text-sm font-semibold">
                                  {tier.name}

                                  {active && (
                                    <span className="ml-2 text-xs font-medium text-[#C94A03] dark:text-[#FF9A62]">
                                      Your tier
                                    </span>
                                  )}
                                </p>

                                <p className="mt-1 text-xs text-[var(--muted)]">
                                  {Number.isFinite(
                                    tier.maxModules
                                  )
                                    ? `Up to ${tier.maxModules} optional modules`
                                    : "21 or more optional modules"}
                                </p>
                              </div>

                              <p className="shrink-0 text-sm font-semibold tabular-nums">
                                {formatPrice(
                                  tier.monthlyPrice
                                )}
                                /mo
                              </p>

                            </div>
                          );
                        })}

                      </div>
                    )}

                    <p className="mt-5 text-xs leading-5 text-[var(--muted)]">
                      Both licensing options require a
                      one-time implementation investment.
                      Software usage, maintenance and support
                      rights are defined in your final
                      licensing agreement.
                    </p>

                  </div>
                )}

                {/* STEP 5 — REVIEW AND PROPOSAL */}

                {step === 4 && (
                  <div>

                    <h2 className="text-2xl font-bold tracking-tight">
                      Review your marketplace.
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                      Review your configuration and tell us
                      a little more about your project.
                    </p>

                    <div className="mt-5 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">

                      {[
                        {
                          label: "Industry",
                          value: selectedIndustry,
                          step: 0,
                        },
                        {
                          label: "Platforms",
                          value: pricing.platform.name,
                          step: 1,
                        },
                        {
                          label: "Optional features",
                          value: `${pricing.moduleCount} selected`,
                          step: 2,
                        },
                        {
                          label: "Software licence",
                          value: isManaged
                            ? `${pricing.licensingTier.name} managed licence`
                            : "Perpetual licence",
                          step: 3,
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between gap-4 border-b border-[var(--border)] p-4 last:border-b-0"
                        >

                          <div>
                            <p className="text-xs text-[var(--muted)]">
                              {item.label}
                            </p>

                            <p className="mt-1 text-sm font-semibold">
                              {item.value}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              goToStep(item.step)
                            }
                            className="text-xs font-semibold text-[#C94A03] dark:text-[#FF9A62]"
                          >
                            Edit
                          </button>

                        </div>
                      ))}

                    </div>

                    <form
                      id="marketplace-proposal"
                      onSubmit={submitProposal}
                      className="mt-7 space-y-6"
                    >

                      {/* Project information */}

                      <div>
                        <h3 className="text-lg font-semibold">
                          Your project
                        </h3>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">

                          <label>
                            <span className="mb-2 block text-sm font-medium">
                              Revenue model
                            </span>

                            <select
                              value={revenueModel}
                              onChange={(event) =>
                                setRevenueModel(
                                  event.target.value
                                )
                              }
                              className={inputClass}
                            >
                              <option value="">
                                Select revenue model
                              </option>

                              {revenueModels.map(
                                (model) => (
                                  <option
                                    key={model}
                                    value={model}
                                  >
                                    {model}
                                  </option>
                                )
                              )}
                            </select>
                          </label>

                          <label>
                            <span className="mb-2 block text-sm font-medium">
                              Target launch
                            </span>

                            <select
                              value={timeline}
                              onChange={(event) =>
                                setTimeline(
                                  event.target.value
                                )
                              }
                              className={inputClass}
                            >
                              <option value="">
                                Select timeline
                              </option>

                              {timelineOptions.map(
                                (option) => (
                                  <option
                                    key={option}
                                    value={option}
                                  >
                                    {option}
                                  </option>
                                )
                              )}
                            </select>
                          </label>

                        </div>

                      </div>

                      {/* Budget */}

                      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] p-4 sm:p-5">

                        <h3 className="text-sm font-semibold">
                          Working with a specific budget?
                        </h3>

                        <p className="mt-2 text-xs leading-5 text-[var(--text)]">
                          We can explore a phased launch
                          or alternative configuration
                          based on your available budget.
                        </p>

                        <label className="mt-4 block">

                          <span className="mb-2 block text-sm font-medium">
                            Available budget (USD)
                          </span>

                          <input
                            value={budget}
                            onChange={(event) =>
                              setBudget(event.target.value)
                            }
                            maxLength={100}
                            placeholder="e.g. $5,000 – $8,000"
                            className={inputClass}
                          />

                        </label>

                        <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">

                          <input
                            type="checkbox"
                            checked={budgetEnquiry}
                            onChange={(event) =>
                              setBudgetEnquiry(
                                event.target.checked
                              )
                            }
                            className="mt-1 h-4 w-4 shrink-0 accent-[#FE5E04]"
                          />

                          I would like to discuss a
                          budget-based implementation.

                        </label>

                      </div>

                      {/* Additional requirements */}

                      <div>

                        <h3 className="text-lg font-semibold">
                          Additional requirements
                        </h3>

                        <p className="mt-2 text-xs leading-5 text-[var(--muted)]">
                          These requirements need individual
                          assessment and are not included
                          in the current estimate.
                        </p>

                        <div className="mt-4 grid gap-2 sm:grid-cols-2">

                          {customRequirements.map(
                            (requirement) => (
                              <label
                                key={requirement}
                                className="flex cursor-pointer items-start gap-3 rounded-md border border-[var(--border)] bg-[var(--surface)] p-3 text-sm"
                              >

                                <input
                                  type="checkbox"
                                  checked={requirements.includes(
                                    requirement
                                  )}
                                  onChange={() =>
                                    toggleRequirement(
                                      requirement
                                    )
                                  }
                                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#FE5E04]"
                                />

                                {requirement}

                              </label>
                            )
                          )}

                        </div>

                        <label className="mt-4 block">

                          <span className="mb-2 block text-sm font-medium">
                            Anything else we should know?
                          </span>

                          <textarea
                            value={notes}
                            onChange={(event) =>
                              setNotes(event.target.value)
                            }
                            rows={4}
                            maxLength={3000}
                            placeholder="Tell us about your marketplace, target customers or specific business requirements."
                            className={inputClass}
                          />

                        </label>

                      </div>

                      {/* Contact information */}

                      <div className="border-t border-[var(--border)] pt-6">

                        <h3 className="text-lg font-semibold">
                          Your contact details
                        </h3>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">

                          <label>
                            <span className="mb-2 block text-sm font-medium">
                              Full name *
                            </span>

                            <input
                              required
                              autoComplete="name"
                              value={name}
                              onChange={(event) =>
                                setName(event.target.value)
                              }
                              maxLength={120}
                              className={inputClass}
                            />
                          </label>

                          <div>
                            <label htmlFor="proposal-email">
                              <span className="mb-2 block text-sm font-medium">
                                Email address *
                              </span>
                            </label>
                            <input
                              id="proposal-email"
                              required
                              type="email"
                              autoComplete="email"
                              value={email}
                              onChange={(event) => setEmail(event.target.value)}
                              onBlur={() => setEmailTouched(true)}
                              maxLength={254}
                              aria-invalid={emailTouched && !emailValid}
                              aria-describedby={emailTouched && (!emailValid || suggestedDomain) ? "proposal-email-feedback" : undefined}
                              className={`${inputClass} ${emailTouched && !emailValid ? "border-red-500" : ""}`}
                            />
                            {emailTouched && !emailValid && (
                              <p id="proposal-email-feedback" className="mt-2 text-xs text-red-600 dark:text-red-400">
                                Please enter a valid email address.
                              </p>
                            )}
                            {emailTouched && emailValid && suggestedDomain && (
                              <div id="proposal-email-feedback" className="mt-2 text-xs text-[var(--muted)]">
                                Did you mean{" "}
                                <button
                                  type="button"
                                  className="font-semibold text-[#C94A03] underline dark:text-[#FF9A62]"
                                  onClick={() => setEmail(`${email.trim().split("@")[0]}@${suggestedDomain}`)}
                                >
                                  {email.trim().split("@")[0]}@{suggestedDomain}
                                </button>
                                ?
                              </div>
                            )}
                          </div>

                          <label>
                            <span className="mb-2 block text-sm font-medium">
                              Company or business name
                            </span>

                            <input
                              autoComplete="organization"
                              value={company}
                              onChange={(event) =>
                                setCompany(
                                  event.target.value
                                )
                              }
                              maxLength={160}
                              className={inputClass}
                            />
                          </label>

                          <CountrySelector
                            value={country}
                            onChange={setCountry}
                        />

                          <label className="sm:col-span-2">
                            <span className="mb-2 block text-sm font-medium">
                              Existing website (optional)
                            </span>

                            <input
                              autoComplete="url"
                              value={website}
                              onChange={(event) =>
                                setWebsite(
                                  event.target.value
                                )
                              }
                              maxLength={500}
                              placeholder="https://"
                              className={inputClass}
                            />
                          </label>

                        </div>

                      </div>

                      {/* Basic spam trap */}

                      <div
                        aria-hidden="true"
                        className="absolute h-0 w-0 overflow-hidden opacity-0"
                      >
                        <input
                          type="text"
                          name="contact_reference"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(event) =>
                            setHoneypot(event.target.value)
                          }
                        />
                      </div>

                      <div className="border-t border-[var(--border)] pt-6">
                        <TurnstileVerification
                            onToken={setTurnstileToken}
                            resetKey={turnstileResetKey}
                    />
                </div>

                      {/* Contact permission */}

                      <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[var(--text)]">

                        <input
                          required
                          type="checkbox"
                          checked={consent}
                          onChange={(event) =>
                            setConsent(
                              event.target.checked
                            )
                          }
                          className="mt-1 h-4 w-4 shrink-0 accent-[#FE5E04]"
                        />

                        I agree that Elessen Labs may
                        contact me regarding this marketplace
                        configuration and proposal request.

                      </label>

                      {error && (
                        <p
                          role="alert"
                          className="rounded-lg border border-red-500/40 bg-red-500/5 p-4 text-sm text-red-700 dark:text-red-400"
                        >
                          {error}
                        </p>
                      )}

                      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] p-4">

                        <p className="text-xs leading-5 text-[var(--muted)]">
                          Submitting this configuration does
                          not create a purchase, contract
                          or payment obligation. Final
                          pricing and terms will be confirmed
                          in your individual proposal.
                        </p>

                      </div>

                    </form>

                  </div>
                )}

                {/* Step controls */}

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-5">

                  <button
                    type="button"
                    disabled={step === 0 || submitting}
                    onClick={() => goToStep(step - 1)}
                    className={secondaryButton}
                  >
                    ← Back
                  </button>

                  {step < 4 ? (
                    <button
                      type="button"
                      disabled={
                        step === 0 && !industryComplete
                      }
                      onClick={() => goToStep(step + 1)}
                      className={primaryButton}
                    >
                      Continue

                      <ConfigIcon
                        name="arrow"
                        className="h-4 w-4"
                      />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="marketplace-proposal"
                      disabled={
                        submitting ||
                        !consent ||
                        !turnstileToken ||
                        !name.trim() ||
                        !emailValid ||
                        !country.trim()
                      }
                      className={primaryButton}
                    >
                      {submitting
                        ? "Submitting..."
                        : "Request proposal"}

                      {!submitting && (
                        <ConfigIcon
                          name="arrow"
                          className="h-4 w-4"
                        />
                      )}
                    </button>
                  )}

                </div>

              </>
            )}

          </div>

          {/* Desktop pricing summary */}

          <aside className="sticky top-32 hidden lg:block">
            <PriceSummary />
          </aside>

        </div>

      </div>

      {/* Mobile pricing summary */}

      {!submitted && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--surface)] shadow-lg lg:hidden">

          {showMobileSummary && (
            <div className="max-h-[65vh] overflow-y-auto p-4">
              <PriceSummary />
            </div>
          )}

          <button
            type="button"
            aria-expanded={showMobileSummary}
            onClick={() =>
              setShowMobileSummary((current) => !current)
            }
            className="flex w-full items-center justify-between gap-4 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 text-left"
          >

            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                Estimated implementation
              </p>

              <p className="mt-1 text-xl font-bold text-[#C94A03] tabular-nums dark:text-[#FF9A62]">
                {formatPrice(pricing.setupTotal)}
              </p>
            </div>

            <div className="flex items-center gap-3">

              <div className="text-right">
                <p className="text-[10px] text-[var(--muted)]">
                  Software licence
                </p>

                <p className="mt-1 text-sm font-semibold">
                  {isManaged
                    ? `${formatPrice(pricing.monthlyPrice)}/mo`
                    : "Custom quote"}
                </p>
              </div>

              <ConfigIcon
                name="chevron"
                className={`h-5 w-5 transition-transform ${
                  showMobileSummary ? "" : "rotate-180"
                }`}
              />

            </div>

          </button>

        </div>
      )}

    </section>
  );
}