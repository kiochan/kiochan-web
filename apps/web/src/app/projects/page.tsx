import { Localized } from "@/components/language-provider";
import { MiCoPiFeature } from "@/components/micopi-feature";
import { PageLink } from "@/components/navigation-progress";
import { SectionIntro } from "@/components/section-intro";
import { ArrowIcon, ContactInvitation } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { MaterialIcon } from "@/components/ui/material-icon";
import { micopi, profile, publicSections } from "@/content/site";
import { listProjects } from "@/lib/projects";
import { collectionNode, pageMetadata, projectPath } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const metadata = pageMetadata(publicSections.projects);

export default async function ProjectsPage() {
  const projects = await listProjects();
  return (
    <>
      <section className="site-container page-space">
        <StructuredData
          nodes={[
            collectionNode(
              publicSections.projects,
              projects.map(({ name, slug }) => ({
                name,
                path: projectPath(slug),
              })),
            ),
          ]}
        />
        <SectionIntro
          section="projects"
          title={<Localized text="Tools to use. Ideas to explore." />}
        >
          <p className="page-summary">
            <Localized text="Read the source, try an experiment, or explore MiCoPi for Windows." />
          </p>
        </SectionIntro>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <MiCoPiFeature />
          </div>
          {projects.map(({ slug, editorial, name, summary, releases }) => {
            if (slug === micopi.slug) {
              return (
                releases.length > 0 && (
                  <div
                    key={slug}
                    className="flex flex-wrap gap-3 md:col-span-2"
                  >
                    {releases.map((release) => (
                      <PageLink
                        key={release.channel}
                        href={`${projectPath(slug)}#${release.channel}`}
                        prefetch={false}
                        className="rounded-full border border-edge px-4 py-2 text-sm text-brand text-link"
                      >
                        {release.channel === "prod" ? "Prod" : "Dev"} · v
                        {release.metadata.version}
                      </PageLink>
                    ))}
                  </div>
                )
              );
            }
            return (
              <article
                key={slug}
                className="surface-panel panel-link flex flex-col p-5 sm:p-7"
              >
                <h2 className="text-2xl font-semibold tracking-tight [overflow-wrap:anywhere]">
                  <PageLink
                    href={projectPath(slug)}
                    prefetch={false}
                    className="text-link"
                  >
                    {name}
                  </PageLink>
                </h2>
                <p className="mt-3 flex-1 leading-7 text-ink-muted">
                  {editorial ? <Localized text={summary} /> : summary}
                </p>
                {releases.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-3 text-xs text-ink-muted">
                    {releases.map((release) => (
                      <span
                        key={release.channel}
                        className="rounded-full border border-edge px-3 py-1.5"
                      >
                        {release.channel === "prod" ? "Prod" : "Dev"} · v
                        {release.metadata.version}
                      </span>
                    ))}
                  </div>
                )}
                <PageLink
                  href={projectPath(slug)}
                  prefetch={false}
                  className="mt-6 inline-flex items-center gap-3 text-sm text-brand text-link"
                >
                  <Localized text="View project" /> <ArrowIcon />
                </PageLink>
              </article>
            );
          })}
        </div>
        <div className="mt-9 border-t border-edge pt-7">
          <a
            href={profile.source}
            className="inline-flex items-center gap-4 text-xl font-medium text-brand text-link"
          >
            <Localized text="Source on GitHub" /> <ArrowIcon diagonal />
          </a>
          <p className="mt-4 text-sm leading-7 text-ink-muted">
            <Localized text="The source for this website is available on GitHub." />
          </p>
        </div>
        <p className="mt-3 text-sm text-ink-muted">
          <a
            href={`${profile.github}?tab=repositories`}
            className="text-brand text-link"
          >
            <Localized text="Browse public repositories" />{" "}
            <MaterialIcon
              name="north_east"
              className="inline-block size-4 align-[-0.15em]"
            />{" "}
          </a>
        </p>
      </section>
      <ContactInvitation />
    </>
  );
}
