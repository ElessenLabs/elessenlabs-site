
const CONSENT_STORAGE_KEY = "elessen-cookie-preferences";

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-X5S5S1HR9S"?: boolean;
};

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const stored = localStorage.getItem(
      CONSENT_STORAGE_KEY
    );

    if (!stored) {
      return false;
    }

    const preferences = JSON.parse(stored);

    return preferences.analytics === true;
  } catch {
    return false;
  }
}

export const trackEvent = (
  eventName: string,
  params?: Record<string, unknown>
) => {
  if (
    typeof window === "undefined" ||
    !hasAnalyticsConsent()
  ) {
    return;
  }

  const browser = window as AnalyticsWindow;

  if (
    browser["ga-disable-G-X5S5S1HR9S"] ||
    typeof browser.gtag !== "function"
  ) {
    return;
  }

  browser.gtag("event", eventName, {
    ...params,
  });
};
