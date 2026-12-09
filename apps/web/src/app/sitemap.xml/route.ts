import { experiments, textureWorkspace } from "@/content/lab";
import {
  cosplayObservation,
  meowRide,
  meowRidePath,
  publicSections,
} from "@/content/site";
import { listProjects } from "@/lib/projects";
import { cityPath, reportLocales, reportPath } from "@/lib/report-locale";
import { labPath, projectPath, publicUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function sitemapEntry(path: string, lastModified?: Date) {
  const location = publicUrl(path)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  const lastmod = lastModified
    ? `<lastmod>${lastModified.toISOString()}</lastmod>`
    : "";
  return `<url><loc>${location}</loc>${lastmod}</url>`;
}

export async function GET() {
  const projects = await listProjects();
  const entries = [
    ...[
      "/",
      ...Object.values(publicSections).map(({ path }) => path),
      ...reportLocales.map(reportPath),
      ...reportLocales.map(cityPath),
      cosplayObservation.dashboard.path,
      cosplayObservation.data.path,
      ...experiments.map(({ slug }) => labPath(slug)),
      textureWorkspace.path,
      ...meowRide.models.map(({ slug }) => meowRidePath(slug)),
    ].map((path) => sitemapEntry(path)),
    ...projects.map(({ slug, releases }) => {
      const lastModified = releases.length
        ? new Date(
            Math.max(
              ...releases.map(({ metadata }) =>
                Date.parse(metadata.publishedAt),
              ),
            ),
          )
        : undefined;
      return sitemapEntry(projectPath(slug), lastModified);
    }),
  ];

  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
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
