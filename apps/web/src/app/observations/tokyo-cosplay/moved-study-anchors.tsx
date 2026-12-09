"use client";
import { useEffect } from "react";
import { cityPath, type ReportLocale, reportBase } from "@/lib/report-locale";
export function MovedStudyAnchors({ locale }: { locale: ReportLocale }) {
  useEffect(() => {
    function followBookmark() {
      const { hash, search } = window.location;
      if (
        /^#(?:practice-globe|practice-city-[a-z0-9-]+|metro-review-notes|metro-city-archive)$/.test(
          hash,
        )
      )
        window.location.replace(cityPath(locale) + search + hash);
      else if (
        /^#question-(?:wear|shoot|attacks|privacy|rights|respect)$/.test(hash)
      )
        window.location.replace(`${reportBase}/dashboard${search}${hash}`);
    }
    followBookmark();
    window.addEventListener("hashchange", followBookmark);
    return () => window.removeEventListener("hashchange", followBookmark);
  }, [locale]);
  return null;
}
