import { MassieRepliesArticle } from "./article";
import { massieMetadata } from "./edition";

export const metadata = massieMetadata("article", "en");

export default function MassieRepliesPage() {
  return <MassieRepliesArticle locale="en" />;
}
