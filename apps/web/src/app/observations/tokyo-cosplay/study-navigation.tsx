"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/language-provider";
import {
  cosplayArchiveCopy as copy,
  cosplayDashboardCopy,
  observationViews,
  publicSections,
  cosplayObservation as study,
} from "@/content/site";
import type { AuditLabels } from "@/content/tokyo-cosplay-audit";

import { cityLocaleForPath, cityPath, reportPath } from "@/lib/report-locale";

const sections = [
  [study.path, copy.article],
  [study.dashboard.path, copy.charts],
  [study.data.path, copy.data],
] as const;

export function useStudyLanguage() {
  const { language } = useLanguage();
  const index = { en: 0, zh: 1, ja: 2, de: 3, ko: 4 }[language];
  return { language, localize: (label: AuditLabels) => label[index] };
}

export function StudyNavigation({ index = false }: { index?: boolean }) {
  const pathname = usePathname();
  const { language, localize } = useStudyLanguage();
  return (
    <nav
      lang={language}
      aria-label={localize(copy.navigation)}
      className={index ? "mt-5" : "mb-7"}
    >
      {!index && (
        <Link
          className="mb-3 inline-block text-sm text-brand text-link"
          href={publicSections.observations.path}
        >
          {localize(cosplayDashboardCopy.section)}
        </Link>
      )}
      <ol className="grid max-w-3xl grid-cols-3 gap-1 rounded-xl border border-edge bg-surface-muted p-1 text-center text-sm font-medium">
        {sections.map(([path, label], i) => (
          <li className="min-w-0" key={path}>
            <Link
              data-link-control
              prefetch={false}
              href={i === 0 ? reportPath(language) : path}
              aria-current={
                (i === 0 ? reportPath(language) : path) === pathname
                  ? "page"
                  : i === 1 && cityLocaleForPath(pathname)
                    ? "true"
                    : undefined
              }
              className="flex h-full min-h-11 items-center justify-center gap-2 rounded-lg px-1 py-2 text-ink-muted [overflow-wrap:anywhere] hover:bg-surface hover:text-ink aria-[current]:bg-brand aria-[current]:text-on-brand"
            >
              {localize(label)}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function DataNavigation() {
  const { language, localize } = useStudyLanguage();
  const path = usePathname();
  return (
    <nav
      className="mb-6 flex flex-wrap gap-5 border-b border-edge text-sm"
      aria-label={localize(copy.charts)}
    >
      {(
        [
          [study.dashboard.path, observationViews.posts],
          [cityPath(language), observationViews.cities],
        ] as const
      ).map(([href, label]) => (
        <Link
          key={href}
          href={href}
          data-link-control
          aria-current={path === href ? "page" : undefined}
          className="-mb-px border-b-2 border-transparent py-2 font-medium text-ink-muted hover:text-ink aria-[current=page]:border-brand aria-[current=page]:text-ink"
        >
          {localize(label)}
        </Link>
      ))}
    </nav>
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
  const { language } = useStudyLanguage();
  const article = editions[language];
  return (
    <section
      className="mt-10 max-w-3xl rounded-3xl border border-edge bg-surface p-6 sm:p-9"
      lang={language}
    >
      <p className="text-sm font-semibold text-brand">{article.status}</p>
      <h2 className="mt-3 font-serif text-4xl tracking-tight">
        {article.name}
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
      <StudyNavigation index />
    </section>
  );
}
