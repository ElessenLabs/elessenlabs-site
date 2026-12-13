
"use client";

import Script from "next/script";
import { useConsent } from "./ConsentProvider";

const GOOGLE_ANALYTICS_ID = "G-X5S5S1HR9S";
const CLARITY_PROJECT_ID = "xlccmq9bsc";

export default function AnalyticsScripts() {
  const { preferences, hasConsent } = useConsent();

  if (!hasConsent) {
    return null;
  }

  return (
    <>
      {/* Google Analytics */}

      {preferences.analytics && (
        <>
          <Script
            id="google-analytics"
            strategy="afterInteractive"
          >
            {`
              window["ga-disable-${GOOGLE_ANALYTICS_ID}"] = false;

              window.dataLayer = window.dataLayer || [];

              function gtag() {
                window.dataLayer.push(arguments);
              }

              window.gtag = gtag;

              gtag("consent", "default", {
                analytics_storage: "granted",
                ad_storage: "denied",
                ad_user_data: "denied",
                ad_personalization: "denied"
              });

              gtag("js", new Date());

              gtag("config", "${GOOGLE_ANALYTICS_ID}", {
                allow_google_signals: false,
                allow_ad_personalization_signals: false,
                anonymize_ip: true
              });
            `}
          </Script>

          <Script
            id="google-analytics-library"
            src={"https://www.googletagmanager.com/gtag/js?id=" + GOOGLE_ANALYTICS_ID}
            strategy="afterInteractive"
        />
        </>
      )}

      {/* Microsoft Clarity */}

      {preferences.behavioural && (
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
        >
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){
                (c[a].q=c[a].q||[]).push(arguments)
              };

              t=l.createElement(r);
              t.async=1;
              t.src="https://www.clarity.ms/tag/"+i;

              y=l.getElementsByTagName(r)[0];
              y.parentNode.insertBefore(t,y);
            })(
              window,
              document,
              "clarity",
              "script",
              "${CLARITY_PROJECT_ID}"
            );

            window.clarity("consentv2", {
              ad_Storage: "denied",
              analytics_Storage: "granted"
            });
          `}
        </Script>
      )}
    </>
  );
}
