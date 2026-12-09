import "server-only";

import review from "@/content/tokyo-cosplay-audit.json";
import { type Reading, readingFor } from "@/content/tokyo-cosplay-positions";
import captures from "@/content/tokyo-cosplay-sources.json";
import type { ChartRow } from "./comparison-model";

export function discussionChartData(): (Omit<ChartRow, "stance"> & Reading)[] {
  const languages = new Map(review.map((post) => [post.id, post.language]));
  // Send only the fields needed to compare groups. Original texts load on demand.
  return captures
    .filter((post) => post.text.trim())
    .map(({ id, language, date, likes, postType, tone }) => ({
      language: languages.get(id) ?? language,
      date,
      likes,
      postType,
      ...readingFor(id),
      tone,
    }));
}
