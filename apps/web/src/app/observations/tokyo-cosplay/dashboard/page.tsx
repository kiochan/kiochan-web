import { StructuredData } from "@/components/structured-data";
import { cosplayObservation, publicSections } from "@/content/site";
import { breadcrumb, pageMetadata, publicUrl } from "@/lib/seo";
import { DiscussionDashboard } from "./discussion-dashboard";
import { discussionChartData, discussionDays } from "./discussion-data";

const dashboard = cosplayObservation.dashboard;

export const metadata = pageMetadata(dashboard);

export default function TokyoCosplayDashboardPage() {
  return (
    <>
      <StructuredData
        nodes={[
          {
            "@type": "WebPage",
            name: dashboard.name,
            description: dashboard.description,
            url: publicUrl(dashboard.path),
            inLanguage: ["en", "zh", "ja", "de", "ko"],
          },
          breadcrumb(
            publicSections.observations,
            cosplayObservation,
            dashboard,
          ),
        ]}
      />
      <DiscussionDashboard
        data={discussionChartData()}
        days={discussionDays()}
      />
    </>
  );
}
