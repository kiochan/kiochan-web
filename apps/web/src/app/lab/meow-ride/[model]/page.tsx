import { notFound } from "next/navigation";
import { LabBreadcrumbs } from "@/components/lab-navigation";
import { Localized } from "@/components/language-provider";
import { StructuredData } from "@/components/structured-data";
import { MaterialIcon } from "@/components/ui/material-icon";
import { meowRide, meowRidePath, publicSections } from "@/content/site";
import { pageMetadata, pageNode, publicUrl } from "@/lib/seo";
import { RideComparison } from "../comparison";
import {
  MeowRideAnnouncement,
  MeowRideBack,
  MeowRideEffort,
  MeowRideModelSwitch,
  MeowRideTier,
} from "../gallery";
import { MeowRideOriginalPrompt } from "../original-prompt";
import MeowRideRuntime from "../runtime";

type Props = { params: Promise<{ model: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return meowRide.models.map(({ slug }) => ({ model: slug }));
}

async function getModel(params: Props["params"]) {
  const { model } = await params;
  const entry = meowRide.models.find(({ slug }) => slug === model);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const model = await getModel(params);
  return pageMetadata({
    path: meowRidePath(model.slug),
    title: `Meow Ride · ${model.name}`,
    description: model.description,
    image: {
      url: `/social/meow-ride-${model.legacySlug}.jpg`,
      width: 1200,
      height: 630,
      alt: model.imageAlt,
    },
  });
}

export default async function ModelPage({ params }: Props) {
  const model = await getModel(params);
  const sourceUrl = `/${model.asset}.html`;
  const downloadUrl =
    "sourceArchive" in model ? `/${model.sourceArchive}` : sourceUrl;
  return (
    <article>
      <StructuredData
        nodes={[
          {
            ...pageNode({
              name: model.name,
              path: meowRidePath(model.slug),
              description: model.description,
            }),
            image: publicUrl(`/social/meow-ride-${model.legacySlug}.jpg`),
            isPartOf: { "@id": publicUrl(`${meowRide.path}#software`) },
          },
        ]}
      />
      <header className="lab-intro">
        <LabBreadcrumbs
          parents={[
            publicSections.lab,
            { name: "Meow Ride", path: meowRide.path },
          ]}
          current={{ name: model.name, path: meowRidePath(model.slug) }}
          hideCurrent
          compact
        />
        <div className="relative mb-3 flex items-center justify-between gap-2 sm:mb-4">
          <h1 className="min-w-0 text-lg leading-tight font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-2xl lg:text-[1.75rem]">
            {model.name}
          </h1>
          <MeowRideModelSwitch slug={model.slug} sourceUrl={sourceUrl} />
        </div>
      </header>
      <MeowRideRuntime
        asset={model.asset}
        title={`Meow Ride by ${model.name}`}
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 border-b border-edge pb-3">
        <MeowRideBack slug={model.slug} />
        <a
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-brand text-link"
          href={downloadUrl}
          download
        >
          <MaterialIcon name="download" className="size-4" />
          <Localized text="Download the SVG and JavaScript source" />
        </a>
      </div>
      <RideComparison slug={model.slug} />
      <div className="mt-6 grid items-start gap-6 border-t border-edge pt-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <span className="font-semibold">{model.provider}</span>
          <MeowRideTier tier={model.tier} />
          <MeowRideEffort effort={model.effort} />
          <MeowRideAnnouncement announcement={model.announcement} />
        </div>
        <MeowRideOriginalPrompt />
      </div>
    </article>
  );
}
