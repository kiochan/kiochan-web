import { useState } from "react";
import { cosplayDashboardCopy } from "@/content/site";
import {
  type AuditLabels,
  auditClaims,
  auditCopy,
  auditTargets,
} from "@/content/tokyo-cosplay-audit";
import review from "@/content/tokyo-cosplay-audit.json";
import { readingFor, topicNames } from "@/content/tokyo-cosplay-positions";
import { ComparisonGrid, languageColor } from "./comparison-grid";
import type { Evidence } from "./discussion-arguments";

export type AuditProps = {
  localize: (labels: AuditLabels) => string;
  integer: Intl.NumberFormat;
  percentage: Intl.NumberFormat;
  active: Evidence | null;
  open: (evidence: Evidence, trigger: HTMLButtonElement) => void;
  clear: () => void;
};

const languageNames: Record<string, AuditLabels> = cosplayDashboardCopy.groups;
const hostilePosts = review.filter((post) => post.hostile);
const targetPosts = review.filter((post) => post.targets.length > 0);
const topics = Object.keys(topicNames);
const postById = new Map(review.map((post) => [post.id, post]));
export const reviewedTextLanguage = (id: string) => postById.get(id)?.language;
const control =
  "rounded-lg border border-edge px-3 py-1.5 text-sm hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand";

export function PostAuditNote({
  id,
  localize,
}: {
  id: string;
  localize: AuditProps["localize"];
}) {
  const post = postById.get(id);
  if (!post) return null;
  return (
    <div className="mt-2 grid gap-1 border-s-2 border-edge ps-2 text-xs leading-relaxed text-ink-muted">
      <p>
        {localize(auditCopy.claims)} · {localize(auditClaims[post.claim])}
      </p>
      {post.truncated && <p>{localize(auditCopy.truncated)}</p>}
      {post.targets.length > 0 && (
        <p>
          {localize(auditCopy.targets)} ·{" "}
          {post.targets
            .map((target) => localize(auditTargets[target]))
            .join(" / ")}
        </p>
      )}
      <p>
        {localize(auditCopy.evidence)} · <span lang="en">{post.note}</span>
      </p>
    </div>
  );
}

export function DiscussionAudit({
  localize,
  integer,
  percentage,
  active,
  open,
  clear,
}: AuditProps) {
  const [dimension, setDimension] = useState<"targets" | "claims">("targets");
  const [matrix, setMatrix] = useState(false);
  const [allClaims, setAllClaims] = useState(true);
  const [allTargets, setAllTargets] = useState(false);
  const [topic, setTopic] = useState("");
  const forClaims = dimension === "claims";
  const expanded = forClaims ? review : targetPosts;
  const showAll = forClaims ? allClaims : allTargets;
  const cohort = showAll ? expanded : hostilePosts;
  const posts = topic
    ? cohort.filter((post) => readingFor(post.id).topic.includes(topic))
    : cohort;
  const labels = dimension === "targets" ? auditTargets : auditClaims;
  const tone = dimension === "targets" ? "tone-sarcasm" : "tone-factual";
  const languages = new Map<string, typeof posts>();
  const members = new Map<string, Set<string>>();

  for (const post of posts) {
    const language = languages.get(post.language) ?? [];
    language.push(post);
    languages.set(post.language, language);
    for (const key of dimension === "targets" ? post.targets : [post.claim]) {
      const ids = members.get(key) ?? new Set<string>();
      ids.add(post.id);
      members.set(key, ids);
    }
  }

  const languageColumns = [...languages].sort(
    ([firstKey, first], [secondKey, second]) =>
      second.length - first.length || firstKey.localeCompare(secondKey),
  );
  const columns = [
    [auditCopy.total, posts] as const,
    ...languageColumns.map(
      ([key, rows]) => [languageNames[key], rows] as const,
    ),
  ];
  const rows = [...members].sort(
    ([, first], [, second]) => second.size - first.size,
  );

  const order = ["ja", "en", "zh"];
  const featured = languageColumns
    .slice(0, 3)
    .sort(
      ([a], [b]) =>
        (order.includes(a) ? order.indexOf(a) : order.length) -
        (order.includes(b) ? order.indexOf(b) : order.length),
    );
  const dashboard = cosplayDashboardCopy;
  function cell(
    label: AuditLabels,
    context: AuditLabels,
    sample: typeof posts,
    ids: Set<string>,
  ) {
    const matches = sample
      .filter((post) => ids.has(post.id))
      .map((post) => post.id);
    return {
      count: matches.length,
      description: `${localize(label)} · ${localize(context)} · ${integer.format(matches.length)} / ${integer.format(sample.length)} · ${percentage.format(matches.length / sample.length)}`,
      selected: active?.label === label && active.context === context,
      open: (trigger: HTMLButtonElement) =>
        open({ label, context, posts: matches }, trigger),
    };
  }
  return (
    <section
      className="mt-8 rounded-2xl border border-edge bg-surface p-4 sm:p-7"
      aria-labelledby="discussion-audit"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-1 text-sm font-medium text-brand">
            {localize(auditCopy.title)} · {integer.format(posts.length)}
          </p>
          <h2
            id="discussion-audit"
            className="scroll-mt-[calc(var(--chart-top)+3rem)] text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {localize(
              forClaims ? auditCopy.questionClaims : auditCopy.questionTargets,
            )}
          </h2>
        </div>
        <fieldset className="flex min-w-0 flex-wrap gap-1 rounded-xl bg-surface-muted p-1">
          <legend className="sr-only">{localize(dashboard.view)}</legend>
          {(["direct", "matrix"] as const).map((option) => (
            <button
              type="button"
              className="rounded-lg px-3 py-2 text-sm text-ink-muted hover:text-ink aria-pressed:bg-surface aria-pressed:font-semibold aria-pressed:text-ink"
              key={option}
              aria-pressed={matrix === (option === "matrix")}
              onClick={() => {
                setMatrix(option === "matrix");
                clear();
              }}
            >
              {localize(dashboard[option])}
            </button>
          ))}
        </fieldset>
      </div>
      {!matrix && !forClaims && !showAll && !topic && (
        <p className="mt-3 text-base font-medium leading-relaxed">
          {localize(auditCopy.targetFinding)
            .split(/(\{others\}|\{cosplayer\})/)
            .map((part) => {
              if (part !== "{others}" && part !== "{cosplayer}")
                return part.replace("{total}", integer.format(posts.length));
              const key = part === "{others}" ? "r" : "c";
              const result = cell(
                labels[key],
                auditCopy.total,
                posts,
                members.get(key) ?? new Set(),
              );
              return (
                <button
                  key={key}
                  type="button"
                  className="cursor-pointer rounded-md bg-surface-muted px-1.5 text-lg font-bold text-ink tabular-nums hover:bg-surface aria-pressed:ring-1 aria-pressed:ring-ink-muted"
                  aria-label={result.description}
                  aria-controls="matching-posts"
                  aria-pressed={result.selected}
                  onClick={(event) => result.open(event.currentTarget)}
                >
                  {integer.format(result.count)}
                </button>
              );
            })}
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <fieldset className="flex min-w-0 flex-wrap gap-2">
          <legend className="sr-only">{localize(auditCopy.title)}</legend>
          {(["targets", "claims"] as const).map((option) => (
            <button
              type="button"
              className={control}
              key={option}
              aria-pressed={option === dimension}
              onClick={() => {
                setDimension(option);
                clear();
              }}
            >
              {localize(auditCopy[option])}
            </button>
          ))}
        </fieldset>
        <div className="flex min-w-0 max-w-full flex-wrap gap-2">
          <label className="grid min-w-0 max-w-full gap-1 text-xs text-ink-muted">
            {localize(auditCopy.cohort)}
            <select
              className="min-w-0 rounded-lg border border-edge bg-surface px-2 py-1.5 text-sm text-ink"
              value={String(showAll)}
              onChange={(event) => {
                (forClaims ? setAllClaims : setAllTargets)(
                  event.target.value === "true",
                );
                clear();
              }}
            >
              <option value="false">
                {localize(auditCopy.hostile)} ·{" "}
                {integer.format(hostilePosts.length)}
              </option>
              <option value="true">
                {localize(
                  forClaims ? auditCopy.reviewed : auditCopy.expandedTargets,
                )}{" "}
                · {integer.format(expanded.length)}
              </option>
            </select>
          </label>
          <label className="grid min-w-0 max-w-full gap-1 text-xs text-ink-muted">
            {localize(dashboard.dimensions.topic)}
            <select
              className="min-w-0 rounded-lg border border-edge bg-surface px-2 py-1.5 text-sm text-ink"
              value={topic}
              onChange={(event) => {
                setTopic(event.target.value);
                clear();
              }}
            >
              <option value="">{localize(auditCopy.everyTopic)}</option>
              {topics.map((key) => (
                <option key={key} value={key}>
                  {localize(topicNames[key])}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted" role="status">
        {localize(forClaims ? auditCopy.single : auditCopy.overlap)}{" "}
        {localize(matrix ? dashboard.chartHint : dashboard.ratio)}
      </p>
      {topic && (
        <p className="mt-2 text-sm text-ink-muted">
          {localize(dashboard.topicLimit)}
        </p>
      )}
      {!posts.length ? (
        <p className="my-4 text-sm">{localize(dashboard.noData)}</p>
      ) : !matrix ? (
        <ComparisonGrid
          columns={featured.map(([key, sample]) => ({
            key,
            label: localize(languageNames[key]),
            sample: sample.length,
            color: languageColor(key),
          }))}
          rows={rows.slice(0, 5).map(([key, ids]) => ({
            key,
            label: localize(labels[key]),
            cells: featured.map(([code, sample]) =>
              cell(labels[key], languageNames[code], sample, ids),
            ),
          }))}
          heading={localize(auditCopy[dimension])}
          integer={integer}
          percentage={percentage}
          small={localize(dashboard.small)}
          footer={
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              {localize(auditCopy.preview)}
            </p>
          }
        />
      ) : (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span>{localize(auditCopy.less)}</span>
            <div aria-hidden="true" className="flex gap-0.5">
              {[0, 0.25, 0.5, 0.75, 1].map((share) => (
                <span
                  key={share}
                  className="h-2 w-5 rounded-sm"
                  style={{
                    backgroundColor: `color-mix(in srgb, var(--kio-${tone}) ${8 + 59 * share}%, var(--kio-color-surface))`,
                  }}
                />
              ))}
            </div>
            <span>{localize(auditCopy.more)}</span>
            <span className="ms-auto">{localize(auditCopy.small)}</span>
          </div>
          <div className="mt-3 overflow-x-auto rounded-xl border border-edge">
            <table
              aria-label={localize(auditCopy[dimension])}
              className="w-full min-w-[57rem] border-collapse text-sm"
            >
              <thead className="bg-surface-muted">
                <tr>
                  <th
                    scope="col"
                    className="sticky start-0 z-10 w-36 min-w-32 bg-surface-muted md:w-60 p-2 text-start font-semibold"
                  >
                    {localize(auditCopy[dimension])}
                  </th>
                  {columns.map(([label, sample]) => (
                    <th
                      scope="col"
                      key={label[0]}
                      className="min-w-[4.75rem] px-1 py-2 align-bottom font-medium"
                    >
                      {localize(label)}
                      <span className="block text-xs text-ink-muted tabular-nums">
                        n = {integer.format(sample.length)}
                        {sample.length < 10 ? " *" : ""}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([key, ids]) => {
                  const label = labels[key];
                  return (
                    <tr key={key} className="border-t border-edge">
                      <th
                        scope="row"
                        className="sticky start-0 z-10 max-w-36 bg-surface md:max-w-64 p-2 text-start font-medium"
                      >
                        {localize(label)}
                      </th>
                      {columns.map(([columnLabel, sample]) => {
                        const result = cell(label, columnLabel, sample, ids);
                        const share = result.count / sample.length;
                        return (
                          <td key={columnLabel[0]} className="p-1 text-center">
                            {result.count ? (
                              <button
                                type="button"
                                aria-controls="matching-posts"
                                aria-label={result.description}
                                aria-pressed={result.selected}
                                onClick={(event) =>
                                  result.open(event.currentTarget)
                                }
                                className="block w-full rounded-md border border-transparent px-1 py-1.5 text-xs leading-tight tabular-nums hover:border-brand aria-pressed:border-brand aria-pressed:ring-1 aria-pressed:ring-brand"
                                style={{
                                  backgroundColor: `color-mix(in srgb, var(--kio-${tone}) ${8 + 59 * share}%, var(--kio-color-surface))`,
                                }}
                              >
                                <span className="block text-sm font-semibold">
                                  {integer.format(result.count)}
                                </span>
                                <span>{percentage.format(share)}</span>
                              </button>
                            ) : (
                              <span className="text-xs text-ink-muted tabular-nums">
                                0
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
      <div className="mt-4 flex flex-wrap items-start gap-x-6 gap-y-3 text-sm">
        <details className="min-w-0">
          <summary className="cursor-pointer font-medium text-brand">
            {localize(auditCopy.languageList)}
          </summary>
          <ul className="mt-3 flex flex-wrap gap-2">
            {languageColumns.map(([key, rows]) => {
              const label = languageNames[key];
              return (
                <li key={key}>
                  <button
                    type="button"
                    className={`inline-flex items-center gap-2 bg-surface ${control}`}
                    aria-controls="matching-posts"
                    aria-pressed={active?.label === label && !active.target}
                    onClick={(event) =>
                      open(
                        { label, posts: rows.map(({ id }) => id) },
                        event.currentTarget,
                      )
                    }
                  >
                    <span
                      className="size-2.5 rounded-full"
                      aria-hidden="true"
                      style={{
                        backgroundColor: languageColor(key),
                      }}
                    />
                    {localize(label)}{" "}
                    <span className="font-medium tabular-nums">
                      {integer.format(rows.length)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </details>
        <details className="min-w-0">
          <summary className="cursor-pointer font-medium text-brand">
            {localize(dashboard.readChart)}
          </summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink-muted">
            {localize(auditCopy.scope)} {localize(auditCopy.denominator)}
          </p>
        </details>
        <a href="#reaction-comparison" className="ms-auto text-brand text-link">
          {localize(auditCopy.comparison)} ↓
        </a>
      </div>
    </section>
  );
}
