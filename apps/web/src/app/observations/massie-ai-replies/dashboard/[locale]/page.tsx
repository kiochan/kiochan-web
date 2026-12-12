import {
  getMassieLocale,
  type MassieEditionProps,
  massieMetadata,
  translatedMassieLocales,
} from "../../edition";
import { MassieDashboard } from "../dashboard";

export const dynamicParams = false;
export function generateStaticParams() {
  return translatedMassieLocales.map((locale) => ({ locale }));
}
export async function generateMetadata(props: MassieEditionProps) {
  return massieMetadata("dashboard", await getMassieLocale(props));
}
export default async function MassieChartsEdition(props: MassieEditionProps) {
  return <MassieDashboard locale={await getMassieLocale(props)} />;
}
