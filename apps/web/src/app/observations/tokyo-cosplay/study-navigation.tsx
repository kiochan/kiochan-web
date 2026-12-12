"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { PageBreadcrumbs } from "@/components/page-breadcrumbs";
import {
  cosplayArchiveCopy as copy,
  observationViews,
  publicSections,
  cosplayObservation as study,
} from "@/content/site";
import type { AuditLabels } from "@/content/tokyo-cosplay-audit";
import { cityPath, reportLocales, reportPath } from "@/lib/report-locale";
import { StudyLinks } from "../study-links";

type StudyView = "article" | "dashboard" | "cities" | "archive";

const ancestors: Record<StudyView, readonly StudyView[]> = {
  article: [],
  dashboard: ["article"],
  cities: ["article", "dashboard"],
  archive: ["article"],
};

export function useStudyLanguage() {
  const { language } = useLanguage();
  const index = reportLocales.indexOf(language);
  return { language, localize: (label: AuditLabels) => label[index] };
}

function useStudyPages() {
  const { language, localize } = useStudyLanguage();
  const pages = {
    article: {
      path: reportPath(language),
      name: localize(observationViews.study),
    },
    dashboard: { path: study.dashboard.path, name: localize(copy.charts) },
    cities: {
      path: cityPath(language),
      name: localize(observationViews.cities),
    },
    archive: { path: study.data.path, name: localize(copy.data) },
  };
  const links = (["article", "dashboard", "cities", "archive"] as const).map(
    (view) => ({
      path: pages[view].path,
      label: view === "article" ? localize(copy.article) : pages[view].name,
      short: localize(observationViews.shortLinks[view]),
    }),
  );
  return {
    language,
    pages,
    views: { links, label: localize(copy.navigation) },
  };
}

export function StudyNavigation({ view }: { view: StudyView }) {
  const { pages, views } = useStudyPages();
  return (
    <>
      <PageBreadcrumbs
        className="mb-1 sm:mb-1"
        parents={[
          publicSections.observations,
          ...ancestors[view].map((page) => pages[page]),
        ]}
        current={pages[view]}
      />
      <StudyLinks current={pages[view].path} {...views} />
    </>
  );
}
export function StudyIndexCard({
  editions,
}: {
  editions: Record<
    ReturnType<typeof useStudyLanguage>["language"],
    { name: string; description: string; status: string; deadline: string }
  >;
}) {
  const { language, views } = useStudyPages();
  const article = editions[language];
  return (
    <section className="surface-panel panel-link study-card" lang={language}>
      <div className="study-media">
        <Image
          unoptimized
          src={study.cover.src}
          alt=""
          width={study.cover.width}
          height={study.cover.height}
          className="absolute inset-0 size-full object-cover object-[50%_25%]"
        />
      </div>
      <div className="study-description">
        <p className="text-sm font-semibold text-brand">{article.status}</p>
        <h2 className="mt-3">
          <PageLink
            data-link-control
            href={views.links[0].path}
            className="hover:text-brand"
          >
            {article.name}
          </PageLink>
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-ink-muted">
          {article.description}
        </p>
        <p className="mt-4 text-sm text-ink-muted">
          {article.deadline} ·{" "}
          <time dateTime={study.cutoff}>
            {new Intl.DateTimeFormat(language, {
              timeZone: "Asia/Tokyo",
              year: "numeric",
              month: "long",
              day: "numeric",
            }).format(new Date(study.cutoff))}{" "}
            · 18:00 JST
          </time>
        </p>
        <StudyLinks {...views} />
      </div>
    </section>
  );
}
