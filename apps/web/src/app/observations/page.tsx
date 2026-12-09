import { Localized } from "@/components/language-provider";
import { StructuredData } from "@/components/structured-data";
import { cosplayObservation, publicSections } from "@/content/site";
import { reportTranslator } from "@/content/tokyo-cosplay-report";
import { reportLocales } from "@/lib/report-locale";
import { breadcrumb, pageMetadata, publicUrl } from "@/lib/seo";

import { StudyIndexCard } from "./tokyo-cosplay/study-navigation";

const section = publicSections.observations;

export const metadata = pageMetadata(section);

export default function ObservationsPage() {
  const editions = Object.fromEntries(
    reportLocales.map((locale) => {
      const t = reportTranslator(locale);
      return [
        locale,
        {
          name: t(cosplayObservation.name),
          description: t(cosplayObservation.description),
          status: t(cosplayObservation.status),
          deadline: t("Post cutoff"),
        },
      ];
    }),
  ) as Record<
    (typeof reportLocales)[number],
    { name: string; description: string; status: string; deadline: string }
  >;
  return (
    <div className="site-container section-space">
      <StructuredData
        nodes={[
          {
            "@type": "CollectionPage",
            name: section.name,
            url: publicUrl(section.path),
            description: section.description,
          },
          breadcrumb(section),
        ]}
      />
      <header className="max-w-3xl">
        <h1 className="text-5xl font-medium tracking-tight sm:text-7xl">
          <Localized text={section.name} />
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
          <Localized text={section.description} />
        </p>
      </header>
      <StudyIndexCard editions={editions} />
    </div>
  );
}
