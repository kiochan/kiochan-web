"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import {
  cosplayDashboardCopy as copy,
  cosplayObservation,
  readingDeskCopy as desk,
  observationViews,
  discussionTimelineCopy as timeline,
} from "@/content/site";
import { argumentCopy } from "@/content/tokyo-cosplay-arguments";
import { type AuditLabels, auditCopy } from "@/content/tokyo-cosplay-audit";
import { cultureCopy } from "@/content/tokyo-cosplay-culture";
import {
  matchesSlice,
  type OverviewSlice,
  positionFor,
  positionNames,
  positionsFor,
  type Reading,
  readingFor,
  subjectNames,
  topicNames,
} from "@/content/tokyo-cosplay-positions";
import { type SourcePost, SourceRecord } from "../source-post";
import {
  DataNavigation,
  StudyNavigation,
  useStudyLanguage,
} from "../study-navigation";
import { ComparisonControls } from "./comparison-controls";
import { ComparisonGrid, languageColor } from "./comparison-grid";
import {
  type ChartRow,
  type Dimension,
  emptyFilters,
  type Filters,
  histogram,
  inScope,
  type Metric,
  sum,
} from "./comparison-model";
import { DiscussionArguments, type Evidence } from "./discussion-arguments";
import { DiscussionAudit, reviewedTextLanguage } from "./discussion-audit";
import { DiscussionCulture } from "./discussion-culture";
import type { DiscussionDay } from "./discussion-data";
import { DiscussionTimeline } from "./discussion-timeline";
import { QuestionOverview, stanceColor, toneColors } from "./question-overview";
import { SampleOverview, type SampleSlice } from "./sample-overview";

function MoreCharts({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <details
      name="study-charts"
      className="group rounded-xl border border-edge bg-surface [&>section]:mt-0 [&>section]:border-0"
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 p-4 hover:text-brand [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block font-semibold">{title}</span>
          {hint && (
            <span className="mt-1 block text-sm text-ink-muted">{hint}</span>
          )}
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-xl text-brand group-open:rotate-90"
        >
          ›
        </span>
      </summary>
      {children}
    </details>
  );
}
const chartSeries = {
  tone: copy.toneLabels.map((label, index) => ({
    key: String(index),
    label,
    color: `var(--kio-tone-${toneColors[index]})`,
    darkText: [1, 5, 6].includes(index),
  })),
};
const pageSize = 12;

function matchesGroup(post: ChartRow, dimension: Dimension, group: string) {
  const value = post[dimension];
  return Array.isArray(value)
    ? value.some((entry) => entry === group)
    : String(value) === group;
}

const groupCopy: Record<string, AuditLabels> = {
  ...copy.groups,
  ...topicNames,
  ...positionNames,
};

const choice =
  "rounded-lg border border-edge px-3 py-2 text-sm aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand hover:border-brand";
export function DiscussionDashboard({
  data,
  days,
}: {
  days: DiscussionDay[];
  data: (Omit<ChartRow, "stance"> & Reading)[];
}) {
  const { language, localize } = useStudyLanguage();
  const [metric, setMetric] = useState<Metric>("stance");
  const [dimension, setDimension] = useState<Dimension>("language");
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [view, setView] = useState<"direct" | "composition" | "heatmap">(
    "direct",
  );
  const [offset, setOffset] = useState(0);
  const [selection, setSelection] = useState<
    | { overview: OverviewSlice; count: number; total: number }
    | { group: string; category: number }
    | { day: string }
    | { sample: SampleSlice }
    | {
        evidence: Evidence;
        origin: "audit" | "arguments" | "culture";
      }
    | null
  >(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const header = document.querySelector("header.site-header");
    const page = dashboardRef.current;
    if (!header || !page) return;
    const update = () =>
      page.style.setProperty(
        "--chart-top",
        `${header.getBoundingClientRect().height}px`,
      );
    update();
    const revealLinkedChart = () => {
      if (window.location.hash.startsWith("#question-")) setSelection(null);
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target || !page.contains(target)) return;
      const panel = target.closest("details");
      if (panel && !panel.open) {
        panel.open = true;
        target.scrollIntoView({ block: "start" });
      }
    };
    revealLinkedChart();
    window.addEventListener("hashchange", revealLinkedChart);
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", revealLinkedChart);
    };
  }, []);
  const sourceHeading = useRef<HTMLHeadingElement>(null);
  const sourceTrigger = useRef<HTMLButtonElement>(null);
  const [sources, setSources] = useState<SourcePost[] | null>(null);
  const [sourceError, setSourceError] = useState(false);
  const [sourceLimit, setSourceLimit] = useState(pageSize);

  const integer = new Intl.NumberFormat(language);
  const percentage = new Intl.NumberFormat(language, {
    style: "percent",
    maximumFractionDigits: 1,
  });
  const day = new Intl.DateTimeFormat(language, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const cutoff = new Intl.DateTimeFormat(language, {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Tokyo",
  });
  const stanceKeys = positionsFor(filters.subject);
  const dataset = data.map((row) => ({
    ...row,
    stance: positionFor(row, filters.subject),
  }));
  const allLanguages = histogram(dataset, "language", "stance", stanceKeys);
  const languages = Object.keys(allLanguages);
  const topics = Object.keys(histogram(dataset, "topic", "stance", stanceKeys));
  const filtered = dataset.filter((post) => inScope(post, filters, dimension));
  const stanceSeries = stanceKeys.map((key) => ({
    key,
    label: positionNames[key],
    color: stanceColor(key),
    darkText: key === "unrated" || key.endsWith("_limited"),
  }));
  const series =
    metric === "language"
      ? languages
          .filter(
            (key) =>
              !filters.languages.length || filters.languages.includes(key),
          )
          .map((key) => ({
            key,
            label: groupCopy[key],
            color: languageColor(key),
            darkText: ["und", "es", "de"].includes(key),
          }))
      : (metric === "stance" ? stanceSeries : chartSeries.tone).filter(
          (item) =>
            !filters[metric] ||
            (filters[metric] === "stated"
              ? item.key !== "unrated"
              : item.key === filters[metric]),
        );
  const groups = histogram(
    filtered,
    dimension,
    metric,
    series.map((item) => item.key),
    filters.topic,
  );
  const groupEntries = Object.entries(groups);
  const visibleGroups = groupEntries.slice(offset, offset + 3);
  const groupName = (group: string) => {
    if (groupCopy[group]) return localize(groupCopy[group]);
    if (/^\d$/.test(group)) return localize(copy.toneLabels[Number(group)]);
    return day.format(new Date(group));
  };
  function coverage(archived: number, readable: number) {
    return localize(timeline.coverage)
      .replace("{archived}", integer.format(archived))
      .replace("{readable}", integer.format(readable));
  }

  function comparisonLabel(rows: Dimension, categories: Metric) {
    return `${localize(copy.dimensions[rows])} × ${localize(copy.dimensions[categories])}`;
  }

  function changeComparison(rows: Dimension, categories: Metric) {
    setOffset(0);
    setDimension(rows);
    setMetric(categories);
    setSelection(null);
  }

  function categoryDescription(
    group: string,
    category: number,
    count: number,
    total: number,
  ) {
    const countLabel = localize(copy.countOf)
      .replace("{count}", integer.format(count))
      .replace("{total}", integer.format(total));
    return `${groupName(group)} · ${localize(series[category].label)} · ${countLabel} · ${percentage.format(count / total)}`;
  }

  async function loadSources() {
    setSourceError(false);
    try {
      const { default: posts } = await import(
        "@/content/tokyo-cosplay-sources.json"
      );
      setSources(
        posts.map((post) => ({
          ...post,
          language: reviewedTextLanguage(post.id) ?? post.language,
        })),
      );
    } catch {
      setSourceError(true);
    }
  }

  useEffect(() => {
    if (selection) sourceHeading.current?.focus();
  }, [selection]);

  function showSources(
    next: NonNullable<typeof selection>,
    trigger: HTMLButtonElement,
  ) {
    sourceTrigger.current = trigger;
    setSelection(next);
    setSourceLimit(pageSize);
    if (!sources) void loadSources();
  }

  function openSources(
    group: string,
    category: number,
    trigger: HTMLButtonElement,
  ) {
    showSources({ group, category }, trigger);
  }

  const overviewSelection =
    selection && "overview" in selection ? selection : null;
  const evidence =
    selection && "evidence" in selection ? selection.evidence : null;
  const evidenceOrigin =
    selection && "evidence" in selection ? selection.origin : null;
  const chartSelection = selection && "group" in selection ? selection : null;
  const sample = selection && "sample" in selection ? selection.sample : null;
  const selectedDay =
    selection && "day" in selection
      ? days.find((day) => day.date === selection.day)
      : undefined;
  const matches =
    sources && selectedDay
      ? sources.filter((post) => post.date === selectedDay.date)
      : sources && sample
        ? sources.filter(
            (post) =>
              post.text.trim() && String(post[sample.field]) === sample.key,
          )
        : sources && overviewSelection
          ? sources.filter(
              (post) =>
                post.text.trim() &&
                matchesSlice(
                  {
                    ...readingFor(post.id),
                    language: post.language,
                    tone: post.tone,
                  },
                  overviewSelection.overview,
                ),
            )
          : sources && evidence
            ? sources.filter((post) => evidence.posts.includes(post.id))
            : chartSelection && sources
              ? sources.filter((post) => {
                  if (!post.text.trim()) return false;
                  const reading = readingFor(post.id);
                  const row = {
                    ...post,
                    topic: reading.topic,
                    stance: positionFor(reading, filters.subject),
                  };
                  return (
                    matchesGroup(
                      row,
                      metric,
                      series[chartSelection.category].key,
                    ) &&
                    matchesGroup(row, dimension, chartSelection.group) &&
                    inScope(row, filters, dimension)
                  );
                })
              : [];
  const selectionDescription = selectedDay
    ? [
        day.format(new Date(selectedDay.date)),
        coverage(selectedDay.archived, selectedDay.readable),
      ].join(" · ")
    : sample
      ? [
          localize(
            sample.field === "stance"
              ? observationViews.overall
              : copy.dimensions[sample.field],
          ),
          groupName(sample.key),
        ].join(" · ")
      : overviewSelection
        ? [
            localize(desk.issue[overviewSelection.overview.subject]),
            overviewSelection.overview.language
              ? groupName(overviewSelection.overview.language)
              : localize(desk.whole),
            localize(
              overviewSelection.overview.metric === "tone"
                ? copy.toneLabels[Number(overviewSelection.overview.key)]
                : positionNames[overviewSelection.overview.key],
            ),
            localize(copy.countOf)
              .replace("{count}", integer.format(overviewSelection.count))
              .replace("{total}", integer.format(overviewSelection.total)),
          ].join(" · ")
        : evidence
          ? [
              localize(evidence.label),
              evidence.context && localize(evidence.context),
              evidence.target &&
                `${localize(argumentCopy.hostileTarget)} · ${localize(evidence.target)}`,
            ]
              .filter(Boolean)
              .join(" · ")
          : chartSelection
            ? categoryDescription(
                chartSelection.group,
                chartSelection.category,
                groups[chartSelection.group][chartSelection.category],
                sum(groups[chartSelection.group]),
              )
            : "";

  const directRows = series
    .map((item, category) => ({
      key: item.key,
      label: localize(item.label),
      color: item.color,
      cells: visibleGroups.map(([group, counts]) => ({
        count: counts[category],
        description: categoryDescription(
          group,
          category,
          counts[category],
          sum(counts),
        ),
        selected:
          chartSelection?.group === group &&
          chartSelection.category === category,
        open: (trigger: HTMLButtonElement) =>
          openSources(group, category, trigger),
      })),
    }))
    .filter((row) => row.cells.some((cell) => cell.count > 0));
  const sourcePanel = (
    <section
      id="matching-posts"
      hidden={!selection}
      aria-labelledby="matching-posts-title"
      className="mt-6 rounded-2xl border border-edge bg-surface text-ink"
    >
      <div className="flex items-start justify-between gap-4 border-b border-edge p-4 sm:px-6">
        <div className="min-w-0">
          <h2
            id="matching-posts-title"
            ref={sourceHeading}
            tabIndex={-1}
            className="scroll-mt-[calc(var(--chart-top)+1rem)] text-xl font-medium tracking-tight"
          >
            {localize(copy.sourcePosts)}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            {selectionDescription}
          </p>
        </div>
        <button
          type="button"
          className={choice}
          onClick={() => {
            setSelection(null);
            sourceTrigger.current?.focus();
          }}
        >
          {localize(copy.closeSources)}
        </button>
      </div>
      <div className="p-4 sm:px-6">
        {sourceError && (
          <div
            className="flex flex-wrap items-center gap-3 text-sm"
            role="status"
          >
            <p>{localize(copy.sourceError)}</p>
            <button
              type="button"
              className={choice}
              onClick={() => void loadSources()}
            >
              {localize(copy.retrySources)}
            </button>
          </div>
        )}
        {!sources && !sourceError && (
          <p className="text-sm text-ink-muted" role="status">
            {localize(copy.sourceLoading)}
          </p>
        )}
        {sources && (
          <>
            <p className="mb-2 text-sm text-ink-muted">
              {localize(copy.sourceTextNote)}
            </p>
            <p className="text-sm text-ink-muted" role="status">
              {localize(copy.sourceProgress)
                .replace(
                  "{count}",
                  integer.format(Math.min(sourceLimit, matches.length)),
                )
                .replace("{total}", integer.format(matches.length))}
            </p>
            <ul className="mt-3 divide-y divide-edge border-y border-edge">
              {matches.slice(0, sourceLimit).map((post) => (
                <SourceRecord
                  key={post.id}
                  post={post}
                  localize={localize}
                  compact
                  subject={
                    overviewSelection
                      ? overviewSelection.overview.subject
                      : chartSelection &&
                          (metric === "stance" ||
                            dimension === "stance" ||
                            filters.stance)
                        ? filters.subject
                        : undefined
                  }
                />
              ))}
            </ul>
            {matches.length > sourceLimit && (
              <button
                type="button"
                className={`mt-4 ${choice}`}
                onClick={() => setSourceLimit(sourceLimit + pageSize)}
              >
                {localize(copy.moreSources)}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );

  return (
    <div
      ref={dashboardRef}
      className="site-container section-space [--chart-top:8rem] lg:[--chart-top:5rem]"
      lang={language}
    >
      <StudyNavigation />
      <DataNavigation />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-4xl">
          {localize(copy.title)}
        </h1>
        <p className="mt-2 text-base font-medium tabular-nums">
          {coverage(
            days.reduce((n, d) => n + d.archived, 0),
            data.length,
          )}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          {localize(copy.cutoff)} ·{" "}
          <time dateTime={cosplayObservation.cutoff}>
            {cutoff.format(new Date(cosplayObservation.cutoff))} JST
          </time>
        </p>
      </header>
      <DiscussionTimeline
        days={days}
        selected={selectedDay?.date}
        open={(day, trigger) => showSources({ day }, trigger)}
      />
      {selectedDay && sourcePanel}
      <QuestionOverview
        rows={data}
        t={localize}
        integer={integer}
        percentage={percentage}
        active={overviewSelection?.overview ?? null}
        clear={() => setSelection(null)}
        open={(overview, count, total, trigger) =>
          showSources({ overview, count, total }, trigger)
        }
      />
      {(!selection || overviewSelection) && sourcePanel}
      <h2 className="mb-3 mt-8 text-xl font-semibold">
        {localize(desk.extras)}
      </h2>
      <div className="grid gap-2">
        <MoreCharts
          title={localize(desk.advanced)}
          hint={localize(desk.advancedHint)}
        >
          <section
            className="mt-8 rounded-2xl border border-edge bg-surface p-4 sm:p-7"
            aria-labelledby="custom-comparison"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="mb-1 text-sm font-medium text-brand">
                  {localize(copy.compare)}
                </p>
                <h2
                  id="custom-comparison"
                  className="scroll-mt-[calc(var(--chart-top)+3rem)] text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  {comparisonLabel(dimension, metric)}
                </h2>
                {(dimension === "stance" ||
                  metric === "stance" ||
                  filters.stance) && (
                  <p className="mt-1 text-sm font-medium text-ink-muted">
                    {localize(subjectNames[filters.subject])}
                  </p>
                )}
              </div>
              <fieldset className="flex min-w-0 flex-wrap gap-1 rounded-xl bg-surface-muted p-1">
                <legend className="sr-only">{localize(copy.view)}</legend>
                {(["direct", "composition", "heatmap"] as const).map(
                  (option) => (
                    <button
                      key={option}
                      type="button"
                      className="rounded-lg px-3 py-2 text-sm text-ink-muted hover:text-ink aria-pressed:bg-surface aria-pressed:font-semibold aria-pressed:text-ink"
                      aria-pressed={option === view}
                      onClick={() => {
                        setView(option);
                        setSelection(null);
                      }}
                    >
                      {localize(copy[option])}
                    </button>
                  ),
                )}
              </fieldset>
            </div>
            <ComparisonControls
              dimension={dimension}
              metric={metric}
              filters={filters}
              rows={dataset}
              languages={languages}
              topics={topics}
              count={filtered.length}
              integer={integer}
              localize={localize}
              onAxes={changeComparison}
              onFilter={(next) => {
                setFilters(next);
                setOffset(0);
                setSelection(null);
              }}
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-muted">
              <p role="status">
                {view === "direct"
                  ? localize(copy.ratio)
                  : `${localize(copy.denominator).replace("{rows}", localize(copy.dimensions[dimension]))} ${localize(copy.chartHint)}`}
              </p>
              {view === "direct" && groupEntries.length > 3 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs tabular-nums">
                    {localize(copy.groupPage)
                      .replace("{start}", integer.format(offset + 1))
                      .replace(
                        "{end}",
                        integer.format(offset + visibleGroups.length),
                      )
                      .replace("{total}", integer.format(groupEntries.length))}
                  </span>
                  {([-3, 3] as const).map((delta) => (
                    <button
                      type="button"
                      key={delta}
                      aria-label={localize(
                        delta < 0 ? copy.previousGroups : copy.nextGroups,
                      )}
                      disabled={
                        offset + delta < 0 ||
                        offset + delta >= groupEntries.length
                      }
                      className="size-9 rounded-full border border-edge text-lg text-ink enabled:hover:border-brand disabled:opacity-30"
                      onClick={() => {
                        setOffset(offset + delta);
                        setSelection(null);
                      }}
                    >
                      {delta < 0 ? "←" : "→"}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {(dimension === "topic" || filters.topic) && (
              <p className="mt-2 text-sm text-ink-muted">
                {localize(copy.topicLimit)}
              </p>
            )}
            {metric === "tone" && (
              <p className="mt-2 text-sm text-ink-muted">
                {localize(copy.notes.tone)}{" "}
                <a href="#discussion-audit" className="text-link text-brand">
                  {localize(auditCopy.questionTargets)}
                </a>
              </p>
            )}
            {view === "composition" && (
              <ul
                aria-label={localize(copy.dimensions[metric])}
                className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-y border-edge py-3 text-xs text-ink-muted"
              >
                {series.map((item) => (
                  <li
                    key={item.key}
                    className="inline-flex items-center gap-1.5"
                  >
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-xs"
                      style={{
                        backgroundColor: item.color,
                      }}
                    />
                    {localize(item.label)}
                  </li>
                ))}
              </ul>
            )}
            {Object.keys(groups).length === 0 ? (
              <p className="mt-5 rounded-lg bg-surface-muted p-4 text-sm">
                {localize(copy.noData)}
              </p>
            ) : view === "direct" ? (
              <ComparisonGrid
                columns={visibleGroups.map(([group, counts]) => ({
                  key: group,
                  label: groupName(group),
                  sample: sum(counts),
                  color:
                    dimension === "language" ? languageColor(group) : undefined,
                }))}
                rows={directRows}
                heading={localize(copy.dimensions[metric])}
                integer={integer}
                percentage={percentage}
                small={localize(copy.small)}
              />
            ) : view === "composition" ? (
              <ul className="mt-5 grid gap-4">
                {Object.entries(groups).map(([group, counts]) => {
                  const total = sum(counts);
                  return (
                    <li
                      key={group}
                      className="grid items-center gap-1.5 sm:grid-cols-[minmax(10rem,16rem)_1fr] sm:gap-4"
                    >
                      <div className="min-w-0 text-sm">
                        <span className="font-medium">{groupName(group)}</span>
                        <span className="ml-2 text-xs text-ink-muted sm:ml-0 sm:block">
                          n = {integer.format(total)}{" "}
                          {total < 10 && `· ${localize(copy.small)}`}
                        </span>
                      </div>
                      <div className="flex h-8 min-w-0 rounded-lg bg-surface-muted">
                        {counts.map(
                          (count, category) =>
                            count > 0 && (
                              <button
                                key={series[category].key}
                                type="button"
                                aria-pressed={
                                  chartSelection?.group === group &&
                                  chartSelection.category === category
                                }
                                aria-label={categoryDescription(
                                  group,
                                  category,
                                  count,
                                  total,
                                )}
                                title={categoryDescription(
                                  group,
                                  category,
                                  count,
                                  total,
                                )}
                                aria-controls="matching-posts"
                                onClick={(event) =>
                                  openSources(
                                    group,
                                    category,
                                    event.currentTarget,
                                  )
                                }
                                style={{
                                  width: `${(count / total) * 100}%`,
                                  backgroundColor: series[category].color,
                                  color: `var(--kio-tone-on-${series[category].darkText ? "light" : "dark"})`,
                                }}
                                className="min-w-0 truncate text-center text-xs font-medium tabular-nums first:rounded-l-lg last:rounded-r-lg hover:brightness-90 focus-visible:z-10 aria-pressed:ring-2 aria-pressed:ring-brand aria-pressed:ring-offset-2"
                              >
                                {count / total >= 0.17 &&
                                  percentage.format(count / total)}
                              </button>
                            ),
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table
                  aria-label={comparisonLabel(dimension, metric)}
                  className="w-full min-w-[46rem] border-separate border-spacing-1 text-sm"
                >
                  <thead>
                    <tr>
                      <th scope="col" className="px-2 text-left">
                        {localize(copy.dimensions[dimension])}
                      </th>
                      {series.map((item) => (
                        <th
                          scope="col"
                          key={item.key}
                          className="px-1 text-center text-xs font-medium"
                        >
                          {localize(item.label)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(groups).map(([group, counts]) => {
                      const total = sum(counts);
                      return (
                        <tr key={group}>
                          <th
                            scope="row"
                            className="sticky start-0 z-10 min-w-32 max-w-48 rounded-md bg-surface-muted px-2 py-1 text-left font-medium"
                          >
                            {groupName(group)}
                            <span className="block text-xs font-normal text-ink-muted">
                              n = {integer.format(total)}{" "}
                              {total < 10 && `· ${localize(copy.small)}`}
                            </span>
                          </th>
                          {counts.map((count, category) => (
                            <td
                              key={series[category].key}
                              className="text-center tabular-nums"
                            >
                              {count > 0 ? (
                                <button
                                  className="min-w-16 rounded-md border border-edge px-1.5 py-1 text-xs hover:border-brand aria-pressed:border-brand aria-pressed:ring-1 aria-pressed:ring-brand"
                                  type="button"
                                  aria-pressed={
                                    chartSelection?.group === group &&
                                    chartSelection.category === category
                                  }
                                  aria-label={categoryDescription(
                                    group,
                                    category,
                                    count,
                                    total,
                                  )}
                                  title={categoryDescription(
                                    group,
                                    category,
                                    count,
                                    total,
                                  )}
                                  aria-controls="matching-posts"
                                  onClick={(event) =>
                                    openSources(
                                      group,
                                      category,
                                      event.currentTarget,
                                    )
                                  }
                                  style={{
                                    backgroundColor: `color-mix(in srgb, ${series[category].color} ${8 + (count / total) * 36}%, var(--kio-color-surface))`,
                                  }}
                                >
                                  <span className="block font-medium">
                                    {percentage.format(count / total)}
                                  </span>
                                  <span className="block">
                                    {integer.format(count)}
                                  </span>
                                </button>
                              ) : (
                                <span className="text-xs text-ink-muted">
                                  0
                                </span>
                              )}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            <details className="mt-4 text-sm">
              <summary className="cursor-pointer font-medium text-brand">
                {localize(copy.readChart)}
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {[copy.notes[dimension], copy.notes[metric], copy.smallNote]
                  .map(localize)
                  .join(" ")}
                {dimension === "topic" && (
                  <>
                    {" "}
                    <a
                      href="#discussion-arguments"
                      className="text-brand text-link"
                    >
                      {localize(argumentCopy.title)}
                    </a>
                  </>
                )}
              </p>
            </details>
          </section>
          {chartSelection && sourcePanel}
        </MoreCharts>
        <MoreCharts title={localize(auditCopy.questionTargets)}>
          <DiscussionAudit
            localize={localize}
            integer={integer}
            percentage={percentage}
            active={evidenceOrigin === "audit" ? evidence : null}
            clear={() => {
              if (evidenceOrigin === "audit") setSelection(null);
            }}
            open={(next, trigger) =>
              showSources({ evidence: next, origin: "audit" }, trigger)
            }
          />
          {evidenceOrigin === "audit" && sourcePanel}
        </MoreCharts>
        <MoreCharts title={localize(cultureCopy.title)}>
          <DiscussionCulture
            localize={localize}
            integer={integer}
            percentage={percentage}
            active={evidenceOrigin === "culture" ? evidence : null}
            clear={() => {
              if (evidenceOrigin === "culture") setSelection(null);
            }}
            open={(next, trigger) =>
              showSources({ evidence: next, origin: "culture" }, trigger)
            }
          />
          {evidenceOrigin === "culture" && sourcePanel}
        </MoreCharts>
        <MoreCharts title={localize(argumentCopy.title)}>
          <DiscussionArguments
            localize={localize}
            integer={integer}
            active={evidenceOrigin === "arguments" ? evidence : null}
            open={(next, trigger) =>
              showSources({ evidence: next, origin: "arguments" }, trigger)
            }
          />
          {evidenceOrigin === "arguments" && sourcePanel}
        </MoreCharts>
        <MoreCharts title={localize(observationViews.sample)}>
          <SampleOverview
            rows={data}
            selected={sample}
            open={(slice, trigger) => showSources({ sample: slice }, trigger)}
          />
          {sample && sourcePanel}
        </MoreCharts>
      </div>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-muted">
        {localize(copy.coverageNote)}
      </p>
    </div>
  );
}
