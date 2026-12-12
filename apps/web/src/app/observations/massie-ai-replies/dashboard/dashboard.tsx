import { PageBreadcrumbs } from "@/components/page-breadcrumbs";
import { StructuredData } from "@/components/structured-data";
import { massieMessages } from "@/content/massie-ai-messages";
import captures from "@/content/massie-ai-replies.json";
import { publicSections } from "@/content/site";
import { internationalLocales, massiePath } from "@/lib/massie-locale";
import type { ReportLocale } from "@/lib/report-locale";
import { pageNode } from "@/lib/seo";
import { StudyLinks } from "../../study-links";
import { massieViews } from "../edition";
import { hasUsableText, type ReplyRecord } from "../reply-data";
import { ReplyExplorer } from "../reply-explorer";

export function MassieDashboard({ locale }: { locale: ReportLocale }) {
  const { dashboard, name, ui, filters, countNote, summaries } =
    massieMessages[locale];
  const path = massiePath("dashboard", locale);
  const article = massiePath("article", locale);
  const formatLocale = internationalLocales[locale];
  const number = new Intl.NumberFormat(formatLocale);
  const replies = (captures as ReplyRecord[]).map((reply) =>
    reply.status !== "unavailable" && summaries[reply.id]
      ? { ...reply, summary: summaries[reply.id] }
      : reply,
  );
  const readable = replies.filter(hasUsableText).length;
  return (
    <div className="site-container page-space" lang={locale}>
      <StructuredData
        nodes={[pageNode({ ...dashboard, path, inLanguage: locale })]}
      />
      <PageBreadcrumbs
        className="mb-1 sm:mb-1"
        parents={[publicSections.observations, { path: article, name }]}
        current={{ path, name: dashboard.name }}
      />
      <StudyLinks current={path} {...massieViews(locale)} />
      <header className="mb-4 grid items-center gap-4 min-[54rem]:grid-cols-[minmax(0,1.85fr)_minmax(19rem,1fr)] min-[54rem]:gap-5">
        <div className="min-w-0">
          <h1 className="detail-title">{ui.dashboardHeading}</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-ink-muted sm:text-[0.975rem] sm:leading-7">
            {dashboard.description}
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-3">
          {(
            [
              [ui.unique, replies.length],
              [ui.available, readable],
            ] as const
          ).map(([label, total]) => (
            <div
              key={label}
              className="flex min-w-0 flex-col-reverse gap-1 border-s-2 border-(--kio-chart-sea) ps-3 first:border-brand"
            >
              <dt className="text-xs leading-snug text-ink-muted sm:text-sm">
                {label}
              </dt>
              <dd className="text-3xl font-semibold leading-none tracking-tight tabular-nums sm:text-4xl">
                {number.format(total)}
              </dd>
            </div>
          ))}
        </dl>
      </header>
      <ReplyExplorer
        article={article}
        replies={replies}
        ui={ui}
        labels={filters}
        countNote={countNote}
        locale={formatLocale}
      />
    </div>
  );
}
