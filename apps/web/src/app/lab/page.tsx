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
import { SectionIntro } from "@/components/section-intro";
import { StructuredData } from "@/components/structured-data";
import { experiments } from "@/content/lab";
import { publicSections } from "@/content/site";
import { collectionNode, labPath, pageMetadata } from "@/lib/seo";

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
    <section className="pb-2">
      <StructuredData
        nodes={[
          collectionNode(
            publicSections.lab,
            experiments.map(({ name, slug }) => ({
              name,
              path: labPath(slug),
            })),
          ),
        ]}
      />
      <SectionIntro
        section="lab"
        title={
          <>
            <Localized text="Small ideas. Open tabs" />
            <span className="text-brand">.</span>
          </>
        }
      >
        <p className="page-summary">
          <Localized text="A home for the useful, the curious, and the just-for-fun. These are little projects to open and play with, all in one place." />{" "}
        </p>
      </SectionIntro>
      <LabFilters
        entries={experiments.map((experiment) => {
          const Preview = previews[experiment.slug];
          return {
            slug: experiment.slug,
            category: experiment.category,
            tags: [...experiment.tags],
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
