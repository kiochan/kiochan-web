import { StructuredData } from "@/components/structured-data";
import { cosplayObservation as study } from "@/content/site";
import { reportLocales } from "@/lib/report-locale";
import { pageMetadata, pageNode } from "@/lib/seo";
import { PostArchive } from "./post-archive";

export const metadata = pageMetadata(study.data);
export default function DataPage() {
  return (
    <>
      <StructuredData
        nodes={[
          pageNode(
            { ...study.data, inLanguage: reportLocales },
            "CollectionPage",
          ),
        ]}
      />
      <PostArchive />
    </>
  );
}
