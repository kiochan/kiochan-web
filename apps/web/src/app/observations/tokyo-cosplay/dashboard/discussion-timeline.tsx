import { discussionTimelineCopy as copy } from "@/content/site";
import { useStudyLanguage } from "../study-navigation";
import type { DiscussionDay } from "./discussion-data";

export function DiscussionTimeline({
  days,
  selected,
  open,
}: {
  days: DiscussionDay[];
  selected?: string;
  open: (date: string, trigger: HTMLButtonElement) => void;
}) {
  const { language, localize } = useStudyLanguage();
  const fullDate = new Intl.DateTimeFormat(language, {
    dateStyle: "long",
    timeZone: "UTC",
  });
  const shortDate = new Intl.DateTimeFormat(language, {
    day: "numeric",
    timeZone: "UTC",
  });
  const month = new Intl.DateTimeFormat(language, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const number = new Intl.NumberFormat(language);
  const max = Math.max(1, ...days.map((day) => day.archived));
  return (
    <section
      aria-labelledby="discussion-timeline"
      className="mt-6 rounded-2xl border border-edge bg-surface p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2
          id="discussion-timeline"
          className="text-xl font-semibold tracking-tight"
        >
          {localize(copy.title)}
        </h2>
        {days[0] && (
          <span className="text-sm font-medium text-ink-muted">
            {month.format(new Date(days[0].date))} · JST
          </span>
        )}
      </div>
      <p className="my-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
        {localize(copy.note)}
      </p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="size-3 rounded-sm border border-ink-muted bg-surface-muted"
          />
          {localize(copy.archived)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="size-3 rounded-sm bg-[var(--kio-tone-factual)]"
          />
          {localize(copy.readable)}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-0.5 sm:gap-2">
        {days.map(({ date, archived, readable }) => {
          const label =
            fullDate.format(new Date(date)) +
            " · " +
            localize(copy.coverage)
              .replace("{archived}", number.format(archived))
              .replace("{readable}", number.format(readable));
          return (
            <button
              key={date}
              type="button"
              aria-pressed={selected === date}
              aria-label={label}
              title={label}
              aria-controls="matching-posts"
              onClick={(event) => open(date, event.currentTarget)}
              className="group flex min-w-0 flex-col items-center rounded-md px-0.5 py-2 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-brand aria-pressed:bg-surface-muted"
            >
              <span
                className="flex h-24 w-full flex-col items-center justify-end border-b border-edge sm:h-32"
                aria-hidden="true"
              >
                <span
                  className="relative flex w-3/5 max-w-12 items-end overflow-hidden rounded-t-sm border border-ink-muted bg-surface-muted"
                  style={{ height: `${(100 * archived) / max}%` }}
                >
                  <span
                    className="block w-full bg-[var(--kio-tone-factual)]"
                    style={{ height: `${(100 * readable) / archived}%` }}
                  />
                </span>
              </span>
              <time
                dateTime={date}
                className="mt-1 text-sm font-semibold group-aria-pressed:underline"
              >
                {shortDate.format(new Date(date))}
              </time>
              <span className="mt-1 flex flex-wrap items-baseline justify-center gap-x-0.5 text-[0.65rem] tabular-nums text-ink-muted sm:gap-x-1 sm:text-xs">
                <span>{number.format(archived)}</span>
                <span aria-hidden="true">/</span>
                <strong className="text-ink">{number.format(readable)}</strong>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
