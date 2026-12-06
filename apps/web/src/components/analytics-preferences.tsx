"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";

const measurementId = "G-N9ET3B07L0";
const preferenceKey = "kiochan-analytics";
const disableKey = `ga-disable-${measurementId}` as const;

type Preference = "allowed" | "denied";
type GoogleAnalyticsWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
  [disableKey]?: boolean;
};

function readPreference(value: string | null): Preference | null {
  return value === "allowed" || value === "denied" ? value : null;
}

function cleanReferrer() {
  if (!document.referrer) return "";
  const referrer = new URL(document.referrer);
  return referrer.origin === location.origin
    ? referrer.origin + referrer.pathname
    : referrer.origin;
}

export function AnalyticsPreferences() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [preference, setPreference] = useState<Preference | null>(null);
  const lastLocation = useRef("");
  const initialized = useRef(false);

  useEffect(() => {
    if (location.hostname !== "kiochan.one" || location.protocol !== "https:")
      return;

    setAvailable(true);
    try {
      setPreference(readPreference(localStorage.getItem(preferenceKey)));
    } catch {
      // The visitor can still make a choice for the current page.
    }

    function syncPreference(event: StorageEvent) {
      if (event.key === preferenceKey || event.key === null)
        setPreference(readPreference(event.newValue));
    }

    window.addEventListener("storage", syncPreference);
    return () => window.removeEventListener("storage", syncPreference);
  }, []);

  useEffect(() => {
    if (!available) return;

    const analytics = window as GoogleAnalyticsWindow;
    analytics[disableKey] = preference !== "allowed";
    if (preference !== "allowed") {
      lastLocation.current = "";
      if (initialized.current)
        analytics.gtag?.("consent", "update", { analytics_storage: "denied" });
      return;
    }

    const pageLocation = location.origin + (pathname ?? location.pathname);
    if (lastLocation.current === pageLocation) return;

    const pageReferrer = lastLocation.current || cleanReferrer();
    if (!initialized.current) {
      analytics.dataLayer ??= [];
      analytics.gtag = function () {
        // biome-ignore lint/complexity/noArguments: Preserve the Google tag command format.
        analytics.dataLayer?.push(arguments);
      };
      analytics.gtag("consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      });
      analytics.gtag("consent", "update", { analytics_storage: "granted" });
      analytics.gtag("js", new Date());
      // The Google tag counts the initial view. Send later route views below.
      analytics.gtag("config", measurementId, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: pageLocation,
        page_referrer: pageReferrer,
      });

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.append(script);
      initialized.current = true;
    } else {
      if (!lastLocation.current)
        analytics.gtag?.("consent", "update", { analytics_storage: "granted" });

      analytics.gtag?.("set", {
        page_location: pageLocation,
        page_referrer: pageReferrer,
      });
      analytics.gtag?.("event", "page_view", { send_to: measurementId });
    }
    lastLocation.current = pageLocation;
  }, [available, pathname, preference]);

  function choose(value: Preference) {
    (window as GoogleAnalyticsWindow)[disableKey] = value === "denied";
    setPreference(value);
    setOpen(false);
    try {
      localStorage.setItem(preferenceKey, value);
    } catch {
      // Honor the choice for the current page when storage is unavailable.
    }
  }

  if (!available) return null;

  return (
    <>
      <button
        type="button"
        className="text-link"
        aria-controls="analytics-preferences"
        aria-expanded={open || preference === null}
        onClick={() => setOpen(true)}
      >
        {t("Analytics preferences")}
      </button>
      {open || preference === null ? (
        <aside
          id="analytics-preferences"
          aria-labelledby="analytics-preferences-title"
          className="fixed inset-x-4 bottom-4 z-50 max-w-md rounded-lg border border-edge bg-surface p-4 text-ink shadow-lg sm:right-auto"
        >
          <h2 id="analytics-preferences-title" className="font-semibold">
            {t("Analytics preferences")}
          </h2>
          <p className="mt-2 text-ink-muted">
            {t(
              "This site counts total page views without cookies. Allow Google Analytics to also measure website usage with cookies? You can change your choice in the footer.",
            )}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-md border border-edge px-3 py-2"
              onClick={() => choose("denied")}
            >
              {t("Decline analytics")}
            </button>
            <button
              type="button"
              className="rounded-md border border-edge px-3 py-2"
              onClick={() => choose("allowed")}
            >
              {t("Allow analytics")}
            </button>
          </div>
        </aside>
      ) : null}
    </>
  );
}
