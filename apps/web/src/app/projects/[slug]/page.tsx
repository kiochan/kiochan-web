import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Localized } from "@/components/language-provider";
import { MiCoPiShowcase } from "@/components/micopi-showcase";
import { PageBreadcrumbs } from "@/components/page-breadcrumbs";
import { ProjectReleases } from "@/components/project-releases";
import { ArrowIcon } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import { micopi, publicSections } from "@/content/site";
import { readProject } from "@/lib/projects";
import { downloadUrl } from "@/lib/releases/server";
import { pageMetadata, pageNode, projectPath, publicUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await readProject(slug);
  if (!project) notFound();
  return pageMetadata({
    path: projectPath(slug),
    title: project.editorial?.searchTitle ?? project.name,
    description: project.summary,
    image:
      slug === micopi.slug
        ? {
            url: "/social/micopi-workbench.jpg",
            width: 1200,
            height: 630,
            alt: micopi.screenshotAlt,
          }
        : undefined,
  });
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await readProject(slug);
  if (!project) notFound();
  const { editorial, releases } = project;
  const path = projectPath(slug);
  const url = publicUrl(path);
  const production = releases.find(({ channel }) => channel === "prod");
  return (
    <div className="site-container page-space">
      <StructuredData
        nodes={[
          {
            ...pageNode({
              name: project.name,
              description: project.summary,
              path,
            }),
            mainEntity: { "@id": `${url}#software` },
          },
          {
            "@type": "SoftwareApplication",
            "@id": `${url}#software`,
            url,
            name: project.name,
            description: project.summary,
            ...(editorial && { sameAs: editorial.repository }),
            ...(slug === micopi.slug && {
              screenshot: publicUrl(micopi.screenshot.url),
              operatingSystem: "Windows 10 and 11 (x64)",
            }),
            ...(releases.length > 0 && {
              workExample: releases.map((release) => ({
                "@type": "SoftwareApplication",
                url: `${url}#${release.channel}`,
                name: `${project.name} · ${release.channel === "prod" ? "Prod" : "Dev"}`,
                softwareVersion: release.metadata.version,
                datePublished: release.metadata.publishedAt,
                downloadUrl: release.metadata.downloads.map((file) =>
                  publicUrl(downloadUrl(release, file)),
                ),
              })),
            }),
            ...(production && {
              softwareVersion: production.metadata.version,
              downloadUrl: production.metadata.downloads.map((file) =>
                publicUrl(downloadUrl(production, file)),
              ),
            }),
          },
        ]}
      />
      <PageBreadcrumbs
        parents={[publicSections.projects]}
        current={{ name: project.name, path }}
      />
      {slug === micopi.slug ? (
        <MiCoPiShowcase releases={releases} />
      ) : (
        <article>
          <header className="max-w-3xl">
            <p className="eyebrow">
              <Localized text={editorial?.category ?? "Software release"} />
            </p>
            <h1 className="detail-title mt-3">
              {project.name}
              <span className="text-brand">.</span>
            </h1>
            <p className="page-summary">
              {editorial ? (
                <Localized text={project.summary} />
              ) : (
                project.summary
              )}
            </p>
            {editorial && (
              <p className="mt-5 font-mono text-sm text-ink-muted">
                {editorial.stack.join(" / ")}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href="#releases">
                  <Localized text="Release notes & downloads" /> <ArrowIcon />
                </a>
              </Button>
              {editorial && (
                <Button asChild variant="outline">
                  <a href={editorial.repository}>
                    <Localized text="Source on GitHub" /> <ArrowIcon diagonal />
                  </a>
                </Button>
              )}
            </div>
          </header>
          {editorial && (
            <>
              <aside className="surface-panel mt-8 p-5 sm:p-6">
                <p className="text-sm font-medium">
                  <Localized text={editorial.status} />
                </p>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-ink-muted">
                  <Localized text={editorial.compatibility} />
                </p>
              </aside>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {editorial.features.map((feature) => (
                  <section
                    key={feature.title}
                    className="surface-panel p-5 sm:p-6"
                  >
                    <h2 className="text-xl font-semibold">
                      <Localized text={feature.title} />
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-ink-muted">
                      <Localized text={feature.text} />
                    </p>
                  </section>
                ))}
              </div>
            </>
          )}
        </article>
      )}
      <ProjectReleases releases={releases} />
    </div>
  );
}
