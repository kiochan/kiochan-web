import { type cosplayPractices, practiceSources } from "@/content/site";
import capturedPosts from "@/content/tokyo-cosplay-sources.json";

const captures = new Map(capturedPosts.map((post) => [post.id, post]));
export function PracticeEntries({
  items,
  t,
  heading: Heading,
}: {
  items: readonly (typeof cosplayPractices)[number]["items"][number][];
  t: (source: string) => string;
  heading: "h3" | "h4";
}) {
  return (
    <div className="mt-4 divide-y divide-edge border-y border-edge">
      {items.map((item) => (
        <section
          key={item.title}
          className="grid items-start gap-3 py-6 md:grid-cols-[1fr_2fr] md:gap-8"
        >
          <div>
            <p className="text-sm font-medium text-brand">{t(item.scope)}</p>
            <Heading className="mt-1 text-xl font-medium tracking-tight">
              {t(item.title)}
            </Heading>
          </div>
          <div className="min-w-0">
            <p className="leading-relaxed">{t(item.text)}</p>
            {item.sources.length > 0 && (
              <ul className="mt-3 space-y-1 text-sm text-brand">
                {item.sources.map((key) => (
                  <li key={key}>
                    <a className="text-link" href={practiceSources[key].href}>
                      {t(practiceSources[key].label)}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {item.posts.length > 0 && (
              <details className="mt-4 rounded-xl bg-surface-muted px-4 py-3 text-sm">
                <summary className="cursor-pointer font-medium text-brand">
                  {t("Read the captured posts")} · {item.posts.length}
                </summary>
                <ul className="mt-3 divide-y divide-edge">
                  {item.posts.map(({ id, label }) => {
                    const post = captures.get(id);
                    if (!post?.text)
                      throw new Error(`Missing archived post ${id}`);
                    return (
                      <li key={id} className="py-3 first:pt-0 last:pb-0">
                        <p className="text-ink-muted">{t(label)}</p>
                        <blockquote
                          translate="no"
                          lang={post.language}
                          dir="auto"
                          className="my-2 whitespace-pre-wrap leading-relaxed [overflow-wrap:anywhere]"
                        >
                          {post.text}
                        </blockquote>
                        <a
                          className="text-brand text-link"
                          href={`https://x.com/i/status/${id}`}
                        >
                          {t("View on X")} · {post.date}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </details>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
