import { experiments, textureWorkspace } from "@/content/lab";
import {
  cosplayObservation,
  meowRide,
  meowRidePath,
  publicSections,
} from "@/content/site";
import { massiePath } from "@/lib/massie-locale";
import { cityPath, reportLocales, reportPath } from "@/lib/report-locale";
import { type EditionPath, labPath } from "@/lib/seo";

// Project detail paths depend on the live release catalogue.
export const fixedPublicPaths = [
  "/",
  ...Object.values(publicSections).map(({ path }) => path),
  cosplayObservation.dashboard.path,
  cosplayObservation.data.path,
  ...experiments.map(({ slug }) => labPath(slug)),
  textureWorkspace.path,
  ...meowRide.models.map(({ slug }) => meowRidePath(slug)),
];

function editions(pathFor: EditionPath) {
  return { pathFor, paths: reportLocales.map(pathFor) };
}

export const publicEditionGroups = [
  editions((code) => massiePath("article", code)),
  editions((code) => massiePath("dashboard", code)),
  editions(reportPath),
  editions(cityPath),
];
