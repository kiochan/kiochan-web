import { StructuredData } from "@/components/structured-data";
import { publicSections, cosplayObservation as study } from "@/content/site";
import { breadcrumb, pageMetadata, publicUrl } from "@/lib/seo";
import { PostArchive } from "./post-archive";

export const metadata = pageMetadata(study.data);
export default function DataPage() {
  return (
    <>
      <StructuredData
        nodes={[
          {
            "@type": "CollectionPage",
            name: study.data.name,
            url: publicUrl(study.data.path),
            description: study.data.description,
            inLanguage: ["en", "zh", "ja", "de", "ko"],
          },
          breadcrumb(publicSections.observations, study, study.data),
        ]}
      />
      <PostArchive />
    </>
  );
}
