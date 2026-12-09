## Meow Ride

Compare SVG bicycle scenes made from the same prompt at `/lab/meow-ride`. The comparison names each model and authoring tool. The gallery and detail pages always show the canonical English prompt. In Chinese, Japanese and German, they display a labeled translation below it. The detail pages provide a large embedded demo, a link to open it in a new tab, a source download and a link back to the filtered comparison.

The model-generated animations live in `apps/web/public` as standalone HTML, inline SVG and JavaScript. Recovered editions live in `apps/web/public/meow-ride-originals`, with any required SVG sibling next to the demo. Demo text is available in English. Preserve the generated artwork, animation and interaction logic. Biome ignores these files, and Git preserves their line endings. The website maintains model descriptions, attribution and asset names in `apps/web/src/content/site.ts`. This package embeds a single animation as a sandboxed frame and exports the Lab card preview independently. Leaving a detail page removes its frame and releases playback resources.

To verify, combine provider and interaction filters, open a model, and return to the same selection. Check that the stand-alone demo opens in a new tab. Confirm the controls each model lists and verify that the source download matches the embedded animation.
