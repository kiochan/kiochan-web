import { Suspense } from "react";
import { LabProject } from "@/components/lab-project";
import { meowRide, meowRideModelsByAnnouncement } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { MeowRideCards, MeowRideFilters } from "./gallery";
import { MeowRideOriginalPrompt } from "./original-prompt";

export const metadata = pageMetadata({
  path: meowRide.path,
  title: meowRide.title,
  description: meowRide.description,
  image: {
    url: "/social/meow-ride-gallery.jpg",
    width: 1200,
    height: 630,
    alt: "A collage of illustrated catgirl cyclists from the Meow Ride comparison",
  },
});

export default function Page() {
  return (
    <LabProject slug="meow-ride">
      <MeowRideOriginalPrompt />
      <Suspense
        fallback={<MeowRideCards models={meowRideModelsByAnnouncement} />}
      >
        <MeowRideFilters />
      </Suspense>
    </LabProject>
  );
}
