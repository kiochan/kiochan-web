import { BreakoutPreview } from "@kiochan/lab-breakout/preview";
import { CubismPreview } from "@kiochan/lab-cubism/preview";
import { ImagePalettePreview } from "@kiochan/lab-image-palette/preview";
import { LatticePreview } from "@kiochan/lab-lattice/preview";
import { LiquidPreview } from "@kiochan/lab-liquid/preview";
import { MeowRidePreview } from "@kiochan/lab-meow-ride/preview";
import { PhotoMosaicPreview } from "@kiochan/lab-photo-mosaic/preview";
import { PhotoWaterfallPreview } from "@kiochan/lab-photo-waterfall/preview";
import { SnakePreview } from "@kiochan/lab-snake/preview";
import { TextureArrayPreview } from "@kiochan/lab-texture-array/preview";
import { LabCard } from "@/components/lab-card";
import { LabFilters } from "@/components/lab-filters";
import { Localized } from "@/components/language-provider";
import { experiments } from "@/content/lab";
import { publicSections } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(publicSections.lab);
const previews = {
  "meow-ride": MeowRidePreview,
  "image-palette": ImagePalettePreview,
  "photo-mosaic": PhotoMosaicPreview,
  "photo-waterfall": PhotoWaterfallPreview,
  "texture-array": TextureArrayPreview,
  liquid: LiquidPreview,
  lattice: LatticePreview,
  cubism: CubismPreview,
  breakout: BreakoutPreview,
  snake: SnakePreview,
};

const renderPreviewLabel = (label: string) => <Localized text={label} />;

export default function LabPage() {
  return (
    <section className="py-2">
      <p className="eyebrow">
        <Localized text="The lab" />
      </p>
      <h1 className="mt-5 text-5xl font-medium tracking-tight sm:text-6xl">
        <Localized text="Small ideas. Open tabs" />
        <span className="text-brand">.</span>
      </h1>
      <p className="mt-6 max-w-xl leading-8 text-ink-muted">
        <Localized text="A home for the useful, the curious, and the just-for-fun. These are little projects to open and play with, all in one place." />{" "}
      </p>
      <LabFilters
        entries={experiments.map((experiment) => {
          const Preview = previews[experiment.slug];
          return {
            slug: experiment.slug,
            tags: [experiment.category, ...experiment.tags],
            card: (
              <LabCard experiment={experiment}>
                <Preview renderLabel={renderPreviewLabel} />
              </LabCard>
            ),
          };
        })}
      />
      <p className="mt-10 text-sm text-ink-muted">
        <Localized text="An evolving collection. More experiments will find their way here." />{" "}
      </p>
    </section>
  );
}
