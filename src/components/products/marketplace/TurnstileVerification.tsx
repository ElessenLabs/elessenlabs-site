"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

type TurnstileAPI = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme: "light" | "dark" | "auto";
      size: "flexible";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    }
  ) => string;
  remove: (widgetId: string) => void;
};

type Props = {
  onToken: (token: string) => void;
  resetKey: number;
};

function getTurnstile() {
  return (
    window as Window & {
      turnstile?: TurnstileAPI;
    }
  ).turnstile;
}

export default function TurnstileVerification({
  onToken,
  resetKey,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    const api = getTurnstile();

    if (!ready || !api || !containerRef.current || !siteKey) {
      return;
    }

    onToken("");

    const widgetId = api.render(containerRef.current, {
      sitekey: siteKey,
      action: "marketplace_proposal",
      theme: "auto",
      size: "flexible",

      callback: (token) => {
        setError("");
        onToken(token);
      },

      "expired-callback": () => {
        onToken("");
        setError(
          "Security verification expired. Please verify again."
        );
      },

      "error-callback": () => {
        onToken("");
        setError(
          "Security verification failed. Please try again."
        );
      },
    });

    return () => {
      api.remove(widgetId);
      onToken("");
    };
  }, [ready, siteKey, resetKey, retry, onToken]);

  return (
    <div className="space-y-3">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
        onError={() => {
          onToken("");
          setError(
            "Unable to load security verification."
          );
        }}
      />

      <p className="text-sm font-medium">
        Security verification
      </p>

      {!siteKey ? (
        <p className="text-xs text-red-600 dark:text-red-400">
          Security verification is temporarily unavailable.
        </p>
      ) : (
        <div ref={containerRef} className="w-full" />
      )}

      {error && (
        <div role="alert" className="space-y-2">
          <p className="text-xs text-red-600 dark:text-red-400">
            {error}
          </p>

          <button
            type="button"
            onClick={() => {
              setError("");
              if (ready) {
                setRetry((current) => current + 1);
              } else {
                window.location.reload();
              }
            }}
            className="text-xs font-semibold underline"
          >
            Retry verification
          </button>
        </div>
      )}

      <p className="text-xs leading-5 text-[var(--muted)]">
        Protected by Cloudflare Turnstile to prevent
        automated and fraudulent submissions.
      </p>
    </div>
  );
}