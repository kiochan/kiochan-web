import Link from "next/link";
import { PageBreadcrumbs } from "@/components/page-breadcrumbs";
import { StructuredData } from "@/components/structured-data";
import { fillMessage } from "@/content/massie-ai-message-types";
import { massieMessages } from "@/content/massie-ai-messages";
import captures from "@/content/massie-ai-replies.json";
import { publicSections, massieObservation as study } from "@/content/site";
import { internationalLocales, massiePath } from "@/lib/massie-locale";
import type { ReportLocale } from "@/lib/report-locale";
import { articleNodes } from "@/lib/seo";
import { StudyLinks } from "../study-links";
import { massieViews } from "./edition";
import {
  hasUsableText,
  type ReplyRecord,
  replyDay,
  replyUrl,
} from "./reply-data";
import { StudyArt } from "./study-art";

const replies = captures as ReplyRecord[];
const available = replies.filter(hasUsableText);
const byId = new Map(replies.map((reply) => [reply.id, reply]));
const sortedDates = [
  ...new Set(replies.map((reply) => replyDay(reply.date))),
].sort();
const firstTwoDays = replies.filter((reply) =>
  sortedDates.slice(0, 2).includes(replyDay(reply.date)),
);
const mixed = available.filter((reply) => reply.stance === "mixed");
const mixedOnAccountability = mixed.filter((reply) =>
  reply.topics.includes("accountability"),
);
const start = sortedDates[0];
const end = sortedDates.at(-1) ?? start;

export function MassieRepliesArticle({ locale }: { locale: ReportLocale }) {
  const copy = massieMessages[locale];
  const { ui } = copy;
  const formatLocale = internationalLocales[locale];
  const calendarDate = new Intl.DateTimeFormat(formatLocale, {
    dateStyle: "long",
    timeZone: "UTC",
  });
  const number = new Intl.NumberFormat(formatLocale);
  const path = massiePath("article", locale);
  const dashboard = massiePath("dashboard", locale);
  return (
    <div className="site-container page-space" lang={locale}>
      <StructuredData
        nodes={articleNodes({
          name: copy.name,
          description: copy.description,
          locale,
          pathFor: (code) => massiePath("article", code),
        })}
      />
      <PageBreadcrumbs
        className="mb-1 sm:mb-1"
        parents={[publicSections.observations]}
        current={{ path, name: copy.name }}
      />
      <StudyLinks current={path} {...massieViews(locale)} />
      <article>
        <header className="grid items-center gap-6 border-b border-edge pb-8 min-[54rem]:grid-cols-[1.65fr_1fr] lg:gap-10">
          <div>
            <h1 className="page-title">{copy.name}</h1>
            <p className="mt-5 max-w-3xl text-base leading-[1.9] text-ink-muted lg:text-lg">
              {copy.lead}
            </p>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-sm font-medium text-brand">
              <a href={study.source}>{copy.sourceLabel}</a>
              <a href="#method">{ui.methodTitle}</a>
            </div>
          </div>
          <div className="hidden min-[54rem]:block">
            <StudyArt />
          </div>
        </header>

        <div className="grid gap-8 pt-8 min-[54rem]:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
          <aside
            id="explore"
            aria-labelledby="sample-title"
            className="surface-panel self-start p-5 min-[54rem]:sticky min-[54rem]:top-[calc(var(--site-header-height)+1.5rem)] min-[54rem]:order-2 lg:p-6"
          >
            <h2 id="sample-title" className="font-semibold">
              {ui.sample}
            </h2>
            <dl className="mt-4 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-sm text-ink-muted">{ui.unique}</dt>
                <dd className="text-xl font-semibold tabular-nums">
                  {number.format(replies.length)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-sm text-ink-muted">{ui.available}</dt>
                <dd className="text-xl font-semibold tabular-nums">
                  {number.format(available.length)}
                </dd>
              </div>
              <div className="border-t border-edge pt-3">
                <dt className="text-sm text-ink-muted">{ui.dateRange}</dt>
                <dd className="mt-1 text-sm">
                  <time dateTime={start}>
                    {calendarDate.format(new Date(start))}
                  </time>
                  {" – "}
                  <time dateTime={end}>
                    {calendarDate.format(new Date(end))}
                  </time>
                </dd>
              </div>
            </dl>
            <Link
              id="massie-results"
              href={`${dashboard}#massie-results`}
              className="mt-5 inline-block text-sm font-semibold text-brand text-link"
            >
              {ui.browse}
            </Link>
          </aside>

          <div className="min-w-0 max-w-3xl space-y-9 min-[54rem]:order-1">
            <p className="border-s-2 border-brand ps-5 text-lg font-medium leading-relaxed">
              {fillMessage(copy.findings, {
                mixed: number.format(mixed.length),
                accountability: number.format(mixedOnAccountability.length),
              })}
            </p>
            {study.overview.map(({ topic, links }) => {
              const { title, paragraphs, sourceLabels } = copy.overview[topic];
              return (
                <section key={topic} aria-labelledby={`argument-${topic}`}>
                  <h2
                    id={`argument-${topic}`}
                    className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl"
                  >
                    {title}
                  </h2>
                  <div className="mt-4 space-y-4 leading-relaxed">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {links.map(({ id }, index) => {
                      const reply = byId.get(id);
                      return reply ? (
                        <li key={id}>
                          <a href={replyUrl(reply)}>{sourceLabels[index]}</a>
                        </li>
                      ) : null;
                    })}
                  </ul>
                  <Link
                    href={`${dashboard}?topic=${topic}#arguments`}
                    aria-label={`${ui.viewRelated} · ${copy.filters.topic.labels[topic]}`}
                    className="mt-4 inline-block text-sm font-semibold"
                  >
                    {ui.viewRelated}
                  </Link>
                </section>
              );
            })}
            <section
              id="method"
              aria-labelledby="method-title"
              className="border-t border-edge pt-7"
            >
              <h2
                id="method-title"
                className="font-serif text-3xl tracking-tight"
              >
                {ui.methodTitle}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-muted">
                <p>{copy.method}</p>
                <p>
                  {fillMessage(copy.coverage, {
                    early: number.format(firstTwoDays.length),
                    total: number.format(replies.length),
                  })}
                </p>
                <p>
                  {fillMessage(copy.missing, {
                    partial: number.format(
                      available.filter(({ status }) => status === "partial")
                        .length,
                    ),
                    missing: number.format(replies.length - available.length),
                  })}{" "}
                  {copy.excerptNote}
                </p>
              </div>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
