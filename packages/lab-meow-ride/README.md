## Meow Ride

Compare SVG bicycle scenes made from the same prompt at `/lab/meow-ride`. The comparison names each model and authoring tool. The detail pages provide a large embedded demo, a link to open the original page in a new tab, the original prompt, a source download and a link back to the filtered comparison.

The original animations live in `apps/web/public` as standalone HTML, inline SVG and JavaScript. Recovered editions live in `apps/web/public/meow-ride-originals`, with any required SVG sibling next to the original page. The website maintains model descriptions, attribution and asset names in `apps/web/src/content/site.ts`. Keep the original animation files byte for byte. Biome ignores them, and Git preserves their original line endings. Make changes to the comparison or embedding in the wrapper. This package embeds a single animation as a sandboxed frame and exports the Lab card preview independently. Leaving a detail page removes its frame and releases playback resources.

To verify, combine provider and interaction filters, open a model, and return to the same selection. Check that the stand-alone demo opens in a new tab. Confirm the controls each model lists and verify that the source download matches the embedded animation.
