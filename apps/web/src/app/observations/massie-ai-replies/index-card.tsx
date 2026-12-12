"use client";

import { useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import type { ReportLocale } from "@/lib/report-locale";
import { StudyLinks } from "../study-links";
import type { massieViews } from "./edition";
import { StudyArt } from "./study-art";

type IndexEdition = {
  locale: ReportLocale;
  name: string;
  description: string;
  views: ReturnType<typeof massieViews>;
};

export function MassieIndexCard({ editions }: { editions: IndexEdition[] }) {
  const { language } = useLanguage();
  const edition =
    editions.find(({ locale }) => locale === language) ?? editions[0];
  return (
    <article
      lang={edition.locale}
      className="surface-panel panel-link study-card"
    >
      <div className="study-media">
        <StudyArt />
      </div>
      <div className="study-description">
        <h2>
          <PageLink
            data-link-control
            href={edition.views.links[0].path}
            className="hover:text-brand"
          >
            {edition.name}
          </PageLink>
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-ink-muted">
          {edition.description}
        </p>
        <StudyLinks {...edition.views} />
      </div>
    </article>
  );
}
