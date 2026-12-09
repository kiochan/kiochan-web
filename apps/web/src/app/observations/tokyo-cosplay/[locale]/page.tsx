import { notFound } from "next/navigation";
import { reportLocales } from "@/lib/report-locale";
import { ReportArticle, reportMetadata } from "../report-article";

const translatedLocales = reportLocales.filter((locale) => locale !== "en");
type Props = { params: Promise<{ locale: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return translatedLocales.map((locale) => ({ locale }));
}
async function edition(props: Props) {
  const { locale } = await props.params;
  return translatedLocales.find((item) => item === locale) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return reportMetadata(await edition(props));
}
export default async function ReportPage(props: Props) {
  return <ReportArticle locale={await edition(props)} />;
}
