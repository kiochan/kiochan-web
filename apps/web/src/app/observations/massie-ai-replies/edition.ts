import { notFound } from "next/navigation";
import { massieMessages } from "@/content/massie-ai-messages";
import { type MassieView, massiePath } from "@/lib/massie-locale";
import { type ReportLocale, reportLocales } from "@/lib/report-locale";
import { pageMetadata } from "@/lib/seo";

export const translatedMassieLocales = reportLocales.filter(
  (locale) => locale !== "en",
);
export type MassieEditionProps = { params: Promise<{ locale: string }> };

export function massieViews(locale: ReportLocale) {
  const copy = massieMessages[locale];
  return {
    label: copy.ui.views,
    links: [
      { path: massiePath("article", locale), label: copy.articleLabel },
      { path: massiePath("dashboard", locale), label: copy.dashboard.name },
    ],
  };
}

export async function getMassieLocale({ params }: MassieEditionProps) {
  const { locale } = await params;
  return (
    translatedMassieLocales.find((value) => value === locale) ?? notFound()
  );
}

export function massieMetadata(view: MassieView, locale: ReportLocale) {
  const copy = massieMessages[locale];
  const { title, description } = view === "article" ? copy : copy.dashboard;
  const path = massiePath(view, locale);
  return pageMetadata({
    path,
    title,
    description,
    type: view === "article" ? "article" : "website",
    edition: { locale, pathFor: (code) => massiePath(view, code) },
  });
}
