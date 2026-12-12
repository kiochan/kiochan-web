import {
  fillMessage,
  type MassieFilters,
  type MassieUi,
} from "@/content/massie-ai-message-types";
import styles from "./reply-charts.module.css";
import {
  type CodedReply,
  hasUsableText,
  type ReplyRecord,
  replyDay,
} from "./reply-data";

export type Metric = "stance" | "tone";
export type FilterKey = "day" | "topic" | Metric;
export type ReplyFilters = Record<FilterKey, string>;
type Selection = (key: FilterKey, value: string) => void;
type ChartCopy = { ui: MassieUi; labels: MassieFilters; locale: string };

const colors: Record<Metric, Record<string, string>> = {
  stance: {
    support: "var(--kio-chart-iris)",
    mixed: "var(--kio-chart-sun)",
    oppose: "var(--kio-chart-rose)",
    unclear: "var(--kio-chart-slate)",
  },
  tone: {
    approving: "var(--kio-chart-sea)",
    reasoned: "var(--kio-chart-sky)",
    concerned: "var(--kio-chart-sun)",
    mocking: "var(--kio-chart-iris)",
    hostile: "var(--kio-chart-rose)",
    "matter-of-fact": "var(--kio-chart-slate)",
  },
};

const panelClass = "surface-panel p-4 sm:p-5";
const legendControl =
  "flex min-h-8 items-center gap-2 rounded-md border px-2 py-1 text-start text-xs leading-snug hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus aria-pressed:border-brand aria-pressed:bg-surface-muted";
const legendDot = "size-2.5 shrink-0 rounded-full";
const replyCount = (count: number, ui: MassieUi, number: Intl.NumberFormat) =>
  fillMessage(count === 1 ? ui.oneReply : ui.manyReplies, {
    count: number.format(count),
  });

function metricEntries(metric: Metric, labels: MassieFilters) {
  return Object.entries(labels[metric].labels).map(([key, label]) => ({
    key,
    label,
    color: colors[metric][key],
  }));
}

export function RepliesTimeline({
  days,
  replies,
  selected,
  select,
  ui,
  locale,
}: Pick<ChartCopy, "ui" | "locale"> & {
  days: string[];
  replies: ReplyRecord[];
  selected: string;
  select: Selection;
}) {
  const number = new Intl.NumberFormat(locale);
  const fullDay = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  });
  const month = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const grouped = Object.groupBy(replies, ({ date }) => replyDay(date));
  const columns = days.map((key) => {
    const records = grouped[key] ?? [];
    return {
      key,
      count: records.length,
      usable: records.filter(hasUsableText).length,
    };
  });
  const max = Math.max(1, ...columns.map(({ count }) => count));
  return (
    <section
      aria-labelledby="discussion-timeline"
      aria-describedby="timeline-instructions"
      className={panelClass}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2
          id="discussion-timeline"
          className="text-lg font-semibold tracking-tight"
        >
          {ui.byDate}
        </h2>
        {days[0] && (
          <span className="text-xs text-ink-muted">
            {month.format(new Date(days[0]))} · {ui.berlinTime}
          </span>
        )}
      </div>
      <div
        className="mt-4 grid gap-0.5 sm:gap-1"
        style={{
          gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`,
        }}
      >
        {columns.map(({ key, count, usable }) => (
          <button
            type="button"
            key={key}
            className="group flex min-w-0 cursor-pointer flex-col items-center rounded-md border border-transparent px-0.5 pb-1.5 pt-6 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus aria-pressed:border-brand aria-pressed:bg-surface-muted"
            aria-pressed={selected === key}
            aria-controls="massie-results"
            aria-label={fillMessage(ui.dateCount, {
              date: fullDay.format(new Date(key)),
              count: replyCount(count, ui, number),
              usable: number.format(usable),
            })}
            onClick={() => select("day", key)}
          >
            <span
              aria-hidden="true"
              className="flex h-18 w-full items-end justify-center border-b border-edge sm:h-22"
            >
              <span
                className="relative flex w-3/5 min-w-2 max-w-7 items-end rounded-t bg-(--kio-chart-slate)"
                style={{ height: `${(100 * count) / max}%` }}
              >
                <span className="absolute start-1/2 bottom-full mb-1 w-max -translate-x-1/2 font-mono text-xs font-semibold tabular-nums text-ink">
                  {number.format(count)}
                </span>
                <span
                  className="w-full rounded-t bg-(--kio-chart-sea)"
                  style={{ height: `${count ? (100 * usable) / count : 0}%` }}
                />
              </span>
            </span>
            <time
              dateTime={key}
              className="mt-1.5 text-xs tabular-nums text-ink-muted group-aria-pressed:font-semibold group-aria-pressed:text-ink"
            >
              {number.format(new Date(key).getUTCDate())}
            </time>
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs leading-relaxed text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`${legendDot} bg-(--kio-chart-sea)`}
          />
          {ui.available}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`${legendDot} bg-(--kio-chart-slate)`}
          />
          {ui.noUsableText}
        </span>
      </div>
      <p id="timeline-instructions" className="sr-only">
        {ui.dateNote}
      </p>
    </section>
  );
}

export function ArgumentChart({
  replies,
  filters,
  metric,
  setMetric,
  select,
  selectSegment,
  ui,
  labels,
  locale,
}: ChartCopy & {
  replies: CodedReply[];
  filters: ReplyFilters;
  metric: Metric;
  setMetric: (metric: Metric) => void;
  select: Selection;
  selectSegment: (topic: string, metric: Metric, key: string) => void;
}) {
  const number = new Intl.NumberFormat(locale);
  const legend = metricEntries(metric, labels);
  const percent = new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 1,
  });
  const topics = Object.entries(labels.topic.labels)
    .map(([key, label]) => {
      const members = replies.filter((reply) =>
        reply.topics.some((topic) => topic === key),
      );
      const counts = Object.groupBy(members, (reply) => reply[metric]);
      return { key, label, count: members.length, counts };
    })
    .sort((a, b) => b.count - a.count);
  const step = Math.max(
    1,
    Math.ceil(Math.max(0, ...topics.map(({ count }) => count)) / 4),
  );
  const scale = 4 * step;
  const topicGrid =
    "grid items-center gap-x-2 sm:grid-cols-[minmax(9.5rem,27%)_minmax(0,1fr)_1.6rem] lg:gap-x-3";
  return (
    <section
      id="arguments"
      aria-labelledby="arguments-title"
      className={`${panelClass} scroll-mt-24 sm:scroll-mt-14 lg:p-6`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 [&>div]:flex-[1_1_15rem]">
        <div>
          <h2
            id="arguments-title"
            className="text-lg font-semibold tracking-tight sm:text-xl"
          >
            {ui.byArgument}
          </h2>
          <p className="mt-2 max-w-md text-[0.8125rem] leading-relaxed text-ink-muted">
            {ui.argumentNote}
          </p>
        </div>
        <fieldset className="inline-flex gap-1 rounded-lg border border-edge bg-surface-muted p-1">
          <legend className="sr-only">{ui.compareBy}</legend>
          {(["stance", "tone"] as const).map((dimension) => (
            <button
              key={dimension}
              type="button"
              aria-pressed={metric === dimension}
              onClick={() => setMetric(dimension)}
              className="min-h-8 cursor-pointer rounded-md px-3 text-xs text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-focus aria-pressed:bg-brand aria-pressed:font-semibold aria-pressed:text-on-brand"
            >
              {dimension === "stance" ? ui.stanceMetric : ui.toneMetric}
            </button>
          ))}
        </fieldset>
      </div>
      <ul
        className="mt-3 flex flex-wrap gap-x-1 gap-y-0.5"
        aria-label={ui.legend}
      >
        {legend.map(({ key, label, color }) => (
          <li key={key}>
            <button
              type="button"
              aria-controls="massie-results"
              aria-pressed={filters[metric] === key}
              onClick={() => select(metric, key)}
              className={`${legendControl} cursor-pointer border-transparent`}
            >
              <span
                aria-hidden="true"
                className={legendDot}
                style={{ backgroundColor: color }}
              />
              {label}
            </button>
          </li>
        ))}
      </ul>
      <div className={`mt-4 ${topicGrid}`} aria-hidden="true">
        <span className="hidden sm:block" />
        <div className="flex justify-between font-mono text-xs tabular-nums text-ink-muted">
          {[0, 1, 2, 3, 4].map((tick) => (
            <span key={tick}>{number.format(tick * step)}</span>
          ))}
        </div>
      </div>
      <ul className="mt-1 divide-y divide-edge/40">
        {topics.map(({ key, label, count, counts }) => (
          <li
            key={key}
            className={`${topicGrid} gap-y-0 py-1 sm:min-h-12 sm:py-1`}
          >
            <button
              type="button"
              aria-pressed={filters.topic === key}
              aria-controls="massie-results"
              onClick={() => select("topic", key)}
              className="flex min-h-9 cursor-pointer items-center justify-between gap-2 rounded-md px-1 text-start text-sm leading-snug [overflow-wrap:anywhere] hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus aria-pressed:bg-surface-muted aria-pressed:font-semibold"
            >
              {label}
              <span
                aria-hidden="true"
                className="font-mono tabular-nums text-ink-muted sm:hidden"
              >
                {number.format(count)}
              </span>
            </button>
            <div
              className={`${styles.plotTrack} relative flex h-8 min-w-0 items-center border-e border-edge/65`}
            >
              <div
                className="flex h-6 items-stretch"
                style={{ width: `${(count / scale) * 100}%` }}
              >
                {legend.map(({ key: value, label: caption, color }) => {
                  const amount =
                    counts[value as keyof typeof counts]?.length ?? 0;
                  if (!amount) return null;
                  const selected =
                    filters.topic === key && filters[metric] === value;
                  const muted =
                    (filters.topic && filters.topic !== key) ||
                    (filters[metric] && filters[metric] !== value);
                  const detail = `${caption} · ${number.format(amount)} (${percent.format(amount / count)})`;
                  return (
                    <button
                      type="button"
                      key={value}
                      aria-controls="massie-results"
                      aria-pressed={selected}
                      aria-label={`${label} · ${caption} · ${replyCount(amount, ui, number)}`}
                      data-muted={muted || undefined}
                      onClick={() => selectSegment(key, metric, value)}
                      className={styles.segment}
                      style={{ backgroundColor: color, flex: amount }}
                    >
                      <span aria-hidden="true">{detail}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <span className="hidden text-end font-mono text-xs font-medium tabular-nums text-ink sm:block">
              {number.format(count)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ReplyDistribution({
  metric,
  replies,
  filters,
  select,
  ui,
  labels,
  locale,
}: ChartCopy & {
  metric: Metric;
  replies: CodedReply[];
  filters: ReplyFilters;
  select: Selection;
}) {
  const number = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 0,
  });
  const counts = Object.groupBy(replies, (reply) => reply[metric]);
  const entries = metricEntries(metric, labels).map((entry) => ({
    ...entry,
    count: counts[entry.key as keyof typeof counts]?.length ?? 0,
  }));
  const total = replies.length || 1;
  return (
    <section aria-labelledby={`massie-${metric}-title`} className={panelClass}>
      <h2
        id={`massie-${metric}-title`}
        className="text-lg font-semibold tracking-tight"
      >
        {labels[metric].title}
      </h2>
      <p className="mt-1 text-xs text-ink-muted">
        {fillMessage(ui.distributionCount, {
          count: replyCount(replies.length, ui, number),
        })}
      </p>
      <div className={styles.distribution}>
        <span aria-hidden="true" className={styles.ringTotal}>
          {number.format(replies.length)}
        </span>
        <ul>
          {entries.map(({ key, label, color, count }, index) => {
            const share = count / total;
            const start =
              entries
                .slice(0, index)
                .reduce((sum, item) => sum + item.count, 0) / total;
            const gap = share === 1 ? 0 : Math.min(0.65, share * 20);
            return (
              <li key={key}>
                <button
                  type="button"
                  aria-controls="massie-results"
                  aria-pressed={filters[metric] === key}
                  onClick={() => select(metric, key)}
                  className="grid min-h-9 w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-1.5 rounded-lg border border-transparent px-1 [overflow-wrap:anywhere] py-1 text-start text-[0.8125rem] leading-snug hover:bg-surface-muted focus-visible:bg-surface-muted aria-pressed:bg-brand/10 aria-pressed:border-brand"
                >
                  {count > 0 && (
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke={color}
                        pathLength="100"
                        strokeDasharray={`${share * 100 - gap} 100`}
                        strokeDashoffset={-100 * start - gap / 2}
                      />
                    </svg>
                  )}
                  <span
                    className={legendDot}
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-pretty">{label}</span>
                  <span className="font-semibold tabular-nums">
                    {number.format(count)}
                  </span>
                  <span className="min-w-[4ch] text-end tabular-nums text-ink-muted">
                    {percent.format(share)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
