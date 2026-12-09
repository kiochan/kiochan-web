import { wordingCopy as copy } from "@/content/site";
import type { AuditLabels } from "@/content/tokyo-cosplay-audit";
import reviews from "@/content/tokyo-cosplay-audit.json";

const groups = Object.entries(copy.evidence)
  .map(([key, label]) => ({
    key,
    label,
    posts: reviews.filter((r) => r.evidence === key).map((r) => r.id),
  }))
  .filter((group) => group.posts.length > 0);
export const checks = groups;
export function WordingChecks({
  active,
  select,
  localize: t,
  controls,
}: {
  active?: string;
  select: (key: string, trigger: HTMLButtonElement) => void;
  localize: (labels: AuditLabels) => string;
  controls: string;
}) {
  return (
    <section className="my-6 rounded-2xl border border-edge bg-surface p-4 sm:p-6">
      <h2 className="text-xl font-medium">{t(copy.verification)}</h2>
      <p className="mt-1 max-w-4xl text-sm leading-relaxed text-ink-muted">
        {t(copy.note)}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {groups.map(({ key, label, posts }) => (
          <button
            type="button"
            className="cursor-pointer rounded-xl border border-edge px-3 py-3 text-start hover:border-brand aria-pressed:border-brand aria-pressed:bg-surface-muted"
            key={key}
            aria-controls={controls}
            aria-pressed={key === active}
            onClick={(e) => select(key, e.currentTarget)}
          >
            <span className="block text-2xl font-semibold tabular-nums">
              {posts.length}
            </span>
            <span className="text-sm">{t(label)}</span>
            <span
              aria-hidden="true"
              className="mt-3 block h-1.5 overflow-hidden rounded-full bg-surface-muted"
            >
              <span
                className="block h-full min-w-px rounded-full"
                style={{
                  width: `${(posts.length / reviews.length) * 100}%`,
                  backgroundColor: `var(--kio-${({ x: "tone-warmth", matched: "tone-factual", mirror: "tone-sarcasm", nonverbal: "tone-unclear", unavailable: "tone-concern" } as Record<string, string>)[key]})`,
                }}
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
