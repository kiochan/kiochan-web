export const reportLocales = ["en", "zh", "ja", "de", "ko"] as const;
export type ReportLocale = (typeof reportLocales)[number];
export const languageNames = {
  en: "English",
  zh: "中文",
  ja: "日本語",
  de: "Deutsch",
  ko: "한국어",
} as const;
export const reportBase = "/observations/tokyo-cosplay";
export function reportPath(locale: ReportLocale) {
  return locale === "en" ? reportBase : `${reportBase}/${locale}`;
}
export function reportLocaleForPath(path: string) {
  return reportLocales.find((locale) => reportPath(locale) === path);
}

export function cityPath(locale: ReportLocale) {
  return `${reportBase}/dashboard/cities/${locale}`;
}
export function cityLocaleForPath(path: string) {
  return reportLocales.find((locale) => cityPath(locale) === path);
}
