import type { cosplayDashboardCopy } from "@/content/site";
import type { Subject } from "@/content/tokyo-cosplay-positions";
import type { SourcePost } from "../source-post";

export type Dimension = keyof typeof cosplayDashboardCopy.dimensions;
export const metrics = ["stance", "tone", "language"] as const;
export type Metric = (typeof metrics)[number];
export type ChartRow = Pick<SourcePost, Exclude<Dimension, "topic">> & {
  topic: readonly string[];
};
export type Filters = {
  subject: Subject;
  languages: string[];
  topic: string;
  tone: string;
  stance: string;
};
export const emptyFilters: Filters = {
  subject: "wear",
  languages: [],
  topic: "",
  tone: "",
  stance: "",
};
export const isMetric = (key: Dimension): key is Metric =>
  metrics.some((metric) => metric === key);

export function inScope(
  post: ChartRow,
  filters: Filters,
  dimension: Dimension,
) {
  return (
    (!filters.languages.length || filters.languages.includes(post.language)) &&
    (!filters.topic || post.topic.includes(filters.topic)) &&
    (!filters.stance ||
      (filters.stance === "stated"
        ? post.stance !== "unrated"
        : post.stance === filters.stance)) &&
    (!filters.tone || String(post.tone) === filters.tone) &&
    (dimension !== "topic" || post.topic.length > 0)
  );
}

const likeBuckets = ["zero", "low", "middle", "high", "missing"];
export const sum = (counts: readonly number[]) =>
  counts.reduce((total, count) => total + count, 0);

export function histogram(
  rows: ChartRow[],
  dimension: Dimension,
  metric: Metric,
  categories: readonly string[],
  topic = "",
): Record<string, number[]> {
  const groups = new Map<string, number[]>();
  for (const post of rows) {
    const category = categories.indexOf(String(post[metric]));
    if (category < 0) throw new Error(`Invalid ${metric} category`);
    // A selected topic restricts the chart to that topic, even on multi-tagged posts.
    const values =
      dimension === "topic" && topic ? [topic] : [post[dimension]].flat();
    for (const group of values) {
      const key = String(group);
      const counts =
        groups.get(key) ?? Array<number>(categories.length).fill(0);
      counts[category]++;
      groups.set(key, counts);
    }
  }
  return Object.fromEntries(
    [...groups.entries()].sort(([a, first], [b, second]) => {
      if (dimension === "date" || dimension === "tone")
        return a.localeCompare(b);
      if (dimension === "likes")
        return likeBuckets.indexOf(a) - likeBuckets.indexOf(b);
      return sum(second) - sum(first) || a.localeCompare(b);
    }),
  );
}
