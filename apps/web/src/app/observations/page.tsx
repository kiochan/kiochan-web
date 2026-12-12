import { Localized } from "@/components/language-provider";
import { SectionIntro } from "@/components/section-intro";
import { StructuredData } from "@/components/structured-data";
import { massieMessages } from "@/content/massie-ai-messages";
import {
  cosplayObservation,
  massieObservation,
  publicSections,
} from "@/content/site";
import { reportTranslator } from "@/content/tokyo-cosplay-report";
import { reportLocales } from "@/lib/report-locale";
import { collectionNode, pageMetadata } from "@/lib/seo";

import { massieViews } from "./massie-ai-replies/edition";
import { MassieIndexCard } from "./massie-ai-replies/index-card";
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
  const massieEditions = reportLocales.map((locale) => {
    const copy = massieMessages[locale];
    return {
      locale,
      name: copy.name,
      description: copy.description,
      views: massieViews(locale),
    };
  });
  return (
    <div className="site-container page-space">
      <StructuredData
        nodes={[
          collectionNode(section, [
            { name: massieMessages.en.name, path: massieObservation.path },
            { name: cosplayObservation.name, path: cosplayObservation.path },
          ]),
        ]}
      />
      <SectionIntro
        section="observations"
        title={<Localized text={section.name} />}
      >
        <p className="page-summary">
          <Localized text={section.description} />
        </p>
      </SectionIntro>
      <div className="mt-8 grid gap-6">
        <MassieIndexCard editions={massieEditions} />
        <StudyIndexCard editions={editions} />
      </div>
    </div>
  );
}
