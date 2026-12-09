import { ReportArticle, reportMetadata } from "./report-article";

export const metadata = reportMetadata("en");
export default function TokyoCosplayPage() {
  return <ReportArticle locale="en" />;
}
