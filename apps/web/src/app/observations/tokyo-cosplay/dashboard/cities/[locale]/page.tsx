import { notFound } from "next/navigation";
import { StructuredData } from "@/components/structured-data";
import {
  cityPractices,
  comparisonLabels,
  cosplayPractices,
  metroSourceForms,
  observationViews,
  practiceSources,
} from "@/content/site";
import { reportTranslator } from "@/content/tokyo-cosplay-report";
import {
  cityPath,
  type ReportLocale,
  reportLocales,
} from "@/lib/report-locale";
import { pageMetadata, pageNode } from "@/lib/seo";
import { CityComparison, type ComparisonCity } from "../../../city-comparison";
import { PracticeEntries } from "../../../practice-entries";
import { StudyNavigation } from "../../../study-navigation";

export const dynamicParams = false;
export function generateStaticParams() {
  return reportLocales.map((locale) => ({ locale }));
}
type Props = { params: Promise<{ locale: string }> };
async function getLocale({ params }: Props) {
  const { locale } = await params;
  return reportLocales.find((value) => value === locale) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const locale = await getLocale(props);
  const index = reportLocales.indexOf(locale);
  const path = cityPath(locale);
  return pageMetadata({
    path,
    title: observationViews.cityTitle[index],
    description: observationViews.cityDescription[index],
    edition: { locale, pathFor: cityPath },
  });
}
export default async function CityPage(props: Props) {
  const locale = await getLocale(props);
  const i = reportLocales.indexOf(locale);
  const t = reportTranslator(locale);
  const section = cosplayPractices.find(
    (part) => part.id === "international-practice",
  );
  if (!section) notFound();
  return (
    <div lang={locale} className="site-container page-space">
      <StructuredData
        nodes={[
          pageNode({
            name: observationViews.cityTitle[i],
            path: cityPath(locale),
            description: observationViews.cityDescription[i],
            inLanguage: locale,
          }),
        ]}
      />
      <StudyNavigation view="cities" />
      <header>
        <h1 className="detail-title">{observationViews.cityTitle[i]}</h1>
        <p className="page-summary max-w-3xl">{t(section.intro)}</p>
      </header>
      <PracticeComparison items={section.items} t={t} locale={locale} />
    </div>
  );
}
function PracticeComparison({
  items,
  t,
  locale,
}: {
  items: Extract<
    (typeof cosplayPractices)[number],
    { id: "international-practice" }
  >["items"];
  t: (source: string) => string;
  locale: ReportLocale;
}) {
  const language = reportLocales.indexOf(locale);
  const copy = Object.fromEntries(
    Object.entries(comparisonLabels).map(([key, editions]) => [
      key,
      editions[language],
    ]),
  ) as Record<keyof typeof comparisonLabels, string>;
  const sourceDetails = (source: {
    href: string;
    label: string;
    originalTitle?: boolean;
    provenance?: {
      issuer: string;
      year: number;
      form: keyof typeof metroSourceForms;
    };
    archivedHref?: string;
  }) => ({
    href: source.href,
    sourceNote:
      source.provenance &&
      [
        source.provenance.issuer,
        metroSourceForms[source.provenance.form][language],
        source.provenance.year,
      ].join(" · "),
    archivedHref: source.archivedHref,
    sourceLabel: source.originalTitle ? source.label : t(source.label),
  });
  const cities: ComparisonCity[] = Object.entries(cityPractices).map(
    ([id, city]) => {
      const item = items.find((entry) => entry.city === id);
      const reviewSource =
        "metroReview" in city
          ? practiceSources[city.metroReview.source]
          : undefined;
      return {
        id,
        center: city.center,
        name: city.names[language],
        review:
          "metroReview" in city && reviewSource
            ? {
                ...city.metroReview,
                source: {
                  href: reviewSource.href,
                  label: sourceDetails(reviewSource).sourceLabel,
                },
                extra:
                  "extra" in city.metroReview
                    ? city.metroReview.extra
                    : undefined,
              }
            : undefined,
        venue: "venue" in city ? city.venue : undefined,
        rules: city.rules.map(({ source, summary, ...rule }) => ({
          ...rule,
          summary: summary[language],
          ...sourceDetails(practiceSources[source]),
        })),
        context: item ? (
          <PracticeEntries items={[item]} t={t} heading="h4" />
        ) : null,
      };
    },
  );
  const collator = new Intl.Collator(locale);
  cities.sort((a, b) => collator.compare(a.name, b.name));
  return <CityComparison cities={cities} copy={copy} />;
}
