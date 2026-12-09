import {
  cosplayArchiveCopy as archive,
  cosplayDashboardCopy as copy,
  readingDeskCopy as desk,
} from "@/content/site";
import type { AuditLabels } from "@/content/tokyo-cosplay-audit";
import {
  positionCopy,
  positionNames,
  positionsFor,
  type Subject,
  subjectByTopic,
  subjectNames,
  subjects,
  topicNames,
} from "@/content/tokyo-cosplay-positions";
import { languageColor } from "./comparison-grid";
import {
  type ChartRow,
  type Dimension,
  emptyFilters,
  type Filters,
  inScope,
  isMetric,
  type Metric,
  metrics,
} from "./comparison-model";

const dimensions = Object.keys(copy.dimensions) as Dimension[];
const selectClass =
  "w-full min-w-0 cursor-pointer truncate rounded-lg border border-edge bg-surface px-3 py-2.5 text-sm font-medium text-ink hover:border-brand";
const chip =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-edge bg-surface px-2.5 py-1.5 text-sm hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand";
const labels: Record<string, AuditLabels> = copy.groups;
export function ComparisonControls({
  dimension,
  metric,
  filters,
  rows,
  languages,
  topics,
  count,
  integer,
  localize: t,
  onAxes,
  onFilter,
}: {
  dimension: Dimension;
  metric: Metric;
  filters: Filters;
  rows: ChartRow[];
  languages: string[];
  topics: string[];
  count: number;
  integer: Intl.NumberFormat;
  localize: (labels: AuditLabels) => string;
  onAxes: (dimension: Dimension, metric: Metric) => void;
  onFilter: (filters: Filters) => void;
}) {
  const languageCounts = new Map<string, number>();
  const rest = { ...filters, languages: [] };
  for (const post of rows) {
    if (inScope(post, rest, dimension))
      languageCounts.set(
        post.language,
        (languageCounts.get(post.language) ?? 0) + 1,
      );
  }
  const options = {
    topic: topics.map((key) => [key, topicNames[key]] as const),
    subject: subjects.map((key) => [key, subjectNames[key]] as const),
    stance: [
      ["stated", positionCopy.stated] as const,
      ...positionsFor(filters.subject).map(
        (key) => [key, positionNames[key]] as const,
      ),
    ],
    tone: copy.toneLabels.map((label, i) => [String(i), label] as const),
  };
  const filtered = Boolean(
    filters.languages.length ||
      filters.topic ||
      filters.stance ||
      filters.tone ||
      filters.subject !== emptyFilters.subject,
  );
  return (
    <div className="mt-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2 sm:gap-4">
        <label className="grid min-w-0 gap-1.5 text-sm font-semibold">
          {t(copy.rowDimension)}
          <select
            className={selectClass}
            value={dimension}
            onChange={(event) => {
              const next = event.target.value as Dimension;
              if (next !== metric) onAxes(next, metric);
              else if (isMetric(dimension)) onAxes(next, dimension);
            }}
          >
            {dimensions.map((key) => (
              <option
                key={key}
                value={key}
                disabled={key === metric && !isMetric(dimension)}
              >
                {t(copy.dimensions[key])}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-edge text-xl text-brand enabled:cursor-pointer enabled:hover:bg-surface-muted disabled:opacity-30"
          disabled={!isMetric(dimension)}
          aria-label={t(copy.swap)}
          title={t(copy.swap)}
          onClick={() => {
            if (isMetric(dimension)) onAxes(metric, dimension);
          }}
        >
          <span aria-hidden="true">⇄</span>
        </button>
        <label className="grid min-w-0 gap-1.5 text-sm font-semibold">
          {t(copy.measure)}
          <select
            className={selectClass}
            value={metric}
            onChange={(event) => {
              const next = event.target.value as Metric;
              onAxes(next === dimension ? metric : dimension, next);
            }}
          >
            {metrics.map((key) => (
              <option key={key} value={key}>
                {t(copy.dimensions[key])}
              </option>
            ))}
          </select>
        </label>
      </div>
      <details className="mt-4 rounded-xl bg-surface-muted p-3 sm:p-4">
        <summary className="cursor-pointer text-sm font-medium">
          {t(desk.filters)}
          {filtered && ` · ${t(desk.applying)}`}
        </summary>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p role="status" className="text-sm font-semibold tabular-nums">
            {t(copy.filteredPosts)
              .replace("{count}", integer.format(count))
              .replace("{total}", integer.format(rows.length))}
          </p>
          <button
            type="button"
            className="rounded-md border border-edge px-2 py-1 text-sm text-ink enabled:cursor-pointer enabled:hover:bg-surface disabled:text-ink-muted disabled:opacity-60"
            disabled={!filtered}
            onClick={() => onFilter(emptyFilters)}
          >
            {t(archive.reset)}
          </button>
        </div>
        <fieldset className="mt-3 flex min-w-0 flex-wrap gap-1.5">
          <legend className="mb-1.5 text-xs font-medium text-ink-muted">
            {t(copy.filterLanguages)}
          </legend>
          <button
            type="button"
            className={chip}
            aria-pressed={!filters.languages.length}
            onClick={() => onFilter(rest)}
          >
            {t(archive.all)}
          </button>
          {languages.map((key) => {
            const active = filters.languages.includes(key);
            return (
              <button
                key={key}
                type="button"
                className={chip}
                aria-pressed={active}
                onClick={() =>
                  onFilter({
                    ...filters,
                    languages: active
                      ? filters.languages.filter((v) => v !== key)
                      : [...filters.languages, key],
                  })
                }
              >
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: languageColor(key) }}
                />
                {t(labels[key])}
                <span className="text-xs tabular-nums">
                  {integer.format(languageCounts.get(key) ?? 0)}
                </span>
              </button>
            );
          })}
        </fieldset>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {(["topic", "subject", "stance", "tone"] as const).map((key) => (
            <label
              key={key}
              className="grid min-w-0 gap-1 text-xs font-medium text-ink-muted"
            >
              {t(
                key === "subject" ? positionCopy.subject : copy.dimensions[key],
              )}
              <select
                className={selectClass}
                value={filters[key]}
                onChange={(event) => {
                  const value = event.target.value;
                  const subject =
                    key === "subject"
                      ? (value as Subject)
                      : key === "topic"
                        ? (subjectByTopic[value] ?? filters.subject)
                        : filters.subject;
                  if (subject !== filters.subject) {
                    onFilter({
                      ...filters,
                      topic: key === "topic" ? value : filters.topic,
                      subject,
                      stance: filters.stance === "stated" ? "stated" : "",
                    });
                  } else onFilter({ ...filters, [key]: value });
                }}
              >
                {key !== "subject" && (
                  <option value="">{t(archive.all)}</option>
                )}
                {options[key].map(([value, label]) => (
                  <option key={value} value={value}>
                    {t(label)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-muted">
          {t(positionCopy.explanation)}
        </p>
      </details>
    </div>
  );
}
