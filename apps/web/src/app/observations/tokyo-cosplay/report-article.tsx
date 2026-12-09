import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import {
  comparisonLabels,
  cosplayObservation,
  cosplayPractices,
  observationViews,
  practiceNavigation,
  practiceSources,
  publicSections,
} from "@/content/site";
import { reportTranslator } from "@/content/tokyo-cosplay-report";
import {
  cityPath,
  languageNames,
  type ReportLocale,
  reportLocales,
  reportPath,
} from "@/lib/report-locale";
import { breadcrumb, pageMetadata, publicUrl } from "@/lib/seo";
import { MovedStudyAnchors } from "./moved-study-anchors";
import { PracticeEntries } from "./practice-entries";
import { StudyNavigation } from "./study-navigation";

const study = cosplayObservation;
const section = publicSections.observations;
const ogLocales = {
  en: "en_US",
  zh: "zh_CN",
  ja: "ja_JP",
  de: "de_DE",
  ko: "ko_KR",
};
export function reportMetadata(locale: ReportLocale): Metadata {
  const t = reportTranslator(locale);
  const path = reportPath(locale);
  const base = pageMetadata({
    path,
    title: locale === "en" ? study.title : t(study.name),
    description: t(study.description),
  });
  return {
    ...base,
    alternates: {
      canonical: publicUrl(path),
      languages: {
        ...Object.fromEntries(
          reportLocales.map((lang) => [lang, publicUrl(reportPath(lang))]),
        ),
        "x-default": publicUrl(study.path),
      },
    },
    openGraph: {
      ...base.openGraph,
      type: "article",
      locale: ogLocales[locale],
    },
  };
}

function PracticeSection({
  locale,
  section,
  t,
}: {
  t: (source: string) => string;
  section: (typeof cosplayPractices)[number];
  locale: ReportLocale;
}) {
  const arrival =
    section.id === "international-practice"
      ? section.items.find((item) => item.city === "copenhagen")
      : undefined;
  const index = reportLocales.indexOf(locale);
  return (
    <section id={section.id} className="scroll-mt-36">
      <h2 className="text-3xl font-medium tracking-tight">
        {t(section.title)}
      </h2>
      {section.id === "international-practice" ? (
        <div className="article-copy mt-4">
          <p>{observationViews.cityFinding[index]}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {(
              [
                "londonCostume",
                "taipeiDressNotice",
                "saoPauloCarnival",
              ] as const
            ).map((key) => (
              <a key={key} href={practiceSources[key].href}>
                {practiceSources[key].label}
              </a>
            ))}
          </p>
          {arrival && (
            <>
              <p>{t(arrival.text)}</p>
              <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {arrival.sources.map((key) => (
                  <a href={practiceSources[key].href} key={key}>
                    {t(practiceSources[key].label)}
                  </a>
                ))}
              </p>
            </>
          )}
          <Link className="text-link text-sm" href={cityPath(locale)}>
            {comparisonLabels.globeTitle[index]}
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink-muted">
            {t(section.intro)}
          </p>
          <PracticeEntries items={section.items} t={t} heading="h3" />
        </>
      )}
    </section>
  );
}

export function ReportArticle({ locale }: { locale: ReportLocale }) {
  const t = reportTranslator(locale);
  const index = reportLocales.indexOf(locale);
  const cutoff =
    locale === "en"
      ? study.cutoffLabel
      : `${new Intl.DateTimeFormat(locale, {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
          timeZone: "Asia/Tokyo",
        }).format(new Date(study.cutoff))} JST`;
  return (
    <article className="site-container section-space" lang={locale}>
      <StructuredData
        nodes={[
          {
            "@type": "Article",
            headline: t(study.name),
            description: t(study.description),
            inLanguage: locale,
            mainEntityOfPage: publicUrl(reportPath(locale)),
          },
          breadcrumb(section, {
            name: t(study.name),
            path: reportPath(locale),
          }),
        ]}
      />
      <StudyNavigation />
      <MovedStudyAnchors locale={locale} />
      <header className="relative overflow-hidden rounded-3xl border border-edge bg-surface px-5 py-7 sm:px-9 sm:py-10">
        <nav
          aria-label={t("Report language")}
          className="mb-7 flex flex-wrap gap-1"
        >
          {reportLocales.map((code) => (
            <Link
              key={code}
              href={reportPath(code)}
              data-link-control
              hrefLang={code}
              lang={code}
              aria-current={code === locale ? "page" : undefined}
              className="rounded-full border border-transparent px-3 py-1.5 text-sm text-ink-muted hover:border-edge hover:text-ink aria-[current=page]:border-edge aria-[current=page]:bg-canvas aria-[current=page]:font-semibold aria-[current=page]:text-ink"
            >
              {languageNames[code]}
            </Link>
          ))}
        </nav>
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(16rem,.7fr)] lg:gap-14">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-wider text-brand">
              {t("Post cutoff")} · <time dateTime={study.cutoff}>{cutoff}</time>
            </p>
            <h1 className="max-w-3xl text-balance font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
              {t(study.name)}
            </h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink">
              {t(study.purpose)}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {t(study.lead)}
            </p>
          </div>
          <figure className="mx-auto w-full max-w-sm">
            <Image
              src={study.cover.src}
              alt={t(study.cover.alt)}
              width={study.cover.width}
              height={study.cover.height}
              preload
              unoptimized
              className="block h-auto w-full rounded-xl border border-edge"
            />
            <figcaption className="mt-2 text-sm leading-relaxed text-ink-muted">
              <p>{t(study.cover.caption)}</p>
              <a className="text-link" href={study.sources.original}>
                {t("Original post on X")}
              </a>
            </figcaption>
          </figure>
        </div>
      </header>
      <div className="mt-9 grid items-start gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <nav
          aria-label={t("In this study")}
          className="flex flex-wrap gap-x-5 gap-y-2 border-y border-edge py-4 text-sm text-brand lg:sticky lg:top-24 lg:grid lg:gap-y-3 lg:border-y-0 lg:border-s-2 lg:py-0 lg:ps-4"
        >
          <strong className="w-full text-ink">{t("In this study")}</strong>
          {cosplayPractices.map(({ id }) => (
            <a key={id} className="text-link" href={`#${id}`}>
              {practiceNavigation[id][index]}
            </a>
          ))}
          <a className="text-link" href="#culture">
            {t(study.cultureReview.title)}
          </a>
          <a className="text-link" href="#arguments">
            {t("Arguments and hostility targets")}
          </a>
          <a className="text-link" href="#sentiment">
            {t("Stance by question and overall tone")}
          </a>
          <a className="text-link" href="#evidence">
            {t("Evidence")}
          </a>
          <a className="text-link" href="#hypotheses">
            {t("Hypotheses")}
          </a>
          <a className="text-link" href="#sample">
            {t("Coverage")}
          </a>
          <a className="text-link" href="#methods">
            {t("Methods")}
          </a>
        </nav>
        <div className="min-w-0 max-w-4xl space-y-14 sm:space-y-20">
          {cosplayPractices.map((part) => (
            <PracticeSection
              key={part.id}
              section={part}
              t={t}
              locale={locale}
            />
          ))}
          <section id="culture" className="scroll-mt-24">
            <h2 className="text-3xl font-medium tracking-tight">
              {t(study.cultureReview.title)}
            </h2>
            <h3 className="mt-4 text-xl font-medium">
              {t(study.cultureReview.question)}
            </h3>
            <div className="article-copy mt-4">
              {study.cultureReview.findings.map((finding) => (
                <p key={finding}>{t(finding)}</p>
              ))}
              <p>{t(study.cultureReview.method)}</p>
            </div>
            <ul className="mt-5 grid gap-2 border-t border-edge pt-4 text-sm text-brand sm:grid-cols-2">
              {study.cultureReview.sources.map(({ label, id }) => (
                <li key={id}>
                  <a
                    href={`https://x.com/i/status/${id}`}
                    className="text-link"
                  >
                    {t(label)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section id="arguments" className="scroll-mt-24">
            <h2 className="text-3xl font-medium tracking-tight">
              {t("What people argued and whom they targeted")}
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              {t(
                "The close reading covers all 665 third-party records, with a main argument for each readable post and a source link for every record. Hostile wording was reviewed for its target separately.",
              )}
            </p>
            <div className="mt-5 divide-y divide-edge border-y border-edge">
              {study.argumentAnalysis.map(({ label, text, links }) => (
                <section key={label} className="py-5">
                  <h3 className="text-lg font-medium">{t(label)}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">
                    {t(text)}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-brand">
                    {links.map(({ label, id }) => (
                      <li key={id}>
                        <a
                          className="text-link"
                          href={`https://x.com/i/status/${id}`}
                        >
                          {t(label)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>
          <section id="sentiment" className="scroll-mt-24">
            <h2 className="text-3xl font-medium tracking-tight">
              {t("What positions did writers take on each question?")}
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              {observationViews.stanceFinding[index]}
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              {t(study.questionExample.label)}{" "}
              <a
                className="text-brand text-link"
                href={`https://x.com/i/status/${study.questionExample.id}`}
              >
                {t("Read the Japanese post")}
              </a>
            </p>
            <div className="article-copy mt-5">
              <p>{t(study.stance)}</p>
              <p>{t(study.comparison)}</p>
              <p>{t(study.engagement)}</p>
            </div>
          </section>
          <section id="evidence" className="scroll-mt-24">
            <h2 className="text-3xl font-medium tracking-tight">
              {t("What the evidence supports")}
            </h2>
            <div className="mt-5 divide-y divide-edge border-y border-edge">
              {study.evidence.map(({ label, text, links }) => (
                <section key={label} className="py-5">
                  <h3 className="text-lg font-medium">{t(label)}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">
                    {t(text)}
                  </p>
                  {links.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-brand">
                      {links.map(({ label, source }) => (
                        <li key={source}>
                          <a className="text-link" href={study.sources[source]}>
                            {t(label)}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </section>
          <section id="hypotheses" className="scroll-mt-24">
            <h2 className="text-3xl font-medium tracking-tight">
              {t("Research hypotheses")}
            </h2>
            <dl className="mt-5 divide-y divide-edge border-y border-edge">
              {study.findings.map(({ label, result, text }) => (
                <div key={label} className="py-5">
                  <dt className="font-medium">{t(label)}</dt>
                  <dd className="mt-2 leading-relaxed text-ink-muted">
                    <strong className="font-medium text-ink">
                      {t(result)}.
                    </strong>{" "}
                    {t(text)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="sample" className="scroll-mt-24">
            <h2 className="text-3xl font-medium tracking-tight">
              {t("What was captured")}
            </h2>
            <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-y border-edge py-3 text-sm">
              {study.coverage.map(({ label, value }) => (
                <div key={label} className="flex items-baseline gap-2">
                  <dt className="text-ink-muted">{t(label)}</dt>
                  <dd className="font-semibold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="article-copy mt-5">
              <p>{t(study.collection)}</p>
              <p>
                {t(study.coverageNote)}{" "}
                <a href={study.sources.mirror}>{t("Public mirror")}</a>
              </p>
              <h3>{t("Which text did we analyze?")}</h3>
              <p>{t(study.wording)}</p>
              <p>{t(study.revision)}</p>
              <p>
                <a href="https://x.com/i/status/2128668192620810440">
                  {t("Spanish summary")}
                </a>
                {" · "}
                <a href="https://x.com/i/status/2128480478936408567">
                  {t("Korean post about street cosplay")}
                </a>
                {" · "}
                <Link href={study.data.path}>
                  {t("Read the original posts")}
                </Link>
              </p>
              <p>{t(study.languages)}</p>
            </div>
            <h3 className="mt-6 font-medium">
              {t("The participant’s six posts")}
            </h3>
            <ul className="mt-2 list-disc space-y-1 ps-5 text-sm text-brand">
              {study.participantContext.map(({ id, label }) => (
                <li key={id}>
                  <a
                    className="text-link"
                    href={`https://x.com/i/status/${id}`}
                  >
                    {t(label)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section id="methods" className="scroll-mt-24">
            <h2 className="text-3xl font-medium tracking-tight">
              {t("Methods and limits")}
            </h2>
            <div className="article-copy mt-4">
              <p>{t(study.methods)}</p>
              <p>
                <a href={study.sources.quotes}>{t("Official quote feed")}</a> ·{" "}
                <a href={study.sources.search}>{t("X search documentation")}</a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
