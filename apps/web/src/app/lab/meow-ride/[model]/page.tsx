import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Localized } from "@/components/language-provider";
import { ArrowIcon } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import { meowRide, meowRidePath, publicSections } from "@/content/site";
import { breadcrumb, pageMetadata } from "@/lib/seo";
import {
  MeowRideAnnouncement,
  MeowRideBack,
  MeowRideBackLink,
  MeowRideEffort,
  MeowRideModelPicker,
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
          breadcrumb(
            publicSections.lab,
            { name: "Meow Ride", path: meowRide.path },
            { name: model.name, path: meowRidePath(model.slug) },
          ),
        ]}
      />
      <Suspense fallback={<MeowRideBackLink slug={model.slug} />}>
        <MeowRideBack slug={model.slug} />
      </Suspense>
      <header className="my-6 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow">{model.provider}</p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight">
            {model.name}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <MeowRideTier tier={model.tier} />
            <MeowRideEffort effort={model.effort} />
          </div>
          <MeowRideAnnouncement announcement={model.announcement} />
          <MeowRideOriginalPrompt />
          <p className="mt-3 max-w-3xl text-ink-muted">
            <Localized text={model.highlights} />
          </p>
        </div>
        <div className="ml-auto flex max-w-full flex-wrap items-end justify-end gap-3">
          <Button asChild size="lg" variant="outline">
            <a href={sourceUrl} target="_blank" rel="noopener">
              <Localized text="Open demo in a new tab" />
              <ArrowIcon diagonal />
            </a>
          </Button>
          <Suspense fallback={<MeowRideModelPicker model={model} />}>
            <MeowRideModelSwitch model={model} />
          </Suspense>
        </div>
      </header>
      <MeowRideRuntime
        asset={model.asset}
        title={`Meow Ride by ${model.name}`}
      />
      <p className="mt-4">
        <a className="text-sm text-brand text-link" href={downloadUrl} download>
          <Localized text="Download the SVG and JavaScript source" />
        </a>
      </p>
    </article>
  );
}
