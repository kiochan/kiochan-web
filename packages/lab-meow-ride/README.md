## Meow Ride

Compare SVG bicycle scenes made from the same prompt at `/lab/meow-ride`. The gallery links to each model and identifies its provider. The gallery and all model pages use the **Switch experiment** menu beside the breadcrumbs at every screen size. Both show the canonical English prompt and, in Chinese, Japanese and German, a labeled translation below it.

Choose **Compare features** (`?view=table`) to see each ride’s distinctive interaction, pause control, speed settings, sounds, scene themes and SVG export. Column totals count the filtered rides. On narrow screens, scroll horizontally to see every column. The model names stay visible.

Open `/lab/meow-ride/<model>` to view one demo. Above the demo, use **Switch model** to choose a model directly or step through the comparison with the previous and next links. Below it, choose a second ride in **Compare with**. The address records the choice in `?compare=<model>`. You can also open the demo in a new tab, download the source, or return to the filtered comparison.

The model-generated animations live in `apps/web/public` as standalone HTML, inline SVG and JavaScript. Recovered editions live in `apps/web/public/meow-ride-originals`, with any required SVG sibling next to the demo. Demo text is available in English. Preserve the generated artwork, animation and interaction logic. Biome ignores these files, and Git preserves their line endings. The website maintains model descriptions, attribution and asset names in `apps/web/src/content/site.ts`. This package embeds a single animation as a sandboxed frame and exports the Lab card preview independently. Leaving a detail page removes its frame and releases playback resources.

The `controls` record in each model entry drives both filtering and comparison. Use a boolean for pause and a short description or `null` for each other control. Count audible sound and in-demo artwork export only. Describe visual effects and unusual controls in `highlights`. Check the actual demo behavior and update the translations when editing an entry.

To verify, combine provider and interaction filters, switch between the gallery and table, open a model, and return to the same selection. Confirm the counts and selected row. Change the comparison partner and reload the page to verify the pair. Test the model picker and step from the last model to the first and back. Check the experiment menu on narrow and wide screens. Confirm that the standalone demo opens in a new tab, that its controls match the comparison, and that the source download matches the embedded animation.
