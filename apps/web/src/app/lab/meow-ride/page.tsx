import { Suspense } from "react";
import { LabProject } from "@/components/lab-project";
import { Localized } from "@/components/language-provider";
import { meowRide } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { MeowRideCards, MeowRideFilters } from "./gallery";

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
      <Suspense fallback={<MeowRideCards models={meowRide.models} />}>
        <MeowRideFilters />
      </Suspense>
      <figure className="mt-8 border-l-2 border-edge pl-4">
        <figcaption className="text-sm text-ink-muted">
          <Localized text="Original prompt" />
        </figcaption>
        <blockquote lang="en" className="mt-1 whitespace-pre-wrap leading-7">
          {meowRide.prompt}
        </blockquote>
      </figure>
    </LabProject>
  );
}
