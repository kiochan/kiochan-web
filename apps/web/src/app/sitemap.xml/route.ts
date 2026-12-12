import { publicSections } from "@/content/site";
import { listProjects } from "@/lib/projects";
import { fixedPublicPaths, publicEditionGroups } from "@/lib/public-paths";
import type { PublishedRelease } from "@/lib/releases/server";
import {
  type EditionPath,
  languageAlternates,
  projectPath,
  publicUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function escapeXml(url: string) {
  return url
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function sitemapEntry(path: string, lastModified?: Date, alternates = "") {
  const location = escapeXml(publicUrl(path));
  const lastmod = lastModified
    ? `<lastmod>${lastModified.toISOString()}</lastmod>`
    : "";
  return `<url><loc>${location}</loc>${lastmod}${alternates}</url>`;
}

function alternateLinks(pathFor: EditionPath) {
  return Object.entries(languageAlternates(pathFor))
    .map(
      ([language, url]) =>
        `<xhtml:link rel="alternate" hreflang="${language}" href="${escapeXml(url)}"/>`,
    )
    .join("");
}

function latestPublication(releases: PublishedRelease[]) {
  if (releases.length === 0) return;
  return new Date(
    Math.max(
      ...releases.map(({ metadata }) => Date.parse(metadata.publishedAt)),
    ),
  );
}

export async function GET() {
  const projects = await listProjects();
  const catalogueDate = latestPublication(
    projects.flatMap(({ releases }) => releases),
  );
  const entries = [
    ...fixedPublicPaths.map((path) =>
      sitemapEntry(
        path,
        path === publicSections.projects.path ? catalogueDate : undefined,
      ),
    ),
    ...publicEditionGroups.flatMap(({ pathFor, paths }) => {
      const links = alternateLinks(pathFor);
      return paths.map((path) => sitemapEntry(path, undefined, links));
    }),
    ...projects.map(({ slug, releases }) =>
      sitemapEntry(projectPath(slug), latestPublication(releases)),
    ),
  ];

  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...entries,
      "</urlset>",
    ].join("\n"),
    {
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "application/xml; charset=utf-8",
      },
    },
  );
}
