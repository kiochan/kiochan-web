import { MassieRepliesArticle } from "../article";
import {
  getMassieLocale,
  type MassieEditionProps,
  massieMetadata,
  translatedMassieLocales,
} from "../edition";

export const dynamicParams = false;
export function generateStaticParams() {
  return translatedMassieLocales.map((locale) => ({ locale }));
}
export async function generateMetadata(props: MassieEditionProps) {
  return massieMetadata("article", await getMassieLocale(props));
}
export default async function MassieArticleEdition(props: MassieEditionProps) {
  return <MassieRepliesArticle locale={await getMassieLocale(props)} />;
}
