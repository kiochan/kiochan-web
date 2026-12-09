import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import {
  cityPractices,
  comparisonLabels,
  cosplayDashboardCopy,
  cosplayObservation,
  cosplayPractices,
  practiceNavigation,
  practiceSources,
  publicSections,
  readingDeskCopy,
} from "@/content/site";
import {
  positionNames,
  reportQuestions,
} from "@/content/tokyo-cosplay-positions";
import { reportTranslator } from "@/content/tokyo-cosplay-report";
import capturedPosts from "@/content/tokyo-cosplay-sources.json";
import {
  languageNames,
  type ReportLocale,
  reportLocales,
  reportPath,
} from "@/lib/report-locale";
import { breadcrumb, pageMetadata, publicUrl } from "@/lib/seo";
import { CityComparison, type ComparisonCity } from "./city-comparison";
import { languageColor } from "./dashboard/comparison-grid";
import { StudyNavigation } from "./study-navigation";

const study = cosplayObservation;
const section = publicSections.observations;
const captures = new Map(capturedPosts.map((post) => [post.id, post]));
const questions = reportQuestions(capturedPosts);

const readable = capturedPosts.filter((post) => post.text.trim());
const heroLanguages = ["ja", "en", "zh", "other"] as const;
const heroCounts = heroLanguages.map(
  (code) =>
    readable.filter((post) =>
      code === "other"
        ? !["ja", "en", "zh"].includes(post.language)
        : post.language === code,
    ).length,
);
const toneOrder = [1, 0, 3, 2, 4, 5, 6];
const toneColors = [
  "concern",
  "hostility",
  "factual",
  "sarcasm",
  "warmth",
  "playfulness",
  "unclear",
];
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
  return (
    <section id={section.id} className="scroll-mt-36">
      <h2 className="text-3xl font-medium tracking-tight">
        {t(section.title)}
      </h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-ink-muted">
        {t(section.intro)}
      </p>
      {section.id === "international-practice" ? (
        <PracticeComparison items={section.items} t={t} locale={locale} />
      ) : (
        <PracticeEntries items={section.items} t={t} heading="h3" />
      )}
    </section>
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
    archivedHref?: string;
  }) => ({
    href: source.href,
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

function PracticeEntries({
  items,
  t,
  heading: Heading,
}: {
  items: readonly (typeof cosplayPractices)[number]["items"][number][];
  t: (source: string) => string;
  heading: "h3" | "h4";
}) {
  return (
    <div className="mt-4 divide-y divide-edge border-y border-edge">
      {items.map((item) => (
        <section
          key={item.title}
          className="grid items-start gap-3 py-6 md:grid-cols-[1fr_2fr] md:gap-8"
        >
          <div>
            <p className="text-sm font-medium text-brand">{t(item.scope)}</p>
            <Heading className="mt-1 text-xl font-medium tracking-tight">
              {t(item.title)}
            </Heading>
          </div>
          <div className="min-w-0">
            <p className="leading-relaxed">{t(item.text)}</p>
            {item.sources.length > 0 && (
              <ul className="mt-3 space-y-1 text-sm text-brand">
                {item.sources.map((key) => (
                  <li key={key}>
                    <a className="text-link" href={practiceSources[key].href}>
                      {t(practiceSources[key].label)} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {item.posts.length > 0 && (
              <details className="mt-4 rounded-xl bg-surface-muted px-4 py-3 text-sm">
                <summary className="cursor-pointer font-medium text-brand">
                  {t("Read the captured posts")} · {item.posts.length}
                </summary>
                <ul className="mt-3 divide-y divide-edge">
                  {item.posts.map(({ id, label }) => {
                    const post = captures.get(id);
                    if (!post?.text)
                      throw new Error(`Missing archived post ${id}`);
                    return (
                      <li key={id} className="py-3 first:pt-0 last:pb-0">
                        <p className="text-ink-muted">{t(label)}</p>
                        <blockquote
                          translate="no"
                          lang={post.language}
                          dir="auto"
                          className="my-2 whitespace-pre-wrap leading-relaxed [overflow-wrap:anywhere]"
                        >
                          {post.text}
                        </blockquote>
                        <a
                          className="text-brand text-link"
                          href={`https://x.com/i/status/${id}`}
                        >
                          {t("View on X")} · {post.date} ↗
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </details>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

function Distribution({
  label,
  entries,
}: {
  label: string;
  entries: readonly { label: string; count: number; color?: string }[];
}) {
  const total = entries.reduce((sum, { count }) => sum + count, 0);

  return (
    <figure className="rounded-xl border border-edge bg-surface p-5 sm:p-6">
      <figcaption className="text-sm font-medium">{label}</figcaption>
      <ol className="mt-4 space-y-3">
        {entries.map(({ label, count, color }) => {
          const share = (count / total) * 100;
          return (
            <li key={label} className="grid gap-1">
              <div className="flex justify-between gap-3 text-sm">
                <span>{label}</span>
                <span className="shrink-0 text-ink-muted tabular-nums">
                  {count} · {share.toFixed(1)}%
                </span>
              </div>
              <div
                aria-hidden="true"
                className="h-1.5 rounded-full bg-surface-muted"
              >
                <div
                  className="h-full rounded-full bg-brand"
                  style={{ width: `${share}%`, backgroundColor: color }}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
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
      <header className="relative overflow-hidden rounded-3xl border border-edge bg-surface px-5 py-7 sm:px-9 sm:py-10">
        <nav
          aria-label={t("Report language")}
          className="mb-7 flex flex-wrap gap-1"
        >
          {reportLocales.map((code) => (
            <Link
              key={code}
              href={reportPath(code)}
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
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {t(study.lead)}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
              <Link
                data-filled-link
                className="rounded-full bg-brand px-4 py-2.5 text-on-brand"
                href={study.dashboard.path}
              >
                {t("Open the charts")} ↗
              </Link>
              <Link
                className="rounded-full border border-edge px-4 py-2.5 text-brand hover:bg-canvas"
                href={study.data.path}
              >
                {t("Read the original posts")} →
              </Link>
              <a
                className="text-link self-center px-2 py-2"
                href="#practice-globe"
              >
                {comparisonLabels.globeTitle[index]} ↓
              </a>
            </div>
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
              <a
                className="text-link font-semibold"
                href={study.sources.original}
              >
                {t("Original post on X")} ↗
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
          <a className="text-link" href="#sample">
            {t("Coverage")}
          </a>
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
          <a className="text-link" href="#methods">
            {t("Methods")}
          </a>
        </nav>
        <div className="min-w-0 max-w-4xl space-y-14 sm:space-y-20">
          <section id="sample" className="scroll-mt-24">
            <h2 className="text-3xl font-medium tracking-tight">
              {t("What was captured")}
            </h2>
            <dl className="mt-5 grid gap-2 sm:grid-cols-3">
              {study.coverage.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col-reverse rounded-xl border border-edge bg-surface px-4 py-4"
                >
                  <dt className="text-sm text-ink-muted">{t(label)}</dt>
                  <dd className="text-3xl font-medium tracking-tight">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <figure className="mt-5 rounded-2xl border border-edge bg-surface p-5">
              <figcaption className="text-sm font-semibold">
                {t("Source languages")}
              </figcaption>
              <p className="my-4 flex flex-wrap items-baseline gap-2">
                <strong className="text-5xl font-medium tracking-tight tabular-nums">
                  {readable.length}
                </strong>
                <span className="text-sm text-ink-muted">
                  {t("readable posts")}
                </span>
              </p>
              <div
                aria-hidden="true"
                className="flex h-3 overflow-hidden rounded-full"
              >
                {heroCounts.map((count, i) => (
                  <span
                    key={heroLanguages[i]}
                    style={{
                      width: `${(100 * count) / readable.length}%`,
                      backgroundColor: languageColor(heroLanguages[i]),
                    }}
                  />
                ))}
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                {heroLanguages.map((code, i) => (
                  <li className="flex items-center gap-2" key={code}>
                    <span
                      className="size-2 shrink-0 rounded-full"
                      aria-hidden="true"
                      style={{ backgroundColor: languageColor(code) }}
                    />
                    <span>
                      {code === "other"
                        ? t("Other languages")
                        : cosplayDashboardCopy.groups[code][index]}
                    </span>
                    <b className="ms-auto tabular-nums">{heroCounts[i]}</b>
                  </li>
                ))}
              </ul>
            </figure>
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
                  {t("Spanish summary ↗")}
                </a>
                {" · "}
                <a href="https://x.com/i/status/2128480478936408567">
                  {t("Korean post about street cosplay ↗")}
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
            <Link
              className="mt-4 inline-block text-brand text-link"
              href={`${study.dashboard.path}#culture`}
            >
              {t("Compare all 665 records by language and open the posts")}
            </Link>
            <ul className="mt-5 grid gap-2 border-t border-edge pt-4 text-sm text-brand sm:grid-cols-2">
              {study.cultureReview.sources.map(({ label, id }) => (
                <li key={id}>
                  <a
                    href={`https://x.com/i/status/${id}`}
                    className="text-link"
                  >
                    {t(label)} ↗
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
              )}{" "}
              <Link
                href={`${study.dashboard.path}#discussion-audit`}
                className="text-link text-brand"
              >
                {t("Explore the counts and captured posts")}
              </Link>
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
              {t(study.questionCaption)}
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
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {questions.map(({ subject, total, results }) => (
                <section
                  key={subject}
                  id={`question-${subject}`}
                  className="scroll-mt-32 rounded-xl border border-edge p-4"
                >
                  <h3 className="font-semibold">
                    {readingDeskCopy.issue[subject][index]} · {total}{" "}
                    {t("posts")}
                  </h3>
                  <dl className="my-3 space-y-2 text-sm">
                    {results.map(({ key, count, percent }) => (
                      <div
                        key={key}
                        className="flex items-baseline justify-between gap-3"
                      >
                        <dt>{positionNames[key][index]}</dt>
                        <dd className="shrink-0 tabular-nums">
                          {count} · {percent}%
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    className="text-sm text-brand text-link"
                    href={`${study.dashboard.path}#question-${subject}`}
                  >
                    {t("See the chart and original posts")}
                  </Link>
                </section>
              ))}
            </div>
            <h3 className="mt-8 text-xl font-medium">
              {t("Original overall response and emotional tone")}
            </h3>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <Distribution
                label={`${t("Overall response")} · ${readable.length} ${t("readable posts")}`}
                entries={study.stances.map(({ key, count }) => ({
                  label: cosplayDashboardCopy.groups[key][index],
                  count,
                }))}
              />
              <Distribution
                label={`${t("Emotional tone")} · ${readable.length} ${t("readable posts")}`}
                entries={study.tone.map(({ count }, i) => ({
                  count,
                  label: cosplayDashboardCopy.toneLabels[toneOrder[i]][index],
                  color: `var(--kio-tone-${toneColors[i]})`,
                }))}
              />
            </div>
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
