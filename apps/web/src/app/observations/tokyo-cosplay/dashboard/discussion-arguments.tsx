import {
  argumentCopy,
  argumentGroups,
} from "@/content/tokyo-cosplay-arguments";
import {
  auditTargets,
  type AuditLabels as Labels,
} from "@/content/tokyo-cosplay-audit";
import review from "@/content/tokyo-cosplay-audit.json";

export type Evidence = {
  label: Labels;
  posts: readonly string[];
  target?: Labels;
  context?: Labels;
};

type Props = {
  localize: (labels: Labels) => string;
  integer: Intl.NumberFormat;
  active: Evidence | null;
  open: (evidence: Evidence, trigger: HTMLButtonElement) => void;
};

const button =
  "cursor-pointer rounded-md hover:bg-surface-muted aria-pressed:bg-surface-muted aria-pressed:ring-1 aria-pressed:ring-brand";

const hostilityTargets = Object.entries(auditTargets)
  .filter(([key]) => key !== "u")
  .map(([key, label]) => ({
    label,
    posts: review
      .filter((post) => post.targets.some((target) => target === key))
      .map(({ id }) => id),
  }));

const claims = argumentGroups.flatMap<Evidence>(({ findings }) => [
  ...findings,
]);

export function PostArgumentLabels({
  id,
  localize,
}: {
  id: string;
  localize: Props["localize"];
}) {
  const postClaims = claims.filter(({ posts }) => posts.includes(id));
  return (
    <>
      {postClaims.map(({ label }) => (
        <p key={label[0]} className="mt-1 text-xs text-ink-muted">
          {localize(argumentCopy.claim)} · {localize(label)}
        </p>
      ))}
    </>
  );
}

export function DiscussionArguments({
  localize,
  integer,
  active,
  open,
}: Props) {
  return (
    <section
      className="mt-8 rounded-2xl border border-edge bg-surface p-4 sm:p-7"
      aria-labelledby="discussion-arguments"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="discussion-arguments"
          className="scroll-mt-[calc(var(--chart-top)+2rem)] text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {localize(argumentCopy.title)}
        </h2>
        <a href="#reaction-comparison" className="text-sm text-brand text-link">
          {localize(argumentCopy.overview)}
        </a>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        {localize(argumentCopy.intro)}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
        {localize(argumentCopy.scope)}
      </p>
      <div className="mt-5 grid gap-3 lg:grid-cols-3">
        {argumentGroups.map((group) => (
          <div
            key={group.title[0]}
            className="rounded-xl border border-edge p-3 sm:p-4"
          >
            <h3 className="font-semibold text-brand">
              {localize(group.title)}
            </h3>
            {"note" in group && (
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {localize(group.note)}
              </p>
            )}
            <ul className="mt-2 divide-y divide-edge">
              {group.findings.map(({ label, posts }: Evidence) => (
                <li key={label[0]} className="py-2">
                  <button
                    type="button"
                    className={`flex w-full items-center justify-between gap-2 px-2 py-1.5 text-left text-sm ${button}`}
                    aria-controls="matching-posts"
                    aria-pressed={active?.label === label && !active.target}
                    onClick={(event) =>
                      open({ label, posts }, event.currentTarget)
                    }
                  >
                    {localize(label)}
                    <span className="shrink-0 rounded-md bg-surface-muted px-2 py-1 font-semibold text-brand tabular-nums">
                      {integer.format(posts.length)}
                      <span className="sr-only">
                        {" "}
                        {localize(argumentCopy.posts)}
                      </span>
                    </span>
                  </button>
                  {hostilityTargets.map(({ label: target, posts: targets }) => {
                    const matching = posts.filter((post) =>
                      targets.includes(post),
                    );
                    if (!matching.length) return null;
                    return (
                      <button
                        key={target[0]}
                        type="button"
                        className={`mt-1 block w-full border-l-2 px-2 py-1 text-left text-xs leading-relaxed text-ink-muted ${button}`}
                        style={{ borderLeftColor: "var(--kio-tone-hostility)" }}
                        aria-controls="matching-posts"
                        aria-pressed={
                          active?.label === label && active.target === target
                        }
                        onClick={(event) =>
                          open(
                            { label, target, posts: matching },
                            event.currentTarget,
                          )
                        }
                      >
                        {localize(argumentCopy.hostileTarget)} ·{" "}
                        {localize(target)} · {integer.format(matching.length)}
                      </button>
                    );
                  })}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
