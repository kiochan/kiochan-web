import { useState } from "react";
import { cosplayDashboardCopy as copy } from "@/content/site";
import { type AuditLabels, auditCopy } from "@/content/tokyo-cosplay-audit";
import audit from "@/content/tokyo-cosplay-audit.json";
import {
  type CultureReading,
  cultureLabels,
  cultureViews,
  cultureCopy as words,
} from "@/content/tokyo-cosplay-culture";
import reviews from "@/content/tokyo-cosplay-culture.json";
import { ComparisonGrid } from "./comparison-grid";
import type { AuditProps } from "./discussion-audit";

const byId = new Map(reviews.map((post) => [post.id, post]));
const groupNames: Record<string, AuditLabels> = copy.groups;
const groups = Object.entries(Object.groupBy(audit, (post) => post.language))
  .map(([key, posts]) => ({ key, label: groupNames[key], posts: posts ?? [] }))
  .sort(
    (a, b) => b.posts.length - a.posts.length || a.key.localeCompare(b.key),
  );
const all = { key: "all", label: auditCopy.total, posts: audit };
const columns = [all, ...groups];
const featured = groups.slice(0, 3);
const modes = Object.keys(cultureViews) as (keyof typeof cultureViews)[];
const readings = Object.values(cultureViews).flat();
const colors: Record<CultureReading, string> = {
  inviteHome: "tone-warmth",
  invite: "tone-factual",
  mock: "tone-sarcasm",
  leave: "tone-hostility",
  conditionalExit: "stance-humor",
  redirect: "tone-concern",
  figurative: "stance-neutral",
  accept: "tone-warmth",
  conditionalWelcome: "tone-factual",
  resistExclusion: "tone-playfulness",
  questionRules: "tone-sarcasm",
  restrict: "tone-concern",
  adapt: "stance-neutral",
  belonging: "stance-humor",
  stereotype: "tone-hostility",
  report: "tone-factual",
  other: "stance-neutral",
  uncertain: "tone-concern",
  missing: "tone-unclear",
};
const bins = new Map(
  readings.map((reading) => [
    reading,
    new Map(
      columns.map((column) => [
        column.key,
        column.posts
          .filter((post) => byId.get(post.id)?.reading === reading)
          .map((post) => post.id),
      ]),
    ),
  ]),
);
const viewCounts = new Map(
  modes.map((mode) => [
    mode,
    cultureViews[mode].reduce(
      (sum, reading) => sum + (bins.get(reading)?.get(all.key)?.length ?? 0),
      0,
    ),
  ]),
);

export function CultureNote({
  id,
  localize,
}: {
  id: string;
  localize: AuditProps["localize"];
}) {
  const post = byId.get(id);
  if (!post) return null;
  return (
    <div className="mt-2 max-w-3xl text-sm leading-relaxed">
      <p>
        <span className="text-brand">{localize(words.title)}</span> ·{" "}
        {localize(cultureLabels[post.reading as CultureReading])}
      </p>
      {post.cue && (
        <p className="mt-1 text-xs text-ink-muted">
          {localize(words.cue)} · <q dir="auto">{post.cue}</q>
        </p>
      )}
      {post.reason && (
        <p className="mt-1 text-xs text-ink-muted" lang="en">
          {post.reason}
        </p>
      )}
    </div>
  );
}

export function DiscussionCulture({
  localize,
  integer,
  percentage,
  active,
  open,
  clear,
}: AuditProps) {
  const [mode, setMode] = useState<keyof typeof cultureViews | "matrix">(
    "invitations",
  );
  const matrix = mode === "matrix";
  const displayed = matrix ? readings : cultureViews[mode];
  const scale =
    mode === "invitations" ? 0.05 : mode === "conditions" ? 0.25 : 1;

  function cell(reading: CultureReading, column: (typeof columns)[number]) {
    const label = cultureLabels[reading];
    const posts = bins.get(reading)?.get(column.key) ?? [];
    const count = posts.length;
    const share = count / column.posts.length;
    return {
      count,
      share,
      description: `${localize(label)} · ${localize(column.label)} · ${integer.format(count)} / ${integer.format(column.posts.length)} · ${percentage.format(share)}`,
      selected: active?.label === label && active.context === column.label,
      open: (trigger: HTMLButtonElement) =>
        open({ label, context: column.label, posts }, trigger),
    };
  }
  function rowButton(reading: CultureReading) {
    const value = cell(reading, all);
    return (
      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-md px-1 text-start hover:bg-surface-muted aria-pressed:bg-surface-muted aria-pressed:font-semibold"
        aria-controls="matching-posts"
        aria-label={value.description}
        aria-pressed={value.selected}
        onClick={(e) => value.open(e.currentTarget)}
      >
        {localize(cultureLabels[reading])}
        <span className="shrink-0 rounded-md bg-surface-muted px-2 py-1 text-sm font-semibold text-brand tabular-nums">
          {integer.format(value.count)}
        </span>
      </button>
    );
  }
  const rows = displayed.map((reading) => ({
    key: reading,
    label: rowButton(reading),
    color: `var(--kio-${colors[reading]})`,
    cells: featured.map((column) => cell(reading, column)),
  }));
  const limit = Math.max(
    scale,
    ...rows.flatMap((row) => row.cells.map((cell) => cell.share)),
  );
  return (
    <section
      aria-labelledby="culture"
      className="mt-8 rounded-2xl border border-edge bg-surface p-4 sm:p-7"
    >
      <p className="mb-1 text-sm font-medium text-brand">
        {localize(words.title)}
      </p>
      <h2
        id="culture"
        className="scroll-mt-[calc(var(--chart-top)+3rem)] text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        {localize(words.question)}
      </h2>
      <p className="mt-3 max-w-4xl text-base leading-relaxed">
        {localize(words.insight)}
      </p>
      <fieldset className="mt-5 flex min-w-0 flex-wrap gap-1 rounded-xl bg-surface-muted p-1 sm:w-fit">
        <legend className="sr-only">{localize(words.title)}</legend>
        {([...modes, "matrix"] as const).map((value) => (
          <button
            type="button"
            key={value}
            className="cursor-pointer rounded-lg px-3 py-2 text-sm text-ink-muted hover:text-ink aria-pressed:bg-surface aria-pressed:font-semibold aria-pressed:text-ink"
            aria-pressed={mode === value}
            onClick={() => {
              setMode(value);
              clear();
            }}
          >
            {value === "matrix"
              ? localize(words.fullMatrix).replace(
                  "{count}",
                  integer.format(all.posts.length),
                )
              : `${localize(words[value])} · ${integer.format(viewCounts.get(value) ?? 0)}`}
          </button>
        ))}
      </fieldset>
      <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs leading-relaxed text-ink-muted">
        <p>{localize(words.hint)}</p>
        <p role="status">
          {matrix
            ? localize(auditCopy.small)
            : localize(words.scale).replace("{max}", percentage.format(limit))}
        </p>
      </div>
      {!matrix ? (
        <ComparisonGrid
          columns={featured.map((column) => ({
            key: column.key,
            label: localize(column.label),
            sample: column.posts.length,
          }))}
          rows={rows}
          scale={limit}
          heading={localize(auditCopy.total)}
          integer={integer}
          percentage={percentage}
          small={localize(copy.small)}
        />
      ) : (
        <div className="mt-4 max-h-[70vh] overflow-auto rounded-xl border border-edge">
          <table
            className="w-full min-w-[66rem] border-separate border-spacing-0 text-sm"
            aria-label={localize(words.title)}
          >
            <thead className="sticky top-0 z-20 bg-surface-muted">
              <tr>
                <th
                  scope="col"
                  className="sticky start-0 z-10 w-40 bg-surface-muted p-2 text-start sm:w-64"
                >
                  {localize(auditCopy.total)} · {integer.format(audit.length)}
                </th>
                {groups.map((column) => (
                  <th
                    key={column.key}
                    scope="col"
                    className="min-w-20 px-1 py-3 align-bottom font-medium"
                  >
                    {localize(column.label)}
                    <span className="block text-xs text-ink-muted">
                      n = {integer.format(column.posts.length)}
                      {column.posts.length < 10 ? " *" : ""}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {readings.map((reading) => (
                <tr key={reading}>
                  <th
                    scope="row"
                    className="sticky start-0 z-10 border-t border-edge bg-surface p-2 text-xs font-medium sm:text-sm"
                  >
                    {rowButton(reading)}
                  </th>
                  {groups.map((column) => {
                    const value = cell(reading, column);
                    return (
                      <td
                        key={column.key}
                        className="border-t border-edge p-1 text-center text-xs tabular-nums"
                      >
                        {value.count ? (
                          <button
                            type="button"
                            aria-pressed={value.selected}
                            aria-label={value.description}
                            aria-controls="matching-posts"
                            onClick={(e) => value.open(e.currentTarget)}
                            className="w-full cursor-pointer rounded-md py-2 hover:ring-1 hover:ring-brand aria-pressed:ring-2 aria-pressed:ring-brand"
                            style={{
                              backgroundColor: `color-mix(in srgb,var(--kio-${colors[reading]}) ${column.posts.length < 10 ? 9 : 10 + value.share * 40}%,var(--kio-color-surface))`,
                            }}
                          >
                            <span className="block text-sm font-semibold">
                              {integer.format(value.count)}
                            </span>
                            {percentage.format(value.share)}
                          </button>
                        ) : (
                          <span className="text-ink-muted">0</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-medium text-brand">
          {localize(copy.readChart)}
        </summary>
        <p className="mt-2 max-w-4xl leading-relaxed text-ink-muted">
          {localize(words.homeRule)}
        </p>
        <p className="mt-2 max-w-4xl leading-relaxed text-ink-muted">
          {localize(words.method)} {localize(copy.smallNote)}
        </p>
      </details>
    </section>
  );
}
