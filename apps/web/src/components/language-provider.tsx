"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { publicSections, translations } from "@/content/site";
import { massieEditionForPath, massiePath } from "@/lib/massie-locale";
import { updatePageQuery, useLinkLanguage } from "@/lib/page-query";
import {
  cityLocaleForPath,
  cityPath,
  reportLocaleForPath,
  reportPath,
} from "@/lib/report-locale";

const siteLanguages = [
  { code: "en", short: "EN", name: "English" },
  { code: "zh", short: "中", name: "中文" },
  { code: "ja", short: "あ", name: "日本語" },
  { code: "de", short: "DE", name: "Deutsch" },
] as const;
const observationLanguages = [
  ...siteLanguages,
  { code: "ko", short: "한", name: "한국어" },
] as const;
type SiteLanguage = (typeof siteLanguages)[number]["code"];
type Language = (typeof observationLanguages)[number]["code"];
const koreanKey = "kiochan-observations-korean";
const storageKey = "kiochan-language";
const LanguageContext = createContext({
  language: "en" as Language,
  languages: siteLanguages as readonly (typeof observationLanguages)[number][],
  setLanguage: (_language: Language) => {},
  editionPath: (_language: Language): string | undefined => undefined,
});
function isLanguage(value: string | null): value is SiteLanguage {
  return siteLanguages.some(({ code }) => code === value);
}
export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const cityEdition = cityLocaleForPath(pathname);
  const massieEdition = massieEditionForPath(pathname);
  const edition =
    massieEdition?.locale ?? cityEdition ?? reportLocaleForPath(pathname);
  const section = publicSections.observations.path;
  const observations =
    pathname === section || pathname.startsWith(`${section}/`);
  const languages = observations ? observationLanguages : siteLanguages;
  const [siteLanguage, setLanguage] = useState<SiteLanguage>("en");
  const [korean, setKorean] = useState(false);
  const linkLanguage = useLinkLanguage();
  const shared = languages.find((item) => item.code === linkLanguage)?.code;
  const language =
    edition ?? shared ?? (observations && korean ? "ko" : siteLanguage);
  useEffect(() => {
    try {
      setKorean(localStorage.getItem(koreanKey) === "true");
      const saved = localStorage.getItem(storageKey);
      if (isLanguage(saved)) setLanguage(saved);
    } catch {
      /* Keep the default when storage is unavailable. */
    }
    const sync = (event: StorageEvent) => {
      if (event.key === koreanKey) setKorean(event.newValue === "true");
      if (event.key === storageKey)
        setLanguage(isLanguage(event.newValue) ? event.newValue : "en");
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const remember = useCallback((value: Language) => {
    setKorean(value === "ko");
    if (value !== "ko") setLanguage(value);
    try {
      if (value === "ko") localStorage.setItem(koreanKey, "true");
      else {
        localStorage.removeItem(koreanKey);
        localStorage.setItem(storageKey, value);
      }
    } catch {
      /* Selection still works without storage. */
    }
  }, []);
  useEffect(() => {
    if (edition) remember(edition);
  }, [edition, remember]);
  function editionPath(value: Language) {
    if (!edition) return;
    if (massieEdition) return massiePath(massieEdition.view, value);
    return cityEdition ? cityPath(value) : reportPath(value);
  }
  function selectLanguage(value: Language) {
    if (linkLanguage) updatePageQuery({ lang: null });
    remember(value);
    const path = editionPath(value);
    if (path && edition !== value) {
      router.replace(path + window.location.search + window.location.hash, {
        scroll: false,
      });
    }
  }
  return (
    <LanguageContext.Provider
      value={{ language, languages, editionPath, setLanguage: selectLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  const { language } = context;
  const t = useCallback(
    (text: string) =>
      language === "en" ? text : (translations[text]?.[language] ?? text),
    [language],
  );
  return { ...context, t };
}
export function Localized({ text }: { text: string }) {
  const { t } = useLanguage();
  return t(text);
}
