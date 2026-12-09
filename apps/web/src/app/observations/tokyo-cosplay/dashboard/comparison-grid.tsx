import type { ReactNode } from "react";

const languageTokens: Record<string, string> = {
  ja: "tone-factual",
  en: "tone-warmth",
  zh: "tone-sarcasm",
  und: "tone-unclear",
  ru: "tone-hostility",
  es: "tone-concern",
  de: "tone-playfulness",
  in: "stance-humor",
  ko: "stance-neutral",
  th: "language-olive",
  it: "stance-neutral",
  fr: "tone-playfulness",
  pt: "stance-humor",
};

export function languageColor(language: string) {
  return `var(--kio-${languageTokens[language] ?? "tone-unclear"})`;
}

function barColor(color: string) {
  return `color-mix(in srgb, ${color} 76%, var(--kio-color-text))`;
}

type Column = {
  key: string;
  label: string;
  sample: number;
  color?: string;
};
type Row = {
  key: string;
  label: ReactNode;
  color?: string;
  cells: {
    count: number;
    description: string;
    selected: boolean;
    open: (trigger: HTMLButtonElement) => void;
  }[];
};

export function ComparisonGrid({
  columns,
  rows,
  heading,
  integer,
  percentage,
  small,
  footer,
  scale = 1,
}: {
  columns: Column[];
  rows: Row[];
  heading: string;
  integer: Intl.NumberFormat;
  percentage: Intl.NumberFormat;
  small: string;
  footer?: ReactNode;
  scale?: number;
}) {
  const peak = columns.map((_, index) =>
    Math.max(0, ...rows.map((row) => row.cells[index].count)),
  );
  const layout = {
    gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
  };
  return (
    <div className="mt-4">
      <div className="sticky top-(--chart-top) z-10 grid items-end gap-x-4 border-b border-edge bg-surface py-3 md:grid-cols-[26%_1fr]">
        <span className="hidden pb-1 text-xs font-medium text-ink-muted md:block">
          {heading}
        </span>
        <div className="grid gap-2 sm:gap-5" style={layout}>
          {columns.map((column) => (
            <div
              key={column.key}
              className="min-w-0 px-1 [overflow-wrap:anywhere]"
            >
              <div className="flex items-start gap-1 text-[0.8125rem] font-semibold leading-snug sm:gap-2 sm:text-lg">
                {column.color && (
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: barColor(column.color) }}
                  />
                )}
                {column.label}
              </div>
              <div className="mt-1 text-xs text-ink-muted tabular-nums">
                n = {integer.format(column.sample)}
                {column.sample < 10 && ` · ${small}`}
              </div>
            </div>
          ))}
        </div>
      </div>
      <ul className="divide-y divide-edge border-b border-edge">
        {rows.map((row) => (
          <li
            key={row.key}
            className="grid items-center gap-x-4 pt-3 pb-1 md:grid-cols-[26%_1fr] md:py-1"
          >
            <div className="flex items-start gap-2 text-sm font-medium leading-snug">
              {row.color && (
                <span
                  aria-hidden="true"
                  className="mt-1 size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: barColor(row.color) }}
                />
              )}
              {row.label}
            </div>
            <div className="grid gap-2 sm:gap-5" style={layout}>
              {row.cells.map(({ count, description, selected, open }, i) => {
                const column = columns[i];
                const share = count / column.sample;
                const color =
                  column.color ?? row.color ?? "var(--kio-color-brand)";
                const highest =
                  count > 0 && count === peak[i] && column.sample >= 10;
                return (
                  <button
                    key={column.key}
                    type="button"
                    aria-label={description}
                    aria-pressed={selected}
                    aria-controls="matching-posts"
                    disabled={!count}
                    onClick={(event) => open(event.currentTarget)}
                    className="group min-w-0 scroll-mt-[calc(var(--chart-top)+9rem)] rounded-lg px-1 py-2 text-start tabular-nums enabled:cursor-pointer enabled:hover:bg-surface-muted disabled:text-ink-muted aria-pressed:ring-2 aria-pressed:ring-brand sm:px-2"
                    style={
                      highest
                        ? {
                            backgroundColor: `color-mix(in srgb, ${color} 11%, transparent)`,
                          }
                        : undefined
                    }
                  >
                    <span className="flex flex-col items-start justify-between gap-x-1 sm:flex-row sm:items-baseline">
                      <span
                        className={
                          highest
                            ? "text-base font-bold leading-6 sm:text-xl sm:leading-7"
                            : "text-base font-medium leading-6 sm:leading-7"
                        }
                      >
                        {percentage.format(share)}
                      </span>
                      <span className="whitespace-nowrap text-[0.6875rem] text-ink-muted sm:text-xs">
                        {integer.format(count)} /{" "}
                        {integer.format(column.sample)}
                      </span>
                    </span>
                    <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-surface-muted ring-1 ring-inset ring-edge/40 sm:h-2.5">
                      <span
                        className="block h-full rounded-full group-hover:brightness-110"
                        style={{
                          width: `${(share / scale) * 100}%`,
                          backgroundColor: barColor(color),
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
      {footer}
    </div>
  );
}
