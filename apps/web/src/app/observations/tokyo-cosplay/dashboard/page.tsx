import { StructuredData } from "@/components/structured-data";
import { cosplayObservation } from "@/content/site";
import { reportLocales } from "@/lib/report-locale";
import { pageMetadata, pageNode } from "@/lib/seo";
import { DiscussionDashboard } from "./discussion-dashboard";
import { discussionChartData, discussionDays } from "./discussion-data";

const dashboard = cosplayObservation.dashboard;

export const metadata = pageMetadata(dashboard);

export default function TokyoCosplayDashboardPage() {
  return (
    <>
      <StructuredData
        nodes={[pageNode({ ...dashboard, inLanguage: reportLocales })]}
      />
      <DiscussionDashboard
        data={discussionChartData()}
        days={discussionDays()}
      />
    </>
  );
}
