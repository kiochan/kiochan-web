import type { ReportLocale } from "../lib/report-locale.ts";
import { massieDe } from "./massie-ai-de.ts";
import { massieJa } from "./massie-ai-ja.ts";
import { massieKo } from "./massie-ai-ko.ts";
import {
  englishMassieUi,
  type MassieMessages,
} from "./massie-ai-message-types.ts";
import { massieZh } from "./massie-ai-zh.ts";
import { massieObservation } from "./site.ts";

const [access, accountability, safety, media] = massieObservation.overview;
function englishSection({
  title,
  paragraphs,
  links,
}: (typeof massieObservation.overview)[number]) {
  return { title, paragraphs, sourceLabels: links.map(({ label }) => label) };
}

const english: MassieMessages = {
  ...massieObservation,
  overview: {
    [access.topic]: englishSection(access),
    [accountability.topic]: englishSection(accountability),
    [safety.topic]: englishSection(safety),
    [media.topic]: englishSection(media),
  },
  ui: englishMassieUi,
  findings:
    "The discussion shows why a single pro- or anti-Massie score misses some of the most specific views. Of the {mixed} replies with a mixed position on the interview, {accountability} touched on Nvidia or the enforcement of export rules.",
  coverage:
    "The first two dates in the archive account for {early} of the {total} captured replies. The daily chart describes the archive’s coverage.",
  missing:
    "The archive includes {partial} replies with partly visible text and {missing} replies without usable text.",
  summaries: {},
};

export const massieMessages: Readonly<Record<ReportLocale, MassieMessages>> = {
  en: english,
  zh: massieZh,
  ja: massieJa,
  de: massieDe,
  ko: massieKo,
};
