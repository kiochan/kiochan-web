import "server-only";
import { micopi, projectCatalog } from "@/content/site";
import {
  channels,
  listReleaseGroups,
  type PublishedRelease,
  readPublishedRelease,
} from "@/lib/releases/server";

function projectDetails(slug: string, releases: PublishedRelease[]) {
  const editorial = projectCatalog.find((project) => project.slug === slug);
  const primaryRelease = releases[0];
  if (!editorial && !primaryRelease) return null;
  return {
    slug,
    editorial,
    name: editorial?.name ?? primaryRelease.metadata.title,
    summary: editorial?.summary ?? primaryRelease.metadata.summary,
    releases,
  };
}

export async function listProjects() {
  const groups = await listReleaseGroups();
  const releasesBySlug = new Map(
    groups.map(({ slug, releases }) => [slug, releases]),
  );
  // Esora presents MiCoPi builds. The portfolio only publishes the author's note.
  releasesBySlug.delete(micopi.slug);
  const slugs = new Set([
    ...projectCatalog.map(({ slug }) => slug),
    ...releasesBySlug.keys(),
  ]);
  return [...slugs]
    .map((slug) => projectDetails(slug, releasesBySlug.get(slug) ?? []))
    .filter((project) => project !== null);
}

export async function readProject(slug: string) {
  if (slug === micopi.slug) return projectDetails(slug, []);
  const releases = (
    await Promise.all(
      channels.map((channel) => readPublishedRelease(slug, channel)),
    )
  ).filter((release) => release !== null);
  return projectDetails(slug, releases);
}
