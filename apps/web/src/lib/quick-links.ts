import { experiments, textureWorkspace } from "../content/lab.ts";
import { massieMessages } from "../content/massie-ai-messages.ts";
import {
  cosplayObservation,
  meowRide,
  meowRidePath,
  micopi,
  observationViews,
  projectCatalog,
  publicSections,
} from "../content/site.ts";
import { massiePath } from "./massie-locale.ts";
import { cityPath, reportLocales, reportPath } from "./report-locale.ts";

export type QuickLink = {
  name: string;
  path: string;
  section?: string;
  keywords?: string;
  editions?: { name: string; path: string }[];
};

// Project releases stay on the live catalogue. Only pass public navigation
// labels to the browser, never the study data or experiment runtimes.
export const featuredStudies = [
  reportLocales.map((locale) => ({
    name: massieMessages[locale].name,
    path: massiePath("article", locale),
  })),
  reportLocales.map((locale, i) => ({
    name: observationViews.study[i],
    path: reportPath(locale),
  })),
];
const studies = [
  ...featuredStudies,
  reportLocales.map((locale) => ({
    name: massieMessages[locale].dashboard.title,
    path: massiePath("dashboard", locale),
  })),
  reportLocales.map((locale, i) => ({
    name: observationViews.cityTitle[i],
    path: cityPath(locale),
  })),
];

export const quickLinks: QuickLink[] = [
  { name: "Home", path: "/" },
  ...Object.values(publicSections).map(({ name, path, title }) => ({
    name,
    path,
    keywords: title,
  })),
  {
    name: micopi.name,
    path: micopi.website,
    section: publicSections.projects.name,
    keywords: `${micopi.summary} ${micopi.keywords}`,
  },
  ...projectCatalog.map(({ slug, name, category, stack, searchTitle }) => ({
    name,
    path: `/projects/${slug}`,
    section: publicSections.projects.name,
    keywords: [category, searchTitle, ...stack].join(" "),
  })),
  ...experiments.map(({ slug, name, category, tags, searchTitle }) => ({
    name,
    path: `/lab/${slug}`,
    section: publicSections.lab.name,
    keywords: [category, searchTitle, ...tags].join(" "),
  })),
  {
    name: textureWorkspace.name,
    path: textureWorkspace.path,
    section: publicSections.lab.name,
  },
  ...studies.map((editions) => ({
    ...editions[0],
    editions,
    section: "Observations",
  })),
  ...[cosplayObservation.dashboard, cosplayObservation.data].map(
    ({ name, path }) => ({
      name,
      path,
      section: "Observations",
    }),
  ),
  ...meowRide.models.map(({ name, slug, provider }) => ({
    name,
    path: meowRidePath(slug),
    section: "Meow Ride",
    keywords: provider,
  })),
];
