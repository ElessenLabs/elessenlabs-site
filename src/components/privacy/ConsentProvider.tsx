
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";

export type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  behavioural: boolean;
};

type ConsentContextValue = {
  preferences: CookiePreferences;
  hasConsent: boolean;
  openCookieSettings: () => void;
};

const STORAGE_KEY = "elessen-cookie-preferences";


function clearTrackingCookies(
  preferences: CookiePreferences
) {
  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim());

  const hostname = window.location.hostname;
  const parts = hostname.split(".");

  const domains = new Set<string>([""]);

  for (let i = 0; i < parts.length - 1; i++) {
    const domain = parts.slice(i).join(".");
    domains.add(domain);
    domains.add("." + domain);
  }

  cookieNames.forEach((name) => {
    const isGoogleAnalytics =
      name === "_ga" ||
      name.startsWith("_ga_") ||
      name === "_gid" ||
      name.startsWith("_gat");

    const isClarity =
      name === "_clck" ||
      name === "_clsk";

    const shouldRemove =
      (!preferences.analytics && isGoogleAnalytics) ||
      (!preferences.behavioural && isClarity);

    if (!shouldRemove) {
      return;
    }

    domains.forEach((domain) => {
      document.cookie =
        name +
        "=; Max-Age=0; " +
        "expires=Thu, 01 Jan 1970 00:00:00 GMT; " +
        "path=/" +
        (domain ? "; domain=" + domain : "");
    });
  });
}


const DEFAULT_PREFERENCES: CookiePreferences = {
  necessary: true,
  analytics: false,
  behavioural: false,
};

const ConsentContext =
  createContext<ConsentContextValue | null>(null);

export function ConsentProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [preferences, setPreferences] =
    useState<CookiePreferences>(DEFAULT_PREFERENCES);

  const [draft, setDraft] =
    useState<CookiePreferences>(DEFAULT_PREFERENCES);

  const [hasConsent, setHasConsent] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);

        if (
          typeof parsed.analytics === "boolean" &&
          typeof parsed.behavioural === "boolean"
        ) {
          const saved: CookiePreferences = {
            necessary: true,
            analytics: parsed.analytics,
            behavioural: parsed.behavioural,
          };

          setPreferences(saved);
          setDraft(saved);
          setHasConsent(true);
        } else {
          setIsOpen(true);
        }
      } else {
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
    }

    setMounted(true);
  }, []);

  function savePreferences(next: CookiePreferences) {
    const changed =
      preferences.analytics !== next.analytics ||
      preferences.behavioural !== next.behavioural;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next)
      );

      localStorage.removeItem(
        "elessen-analytics-consent"
      );
    } catch {
      // Preferences remain available for this page.
    }

    const browser = window as typeof window & {
      gtag?: (...args: unknown[]) => void;
      clarity?: (...args: unknown[]) => void;
      "ga-disable-G-X5S5S1HR9S"?: boolean;
    };

    browser["ga-disable-G-X5S5S1HR9S"] =
      !next.analytics;

    browser.gtag?.("consent", "update", {
      analytics_storage: next.analytics
        ? "granted"
        : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    browser.clarity?.("consentv2", {
      analytics_Storage: next.behavioural
        ? "granted"
        : "denied",
      ad_Storage: "denied",
    });

    clearTrackingCookies(next);

    setPreferences(next);
    setDraft(next);
    setHasConsent(true);
    setIsOpen(false);

    // Reload when previously loaded trackers
    // need to be stopped after consent withdrawal.
    if (
      changed &&
      (
        (preferences.analytics && !next.analytics) ||
        (preferences.behavioural && !next.behavioural)
      )
    ) {
      window.location.reload();
    }
  }

  function openCookieSettings() {
    setDraft(preferences);
    setIsOpen(true);
  }

  return (
    <ConsentContext.Provider
      value={{
        preferences,
        hasConsent,
        openCookieSettings,
      }}
    >
      {children}

      {mounted && isOpen && (
        <section
          role="dialog"
          aria-label="Cookie preferences"
          className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-h-[85vh] max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#4E5964] p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:bottom-6 sm:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FE5E04]">
            Privacy & Cookie Preferences
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            Your privacy matters.
          </h2>

          <p className="mt-3 text-sm leading-6 text-white/80">
            We use essential technologies to keep our
            website functioning. With your permission,
            we also use analytics and behavioural
            insights to improve your experience.
          </p>

          <div className="mt-6 divide-y divide-white/15">

            <div className="flex items-center justify-between gap-5 py-4">
              <div>
                <p className="font-semibold">
                  Strictly necessary
                </p>
                <p className="mt-1 text-xs leading-5 text-white/65">
                  Essential functionality and privacy
                  preferences.
                </p>
              </div>

              <span className="shrink-0 text-xs font-semibold text-white/70">
                Always active
              </span>
            </div>

            <label className="flex cursor-pointer items-center justify-between gap-5 py-4">
              <div>
                <p className="font-semibold">
                  Website analytics
                </p>
                <p className="mt-1 text-xs leading-5 text-white/65">
                  Google Analytics helps us understand
                  traffic, engagement and website usage.
                </p>
              </div>

              <input
                type="checkbox"
                checked={draft.analytics}
                onChange={(event) =>
                  setDraft({
                    ...draft,
                    analytics: event.target.checked,
                  })
                }
                className="h-5 w-5 shrink-0 accent-[#FE5E04]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-5 py-4">
              <div>
                <p className="font-semibold">
                  Behavioural insights
                </p>
                <p className="mt-1 text-xs leading-5 text-white/65">
                  Microsoft Clarity helps us understand
                  interactions, heatmaps and session
                  recordings.
                </p>
              </div>

              <input
                type="checkbox"
                checked={draft.behavioural}
                onChange={(event) =>
                  setDraft({
                    ...draft,
                    behavioural: event.target.checked,
                  })
                }
                className="h-5 w-5 shrink-0 accent-[#FE5E04]"
              />
            </label>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() =>
                savePreferences({
                  necessary: true,
                  analytics: true,
                  behavioural: true,
                })
              }
              className="rounded-xl bg-[#FE5E04] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#E95404]"
            >
              Accept all
            </button>

            <button
              type="button"
              onClick={() =>
                savePreferences(DEFAULT_PREFERENCES)
              }
              className="rounded-xl border border-white/40 px-4 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              Necessary only
            </button>

            <button
              type="button"
              onClick={() => savePreferences(draft)}
              className="rounded-xl border border-white/40 px-4 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              Save preferences
            </button>
          </div>

          <p className="mt-4 text-xs leading-5 text-white/55">
            You can change your preferences at any time
            using Cookie settings in the website footer.
          </p>
        </section>
      )}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);

  if (!context) {
    throw new Error(
      "useConsent must be used within ConsentProvider."
    );
  }

  return context;
}
