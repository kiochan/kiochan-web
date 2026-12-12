import type { massieObservation } from "./site.ts";

type Study = typeof massieObservation;
type Widen<T> = T extends string
  ? string
  : { readonly [K in keyof T]: Widen<T[K]> };

export type MassieFilters = Widen<Study["filters"]>;

export const englishMassieUi = {
  views: "Social observation views",
  methodTitle: "Sampling and coding",
  sample: "The reply sample",
  unique: "Unique replies",
  available: "With usable text",
  dateRange: "Reply dates · Berlin time",
  browse: "Browse the captured replies",
  viewRelated: "View related replies in the chart",
  dashboardHeading: "What did people argue?",
  byDate: "Replies by date",
  berlinTime: "Berlin time",
  noUsableText: "No usable text",
  dateCount: "{date} · {count}, {usable} with usable text",
  dateNote:
    "The bars count captured replies. Select a day to see its replies below.",
  byArgument: "How reactions varied by argument",
  argumentNote:
    "A reply may appear in several rows. Select a segment to see its replies.",
  compareBy: "Compare arguments by",
  stanceMetric: "Stance",
  toneMetric: "Tone",
  legend: "Chart color key",
  distributionCount: "{count} with usable text",
  oneReply: "{count} reply",
  manyReplies: "{count} replies",
  viewOne: "View {count} matching reply",
  viewMany: "View {count} matching replies",
  clear: "Clear filters",
  matching: "Matching replies",
  active: "Active filters",
  remove: "Remove filter: {label}",
  empty: "No replies match these filters.",
  showingOne: "Showing {count} reply. Times are shown in Berlin time.",
  showingMany:
    "Showing {visible} of {total} replies. Times are shown in Berlin time.",
  more: "Show more replies",
  partial: "Partly visible",
  noText: "No usable text captured.",
  summary: "Summary",
  readSource: "Open the source to read the wording.",
  codes: "Reply codes",
  original: "View original on X",
  originalBy: "View original on X · @{handle}",
} as const;

export type MassieUi = Widen<typeof englishMassieUi>;

export type MassieMessages = Widen<
  Pick<
    Study,
    | "name"
    | "title"
    | "description"
    | "articleLabel"
    | "lead"
    | "sourceLabel"
    | "method"
    | "countNote"
    | "excerptNote"
  >
> & {
  dashboard: Widen<Pick<Study["dashboard"], "name" | "title" | "description">>;
  findings: string;
  coverage: string;
  missing: string;
  overview: Record<
    Study["overview"][number]["topic"],
    {
      title: string;
      paragraphs: readonly string[];
      sourceLabels: readonly string[];
    }
  >;
  filters: MassieFilters;
  ui: MassieUi;
  summaries: Readonly<Record<string, string>>;
};

export function fillMessage(
  message: string,
  values: Readonly<Record<string, number | string>>,
) {
  return message.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : placeholder,
  );
}
