import { massieObservation } from "../content/site.ts";
import { type ReportLocale, reportLocales } from "./report-locale.ts";

export type MassieView = "article" | "dashboard";

export function massiePath(view: MassieView, locale: ReportLocale) {
  const base =
    view === "article"
      ? massieObservation.path
      : massieObservation.dashboard.path;
  return locale === "en" ? base : `${base}/${locale}`;
}

export function massieEditionForPath(path: string) {
  for (const view of ["article", "dashboard"] as const) {
    const locale = reportLocales.find(
      (code) => massiePath(view, code) === path,
    );
    if (locale) return { view, locale };
  }
}

export const internationalLocales = {
  en: "en-GB",
  zh: "zh-CN",
  ja: "ja-JP",
  de: "de-DE",
  ko: "ko-KR",
} as const;
