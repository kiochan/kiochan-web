import {
  cosplayDashboardCopy as copy,
  observationViews,
  cosplayObservation as study,
} from "@/content/site";
import { useStudyLanguage } from "../study-navigation";
import { languageColor } from "./comparison-grid";
import { toneColors } from "./question-overview";
export type SampleSlice = {
  field: "stance" | "tone" | "language";
  key: string;
};
type SampleControls = {
  selected: SampleSlice | null;
  open: (slice: SampleSlice, trigger: HTMLButtonElement) => void;
};

export function SampleOverview({
  rows,
  ...controls
}: SampleControls & {
  rows: readonly { language: string }[];
}) {
  const { localize, language } = useStudyLanguage();
  const counts = new Map<string, number>();
  for (const row of rows)
    counts.set(row.language, (counts.get(row.language) ?? 0) + 1);
  const shares = new Intl.NumberFormat(language, {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  return (
    <div className="grid gap-3 p-4 sm:grid-cols-2">
      <Distribution
        field="language"
        {...controls}
        label={localize(observationViews.languages)}
        shares={shares}
        entries={Array.from(counts, ([key, count]) => ({
          key,
          label:
            key in copy.groups
              ? localize(copy.groups[key as keyof typeof copy.groups])
              : key,
          count,
          color: languageColor(key),
        })).sort((a, b) => b.count - a.count)}
      />
      <Distribution
        field="stance"
        {...controls}
        label={localize(observationViews.overall)}
        shares={shares}
        entries={study.stances.map(({ key, count }) => ({
          key,
          label: localize(copy.groups[key]),
          count,
        }))}
      />
      <Distribution
        field="tone"
        {...controls}
        label={localize(copy.dimensions.tone)}
        shares={shares}
        entries={study.tone.map(({ count }, i) => {
          const index = [1, 0, 3, 2, 4, 5, 6][i];
          return {
            key: String(index),
            count,
            label: localize(copy.toneLabels[index]),
            color: `var(--kio-tone-${toneColors[index]})`,
          };
        })}
      />
    </div>
  );
}
function Distribution({
  label,
  entries,
  shares,
  field,
  selected,
  open,
}: SampleControls & {
  field: SampleSlice["field"];
  label: string;
  shares: Intl.NumberFormat;
  entries: readonly {
    key: string;
    label: string;
    count: number;
    color?: string;
  }[];
}) {
  const total = entries.reduce((sum, { count }) => sum + count, 0);

  return (
    <figure className="rounded-xl border border-edge bg-surface p-5 sm:p-6">
      <figcaption className="text-sm font-medium">
        {label} · {total}
      </figcaption>
      <ol className="mt-4 space-y-3">
        {entries.map(({ key, label, count, color }) => {
          const share = (count / total) * 100;
          return (
            <li key={key}>
              <button
                type="button"
                className="grid w-full gap-1 rounded-md p-1 text-start hover:bg-surface-muted aria-pressed:bg-surface-muted disabled:opacity-60"
                aria-controls="matching-posts"
                aria-pressed={selected?.field === field && selected.key === key}
                disabled={!count}
                onClick={(event) => open({ field, key }, event.currentTarget)}
              >
                <span className="flex justify-between gap-3 text-sm">
                  <span>{label}</span>
                  <span className="shrink-0 text-ink-muted tabular-nums">
                    {count} · {shares.format(count / total)}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 rounded-full bg-surface-muted"
                >
                  <span
                    className="block h-full rounded-full bg-brand"
                    style={{ width: `${share}%`, backgroundColor: color }}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
