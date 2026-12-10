import { useEffect } from "react";
import {
  cosplayDashboardCopy as copy,
  readingDeskCopy as desk,
} from "@/content/site";
import type { AuditLabels } from "@/content/tokyo-cosplay-audit";
import {
  type OverviewMetric,
  type OverviewRow,
  type OverviewSlice,
  overviewGroups,
  positionNames,
  positionsFor,
  type Subject,
  subjects,
} from "@/content/tokyo-cosplay-positions";
import { updatePageQuery, usePageQuery } from "@/lib/page-query";

export const toneColors = [
  "hostility",
  "concern",
  "sarcasm",
  "factual",
  "warmth",
  "playfulness",
  "unclear",
] as const;
export function stanceColor(key: string) {
  if (key === "unrated") return "var(--kio-tone-unclear)";
  if (key.endsWith("_limited")) return "var(--kio-stance-qualified)";
  return key.endsWith("_favor")
    ? "var(--kio-stance-favor)"
    : "var(--kio-stance-against)";
}
const toggler =
  "min-h-9 rounded-lg px-3 py-1.5 text-sm font-medium text-ink-muted hover:text-ink aria-pressed:bg-surface aria-pressed:text-ink aria-pressed:shadow-sm";
const languageNames: Record<string, AuditLabels> = copy.groups;
export function QuestionOverview({
  rows,
  t,
  integer,
  percentage,
  active,
  clear,
  open,
}: {
  rows: OverviewRow[];
  t: (copy: AuditLabels) => string;
  integer: Intl.NumberFormat;
  percentage: Intl.NumberFormat;
  active: OverviewSlice | null;
  clear: () => void;
  open: (
    slice: OverviewSlice,
    count: number,
    total: number,
    trigger: HTMLButtonElement,
  ) => void;
}) {
  const query = usePageQuery();
  const subject =
    subjects.find((key) => key === query.get("question")) ?? "wear";
  const metric: OverviewMetric =
    query.get("measure") === "tone" ? "tone" : "stance";
  const split = query.get("by") === "language";
  const expanded = query.get("more") === "1";
  useEffect(() => {
    function openReportQuestion() {
      const linked = subjects.find(
        (key) => window.location.hash === `#question-${key}`,
      );
      if (!linked) return;
      if (
        new URLSearchParams(window.location.search).get("question") !== linked
      ) {
        updatePageQuery({
          question: linked,
          measure: null,
          by: null,
          more: null,
          day: null,
          answer: null,
          answerLanguage: null,
        });
      }
      document.getElementById("reaction-comparison")?.scrollIntoView();
    }
    openReportQuestion();
    window.addEventListener("hashchange", openReportQuestion);
    return () => window.removeEventListener("hashchange", openReportQuestion);
  }, []);
  const { all, languages } = overviewGroups(rows, subject, metric);
  const groups = split ? (expanded ? languages : languages.slice(0, 3)) : [all];
  const series =
    metric === "stance"
      ? positionsFor(subject).map((key) => ({
          key,
          label: t(positionNames[key]),
          color: stanceColor(key),
        }))
      : copy.toneLabels.map((label, i) => ({
          key: String(i),
          label: t(label),
          color: `var(--kio-tone-${toneColors[i]})`,
        }));
  // Keep the category order identical across languages, with indeterminate readings last.
  series.sort(
    (a, b) =>
      Number(a.key === "unrated" || (metric === "tone" && a.key === "6")) -
        Number(b.key === "unrated" || (metric === "tone" && b.key === "6")) ||
      (all.counts.get(b.key) ?? 0) - (all.counts.get(a.key) ?? 0),
  );
  const choose = (next: Subject) => {
    updatePageQuery({ question: next, more: null }, "#reaction-comparison");
    clear();
  };
  const nPosts = (n: number) =>
    t(desk.nPosts).replace("{n}", integer.format(n));
  return (
    <section
      id="reaction-comparison"
      aria-labelledby="overview-question"
      className="mt-5 scroll-mt-[calc(var(--chart-top)+1rem)] overflow-hidden rounded-2xl border border-edge bg-surface lg:grid lg:grid-cols-[minmax(12rem,0.7fr)_minmax(0,2.4fr)]"
    >
      <div className="border-b border-edge bg-surface-muted p-4 lg:border-e lg:border-b-0 lg:p-5">
        <label
          htmlFor="overview-topic"
          className="text-sm font-semibold lg:hidden"
        >
          {t(desk.topics)}
        </label>
        <select
          id="overview-topic"
          value={subject}
          onChange={(event) => choose(event.target.value as Subject)}
          className="mt-2 block w-full min-w-0 rounded-lg border border-edge bg-surface p-2 text-base text-ink lg:hidden"
        >
          {subjects.map((key) => (
            <option key={key} value={key}>
              {t(desk.issue[key])}
            </option>
          ))}
        </select>
        <fieldset className="hidden min-w-0 lg:block">
          <legend className="mb-3 text-sm font-semibold">
            {t(desk.topics)}
          </legend>
          <div className="grid gap-1">
            {subjects.map((key) => (
              <button
                type="button"
                key={key}
                aria-pressed={key === subject}
                onClick={() => choose(key)}
                className="flex min-h-11 items-center justify-between gap-2 rounded-lg border-s-[3px] border-transparent px-3 py-2 text-start text-sm text-ink-muted hover:bg-surface aria-pressed:border-brand aria-pressed:bg-surface aria-pressed:font-semibold aria-pressed:text-ink"
              >
                {t(desk.issue[key])}
                {key === subject && (
                  <span aria-hidden="true" className="text-brand">
                    ›
                  </span>
                )}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="min-w-0 p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2
            id="overview-question"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {t(desk.issue[subject])}
          </h2>
          <p
            role="status"
            className="text-sm font-medium tabular-nums text-ink-muted"
          >
            {t(desk.scope).replace("{n}", integer.format(all.total))}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-edge py-2">
          <fieldset className="inline-flex min-w-0 flex-wrap gap-0.5 rounded-xl bg-surface-muted p-1">
            <legend className="sr-only">{t(copy.measure)}</legend>
            {(["stance", "tone"] as const).map((key) => (
              <button
                key={key}
                type="button"
                className={toggler}
                aria-pressed={key === metric}
                onClick={() => {
                  updatePageQuery(
                    { measure: key === "tone" ? key : null },
                    "#reaction-comparison",
                  );
                  clear();
                }}
              >
                {t(copy.dimensions[key])}
              </button>
            ))}
          </fieldset>
          <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              className="size-4 accent-brand"
              checked={split}
              onChange={(event) => {
                updatePageQuery(
                  { by: event.target.checked ? "language" : null, more: null },
                  "#reaction-comparison",
                );
                clear();
              }}
            />
            {t(desk.languages)}
          </label>
        </div>
        <h3 className="mt-5 text-lg font-semibold">
          {t(metric === "stance" ? desk.subject : desk.tone)}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">
          {t(desk.share)}
        </p>
        <div
          className={
            split
              ? "mt-4 grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr))]"
              : "mt-3"
          }
        >
          {groups.map((group) => {
            const name = group.language
              ? t(languageNames[group.language])
              : t(desk.whole);
            return (
              <div
                key={group.language}
                className={
                  split
                    ? "min-w-0 rounded-xl border border-edge p-3"
                    : "min-w-0"
                }
              >
                {split && (
                  <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 border-b border-edge pb-2">
                    <h4 className="font-semibold">{name}</h4>
                    <span className="text-xs tabular-nums text-ink-muted">
                      {nPosts(group.total)}
                      {group.total < 10 && ` · ${t(copy.small)}`}
                    </span>
                  </div>
                )}
                <ul className="grid gap-1">
                  {series.map((item) => {
                    const count = group.counts.get(item.key) ?? 0;
                    const fraction = group.total ? count / group.total : 0;
                    const description = `${t(desk.issue[subject])} · ${name} · ${item.label} · ${nPosts(count)} / ${nPosts(group.total)} · ${percentage.format(fraction)}`;
                    return (
                      <li key={item.key}>
                        <button
                          type="button"
                          disabled={!count}
                          aria-controls="matching-posts"
                          aria-label={description}
                          aria-pressed={Boolean(
                            active &&
                              active.key === item.key &&
                              active.language === group.language &&
                              active.metric === metric &&
                              active.subject === subject,
                          )}
                          onClick={(event) =>
                            open(
                              {
                                subject,
                                metric,
                                language: group.language,
                                key: item.key,
                              },
                              count,
                              group.total,
                              event.currentTarget,
                            )
                          }
                          className="grid min-h-12 w-full grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-2 gap-y-1.5 rounded-lg px-2 py-2 text-start enabled:hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-brand disabled:text-ink-muted aria-pressed:bg-surface-muted aria-pressed:ring-1 aria-pressed:ring-brand"
                        >
                          <span className="text-sm leading-snug">
                            {item.label}
                          </span>
                          <span className="whitespace-nowrap text-xs tabular-nums text-ink-muted">
                            <strong className="text-base font-semibold text-ink">
                              {integer.format(count)}
                            </strong>{" "}
                            · {percentage.format(fraction)}
                          </span>
                          <span
                            aria-hidden="true"
                            className="col-span-2 block h-2 overflow-hidden rounded-full bg-surface-muted"
                          >
                            <span
                              className="block h-full rounded-full"
                              style={{
                                width: `${fraction * 100}%`,
                                backgroundColor: item.color,
                              }}
                            />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        {split && languages.length > 3 && (
          <button
            className="mt-4 min-h-10 rounded-lg border border-edge px-3 text-sm text-brand hover:border-brand"
            type="button"
            aria-expanded={expanded}
            onClick={() => {
              updatePageQuery(
                { more: expanded ? null : "1" },
                "#reaction-comparison",
              );
              clear();
            }}
          >
            {expanded
              ? t(desk.fewer)
              : t(desk.more).replace("{n}", integer.format(languages.length))}
          </button>
        )}
      </div>
    </section>
  );
}
