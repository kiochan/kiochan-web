"use client";

import { useState } from "react";
import {
  cosplayArchiveCopy as archive,
  cosplayDashboardCopy as copy,
  cosplayObservation as study,
} from "@/content/site";
import {
  type AuditLabels,
  auditClaims,
  auditCopy,
} from "@/content/tokyo-cosplay-audit";
import reviews from "@/content/tokyo-cosplay-audit.json";
import { cultureCopy, cultureLabels } from "@/content/tokyo-cosplay-culture";
import readings from "@/content/tokyo-cosplay-culture.json";
import {
  positionCopy,
  positionFor,
  positionNames,
  positionsFor,
  readingFor,
  subjectByTopic,
  subjectNames,
  subjects,
  topicNames,
} from "@/content/tokyo-cosplay-positions";
import captures from "@/content/tokyo-cosplay-sources.json";
import { updatePageQuery, usePageQuery } from "@/lib/page-query";
import { languageColor } from "../dashboard/comparison-grid";
import { SourceRecord } from "../source-post";
import { StudyNavigation, useStudyLanguage } from "../study-navigation";
import { checks, WordingChecks } from "../wording-checks";

const reviewById = new Map(reviews.map((post) => [post.id, post]));
const readingById = new Map(readings.map((post) => [post.id, post.reading]));
const posts = captures.map((post) => {
  const review = reviewById.get(post.id);
  return {
    ...post,
    language: review?.language ?? post.language,
    claim: review?.claim,
    reading: readingById.get(post.id),
  };
});
const languages = Object.entries(Object.groupBy(posts, (post) => post.language))
  .map(([key, rows]) => ({ key, count: rows?.length ?? 0 }))
  .sort((a, b) => b.count - a.count);
const labels: Record<string, AuditLabels> = copy.groups;
const archiveFilters = [
  {
    key: "topic",
    label: copy.dimensions.topic,
    options: Object.entries(topicNames),
  },
  {
    key: "tone",
    label: copy.dimensions.tone,
    options: Object.entries(copy.toneLabels),
  },
  {
    key: "postType",
    label: copy.dimensions.postType,
    options: [...new Set(posts.map((post) => post.postType))].map(
      (k) => [k, labels[k]] as const,
    ),
  },
  {
    key: "claim",
    label: auditCopy.claims,
    options: Object.entries(auditClaims),
  },
  {
    key: "reading",
    label: cultureCopy.title,
    options: Object.entries(cultureLabels),
  },
] as const;
type Filters = Partial<
  Record<
    | (typeof archiveFilters)[number]["key"]
    | "stance"
    | "subject"
    | "language"
    | "search"
    | "check",
    string
  >
>;
const pageSize = 12;
export function PostArchive() {
  const { language, localize: t } = useStudyLanguage();
  const query = usePageQuery();
  const subject =
    subjects.find((key) => key === query.get("subject")) ?? "wear";
  const values: Filters = { subject };
  for (const { key, options } of archiveFilters) {
    const value = query.get(key);
    if (value && options.some(([id]) => id === value)) values[key] = value;
  }
  values.stance = positionsFor(subject).find(
    (key) => key === query.get("stance"),
  );
  values.language = languages.find(
    (item) => item.key === query.get("language"),
  )?.key;
  values.check = checks.find((item) => item.key === query.get("check"))?.key;
  values.search = query.get("search") ?? "";

  const [limit, setLimit] = useState(pageSize);
  const number = new Intl.NumberFormat(language);
  function update(next: Filters) {
    const params: Record<string, string | null> = {};
    for (const key of [
      ...archiveFilters.map((filter) => filter.key),
      "stance",
      "subject",
      "language",
      "search",
      "check",
    ] as const) {
      params[key] =
        key === "subject" && next[key] === "wear" ? null : (next[key] ?? null);
    }
    updatePageQuery(params);
    setLimit(pageSize);
  }

  const filters = [
    archiveFilters[0],
    {
      key: "subject",
      label: positionCopy.subject,
      options: subjects.map((key) => [key, subjectNames[key]] as const),
    },
    {
      key: "stance",
      label: copy.dimensions.stance,
      options: positionsFor(subject).map(
        (key) => [key, positionNames[key]] as const,
      ),
    },
    ...archiveFilters.slice(1),
  ] as const;
  const term = values.search?.trim().toLowerCase();
  const selected = checks.find((c) => c.key === values.check);
  const matches = posts.filter(
    (post) =>
      (!selected || selected.posts.includes(post.id)) &&
      (!values.language || post.language === values.language) &&
      (!term ||
        post.text.toLowerCase().includes(term) ||
        post.id.includes(term)) &&
      (!values.topic || readingFor(post.id).topic.includes(values.topic)) &&
      (!values.stance ||
        (Boolean(post.text) &&
          positionFor(readingFor(post.id), subject) === values.stance)) &&
      archiveFilters.every(
        ({ key }) =>
          key === "topic" ||
          !values[key] ||
          ((key !== "tone" || Boolean(post.text)) &&
            String(post[key]) === values[key]),
      ),
  );
  return (
    <div className="site-container section-space" lang={language}>
      <StudyNavigation />
      <header>
        <h1 className="max-w-4xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {t(copy.browseLanguages)} · {number.format(posts.length)}
        </h1>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-ink-muted">
          {t(copy.sourceTextNote)} {t(archive.limits)}
        </p>
        <p className="mt-1 text-sm text-ink-muted">
          {t(copy.cutoff)} ·{" "}
          <time dateTime={study.cutoff}>
            {new Intl.DateTimeFormat(language, {
              dateStyle: "medium",
              timeStyle: "short",
              timeZone: "Asia/Tokyo",
            }).format(new Date(study.cutoff))}
          </time>{" "}
          JST
        </p>
      </header>
      <WordingChecks
        active={values.check}
        localize={t}
        controls="archive-results"
        select={(key) =>
          update({ ...values, check: values.check === key ? undefined : key })
        }
      />
      <div className="mt-6 rounded-2xl border border-edge bg-surface p-4 sm:p-6">
        <fieldset className="min-w-0">
          <legend className="sr-only">{t(copy.dimensions.language)}</legend>
          <div className="flex flex-wrap gap-2">
            {[{ key: "", count: posts.length }, ...languages].map(
              ({ key, count }) => (
                <button
                  type="button"
                  key={key}
                  aria-pressed={(values.language ?? "") === key}
                  aria-controls="archive-results"
                  onClick={() => update({ ...values, language: key })}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-edge px-3 py-2 text-sm hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
                >
                  {key && (
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full"
                      style={{ backgroundColor: languageColor(key) }}
                    />
                  )}
                  {key ? t(labels[key]) : t(archive.all)}{" "}
                  <span className="font-semibold tabular-nums">
                    {number.format(count)}
                  </span>
                </button>
              ),
            )}
          </div>
        </fieldset>
        <div className="mt-5 grid gap-3 border-t border-edge pt-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="grid min-w-0 gap-1 text-sm">
            {t(archive.search)}
            <input
              type="search"
              className="min-h-11 w-full min-w-0 rounded-lg border border-edge bg-surface-muted px-3 text-base"
              value={values.search ?? ""}
              onChange={(e) => update({ ...values, search: e.target.value })}
            />
          </label>
          {filters.map(({ key, label, options }) => (
            <label key={key} className="grid min-w-0 gap-1 text-sm">
              {t(label)}
              <select
                className="min-h-11 w-full min-w-0 truncate rounded-lg border border-edge bg-surface-muted px-3"
                value={key === "subject" ? subject : (values[key] ?? "")}
                onChange={(e) => {
                  const value = e.target.value;
                  const next =
                    key === "subject"
                      ? value
                      : key === "topic"
                        ? (subjectByTopic[value] ?? subject)
                        : subject;
                  update({
                    ...values,
                    [key]: value,
                    subject: next,
                    stance:
                      subject !== next
                        ? undefined
                        : key === "stance"
                          ? value
                          : values.stance,
                  });
                }}
              >
                {key !== "subject" && (
                  <option value="">{t(archive.all)}</option>
                )}
                {options.map(([value, name]) => (
                  <option key={value} value={value}>
                    {t(name)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p role="status" className="font-medium tabular-nums">
            {t(copy.sourceProgress)
              .replace(
                "{count}",
                number.format(Math.min(limit, matches.length)),
              )
              .replace("{total}", number.format(matches.length))}
          </p>
          <button
            type="button"
            className="cursor-pointer rounded-lg border border-edge px-3 py-2 text-sm text-brand hover:border-brand"
            onClick={() => update({})}
          >
            {t(archive.reset)}
          </button>
        </div>
      </div>
      <details className="my-4 text-sm">
        <summary className="cursor-pointer text-brand">
          {t(archive.context)}
        </summary>
        <ul className="mt-3 grid gap-2 rounded-xl bg-surface-muted p-4 sm:grid-cols-2">
          <li>
            <a className="text-link" href={study.sources.original}>
              {t(archive.original)}
            </a>
          </li>
          {study.participantContext.map(({ label, id }) => (
            <li key={id} lang="en">
              <a className="text-link" href={`https://x.com/i/status/${id}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </details>
      <section
        id="archive-results"
        aria-label={t(copy.sourcePosts)}
        className="max-w-5xl"
      >
        {matches.length === 0 ? (
          <p className="rounded-xl border border-edge p-6">
            {t(archive.empty)}
          </p>
        ) : (
          <ul className="divide-y divide-edge border-y border-edge">
            {matches.slice(0, limit).map((post) => (
              <SourceRecord
                key={post.id}
                post={post}
                localize={t}
                subject={values.stance ? subject : undefined}
                compact
              />
            ))}
          </ul>
        )}
        {matches.length > limit && (
          <button
            type="button"
            className="mt-5 cursor-pointer rounded-lg border border-edge px-4 py-3 text-sm text-brand hover:border-brand"
            onClick={() => setLimit(limit + pageSize)}
          >
            {t(copy.moreSources)} · {Math.min(limit, matches.length)} /{" "}
            {matches.length}
          </button>
        )}
      </section>
    </div>
  );
}
