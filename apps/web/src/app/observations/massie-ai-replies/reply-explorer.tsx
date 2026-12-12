"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { MaterialIcon } from "@/components/ui/material-icon";
import {
  fillMessage,
  type MassieFilters,
  type MassieUi,
} from "@/content/massie-ai-message-types";
import {
  ArgumentChart,
  type FilterKey,
  type Metric,
  RepliesTimeline,
  ReplyDistribution,
  type ReplyFilters,
} from "./reply-charts";
import {
  hasUsableText,
  type ReplyRecord,
  replyDay,
  replyUrl,
} from "./reply-data";

const keys = ["day", "topic", "stance", "tone"] as const;
const emptyFilters: ReplyFilters = { day: "", topic: "", stance: "", tone: "" };
const pageSize = 12;

const filterEvent = "massie-filters-change";
function subscribeToFilters(listener: () => void) {
  window.addEventListener(filterEvent, listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener(filterEvent, listener);
    window.removeEventListener("popstate", listener);
  };
}
const filterSnapshot = () => window.location.search;
const serverFilterSnapshot = () => "";

function readFilters(
  search: URLSearchParams,
  days: string[],
  labels: MassieFilters,
) {
  const filters = { ...emptyFilters };
  for (const key of keys) {
    const value = search.get(key);
    if (
      value &&
      (key === "day"
        ? days.includes(value)
        : Object.hasOwn(labels[key].labels, value))
    ) {
      filters[key] = value;
    }
  }
  return filters;
}

function matches(reply: ReplyRecord, day: string, filters: ReplyFilters) {
  if (filters.day && filters.day !== day) return false;
  if (!filters.topic && !filters.stance && !filters.tone) return true;
  return (
    hasUsableText(reply) &&
    (!filters.topic || reply.topics.some((topic) => topic === filters.topic)) &&
    (!filters.stance || reply.stance === filters.stance) &&
    (!filters.tone || reply.tone === filters.tone)
  );
}

function ReplyCard({
  reply,
  ui,
  labels,
  postingDate,
}: {
  reply: ReplyRecord;
  ui: MassieUi;
  labels: MassieFilters;
  postingDate: Intl.DateTimeFormat;
}) {
  return (
    <li className="surface-panel flex flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="break-all font-semibold">@{reply.handle}</h3>
        <time dateTime={reply.date} className="text-xs text-ink-muted">
          {postingDate.format(new Date(reply.date))}
        </time>
        {reply.status === "partial" && (
          <span className="text-xs text-ink-muted">{ui.partial}</span>
        )}
      </div>
      {reply.status === "unavailable" ? (
        <p className="mt-3 text-sm text-ink-muted">{ui.noText}</p>
      ) : (
        <>
          {reply.excerpt ? (
            <blockquote
              lang={reply.language}
              dir="auto"
              className="mt-3 text-sm leading-relaxed [overflow-wrap:anywhere]"
            >
              {reply.excerpt}
            </blockquote>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {reply.summary
                ? `${ui.summary} · ${reply.summary}`
                : ui.readSource}
            </p>
          )}
          <ul
            aria-label={ui.codes}
            className="mt-3 mb-2 flex flex-wrap gap-x-1.5 gap-y-1"
          >
            {[
              labels.stance.labels[reply.stance],
              labels.tone.labels[reply.tone],
              ...reply.topics.map((topic) => labels.topic.labels[topic]),
            ].map((label) => (
              <li
                key={label}
                className="rounded-md bg-surface-muted px-2 py-1 text-xs leading-snug text-ink-muted first:bg-brand/10 first:text-brand"
              >
                {label}
              </li>
            ))}
          </ul>
        </>
      )}
      <a
        href={replyUrl(reply)}
        data-link-control
        aria-label={fillMessage(ui.originalBy, { handle: reply.handle })}
        className="mt-auto inline-flex w-fit items-center gap-1.5 pt-4 text-sm font-medium text-brand text-link"
      >
        {ui.original}
        <MaterialIcon name="north_east" className="size-4" />
      </a>
    </li>
  );
}

export function ReplyExplorer({
  replies,
  ui,
  labels,
  locale,
  countNote,
  article,
}: {
  article: string;
  replies: ReplyRecord[];
  ui: MassieUi;
  labels: MassieFilters;
  locale: string;
  countNote: string;
}) {
  const [limit, setLimit] = useState(pageSize);
  const query = useSyncExternalStore(
    subscribeToFilters,
    filterSnapshot,
    serverFilterSnapshot,
  );
  const dated = replies.map((reply) => ({ reply, day: replyDay(reply.date) }));
  const days = [...new Set(dated.map(({ day }) => day))].sort();
  const search = new URLSearchParams(query);
  const metric = search.get("metric") === "tone" ? "tone" : "stance";
  const filters = readFilters(search, days, labels);
  const active = keys.filter((key) => filters[key]);
  const matching = (scope: ReplyFilters) =>
    dated
      .filter(({ reply, day }) => matches(reply, day, scope))
      .map(({ reply }) => reply);
  const results = matching(filters);
  const timeline = matching({ ...filters, day: "" });
  const argumentsData = matching({
    ...filters,
    topic: "",
    [metric]: "",
  }).filter(hasUsableText);
  const number = new Intl.NumberFormat(locale);
  const postingDate = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Berlin",
  });
  const filterDay = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

  function writeUrl(url: URL) {
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(filterEvent));
  }

  function setMetric(next: Metric) {
    const url = new URL(window.location.href);
    if (next === "tone") url.searchParams.set("metric", "tone");
    else url.searchParams.delete("metric");
    writeUrl(url);
  }

  function apply(next: ReplyFilters) {
    const url = new URL(window.location.href);
    for (const key of keys) {
      if (next[key]) url.searchParams.set(key, next[key]);
      else url.searchParams.delete(key);
    }
    writeUrl(url);
    setLimit(pageSize);
  }

  function select(key: FilterKey, value: string) {
    apply({ ...filters, [key]: filters[key] === value ? "" : value });
  }

  return (
    <div id="explore" className="space-y-4">
      <div
        className={`flex min-h-12 flex-wrap items-center justify-between gap-x-2 border-y border-edge py-1 text-[0.8125rem] sm:flex-nowrap sm:text-sm ${active.length ? "sticky top-[var(--site-header-height)] z-10 bg-canvas" : ""}`}
      >
        <a
          href="#massie-results"
          data-link-control
          className="inline-flex min-w-0 flex-1 items-center gap-1 py-2 font-semibold text-brand text-link sm:flex-initial"
        >
          {fillMessage(results.length === 1 ? ui.viewOne : ui.viewMany, {
            count: number.format(results.length),
          })}
          <MaterialIcon name="south" className="size-4" />
        </a>
        {active.length > 0 && (
          <ul
            aria-label={ui.active}
            className="order-last flex min-w-0 basis-full items-center gap-1.5 overflow-x-auto py-1 [scrollbar-width:thin] sm:order-none sm:flex-1"
          >
            {active.map((key) => {
              const label =
                key === "day"
                  ? filterDay.format(new Date(filters.day))
                  : (labels[key].labels as Record<string, string>)[
                      filters[key]
                    ];
              return (
                <li key={key}>
                  <button
                    type="button"
                    aria-label={fillMessage(ui.remove, { label })}
                    onClick={() => select(key, filters[key])}
                    className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg bg-brand/10 px-2.5 py-1.5 text-xs font-medium text-brand hover:bg-brand/20 focus-visible:-outline-offset-2"
                  >
                    {label} <span aria-hidden="true">×</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        {active.length > 0 ? (
          <button
            type="button"
            onClick={() => apply(emptyFilters)}
            className="shrink-0 cursor-pointer rounded-md px-2 py-1 text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            {ui.clear}
          </button>
        ) : (
          <Link
            data-link-control
            href={`${article}#method`}
            className="shrink-0 py-2 text-ink-muted text-link"
          >
            {ui.methodTitle}
          </Link>
        )}
      </div>
      <div className="grid items-start gap-5 min-[54rem]:grid-cols-[minmax(0,1.85fr)_minmax(19rem,1fr)]">
        <ArgumentChart
          ui={ui}
          labels={labels}
          locale={locale}
          replies={argumentsData}
          filters={filters}
          metric={metric}
          setMetric={setMetric}
          select={select}
          selectSegment={(topic, dimension, key) => {
            const selected =
              filters.topic === topic && filters[dimension] === key;
            apply({
              ...filters,
              topic: selected ? "" : topic,
              [dimension]: selected ? "" : key,
            });
          }}
        />
        <div className="grid items-start gap-5 sm:grid-cols-2 min-[54rem]:grid-cols-1">
          <ReplyDistribution
            ui={ui}
            labels={labels}
            locale={locale}
            metric={metric}
            replies={matching({ ...filters, [metric]: "" }).filter(
              hasUsableText,
            )}
            filters={filters}
            select={select}
          />
          <RepliesTimeline
            ui={ui}
            locale={locale}
            days={days}
            replies={timeline}
            selected={filters.day}
            select={select}
          />
        </div>
      </div>
      <p className="max-w-3xl text-xs leading-relaxed text-ink-muted sm:text-sm">
        {countNote}
      </p>

      <section
        id="massie-results"
        aria-labelledby="massie-results-title"
        className="mt-7 scroll-mt-24 border-t border-edge pt-6 sm:scroll-mt-14"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="massie-results-title"
            className="text-2xl font-semibold tracking-tight"
          >
            {ui.matching}
          </h2>
        </div>
        <p role="status" className="mt-2 text-sm text-ink-muted">
          {results.length === 0
            ? ui.empty
            : results.length === 1
              ? fillMessage(ui.showingOne, {
                  count: number.format(results.length),
                })
              : fillMessage(ui.showingMany, {
                  visible: number.format(Math.min(limit, results.length)),
                  total: number.format(results.length),
                })}
        </p>
        {results.length > 0 && (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
            {results.slice(0, limit).map((reply) => (
              <ReplyCard
                key={reply.id}
                reply={reply}
                ui={ui}
                labels={labels}
                postingDate={postingDate}
              />
            ))}
          </ul>
        )}
        {limit < results.length && (
          <button
            type="button"
            onClick={() => setLimit((current) => current + pageSize)}
            className="mx-auto mt-6 block min-h-11 cursor-pointer rounded-lg border border-edge bg-surface px-8 py-2 text-sm font-medium hover:border-brand"
          >
            {ui.more}
          </button>
        )}
      </section>
    </div>
  );
}
