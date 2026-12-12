import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LabBreadcrumbs } from "@/components/lab-navigation";
import { Localized } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { StructuredData } from "@/components/structured-data";
import { MaterialIcon } from "@/components/ui/material-icon";
import { experiments } from "@/content/lab";
import { profile, publicSections } from "@/content/site";
import { labPath, pageMetadata, pageNode, publicUrl } from "@/lib/seo";
export function labMetadata(slug: string): Metadata {
  const project = experiments.find((item) => item.slug === slug);
  if (!project) throw new Error("Unknown lab project");
  return pageMetadata({
    path: labPath(slug),
    title: project.searchTitle,
    description: project.description,
  });
}
export function LabProject({
  slug,
  children,
  source,
  compact = false,
  introAside,
  workspace,
}: {
  slug: string;
  children: ReactNode;
  source?: string;
  compact?: boolean;
  introAside?: ReactNode;
  workspace?: { name: string; path: string; description: string };
}) {
  const project = experiments.find((item) => item.slug === slug);
  if (!project) throw new Error("Unknown lab project");
  const path = labPath(slug);
  const page = { name: project.name, path };
  const url = publicUrl(path);
  const packageSource = `${profile.source}/tree/prod/packages/${project.packageName}`;
  return (
    <article>
      <StructuredData
        nodes={[
          {
            ...pageNode(
              workspace ?? { ...page, description: project.description },
            ),
            mainEntity: { "@id": `${url}#software` },
          },
          {
            "@type": "WebApplication",
            "@id": `${url}#software`,
            url,
            name: project.name,
            description: project.description,
            applicationCategory: project.category,
            sameAs: packageSource,
          },
        ]}
      />
      <header className="lab-intro">
        <LabBreadcrumbs
          parents={
            workspace ? [publicSections.lab, page] : [publicSections.lab]
          }
          current={workspace ?? page}
          compact={compact}
        />
        <div
          className={
            introAside
              ? "mb-6 grid items-center gap-4 lg:grid-cols-[1.05fr_1fr] lg:gap-10"
              : undefined
          }
        >
          <div>
            <p className={compact || introAside ? "sr-only" : "eyebrow"}>
              <Localized text={project.category} />
            </p>
            <h1
              className={
                compact
                  ? "mb-4 text-xl font-semibold tracking-tight"
                  : introAside
                    ? "detail-title"
                    : "detail-title mt-3"
              }
            >
              <Localized text={project.name} />
              {workspace && (
                <>
                  {" "}
                  · <Localized text={workspace.name} />
                </>
              )}
              <span className="text-brand">.</span>
            </h1>
            <p
              className={
                compact
                  ? "sr-only"
                  : introAside
                    ? "mt-2 max-w-2xl text-sm leading-6 text-ink-muted sm:text-base sm:leading-7"
                    : "page-summary mb-8"
              }
            >
              <Localized text={project.description} />
            </p>
          </div>
          {introAside}
        </div>
      </header>
      {children}
      {source && (
        <details className="surface-panel mt-8 p-5">
          <summary className="cursor-pointer text-sm font-medium">
            <Localized text="Read the game engine source · TypeScript" />{" "}
          </summary>
          <p className="my-4 text-sm leading-7 text-ink-muted">
            <Localized text="This is the engine running above. Input, rendering, and React controls live alongside it in the project package." />{" "}
          </p>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg bg-surface-muted p-5 text-xs leading-6">
            <code>{source}</code>
          </pre>
        </details>
      )}
      <footer className="mt-10 border-t border-edge pt-6 text-sm leading-7 text-ink-muted">
        <p>
          <Localized text="Further development continues here, in the Kiochan monorepo." />
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {project.original && (
            <a className="text-link text-brand" href={project.original}>
              <Localized text="Original project" />{" "}
              <MaterialIcon
                name="north_east"
                className="inline-block size-4 align-[-0.15em]"
              />{" "}
            </a>
          )}
          <a className="text-link text-brand" href={packageSource}>
            <Localized text="Package source & README" />{" "}
            <MaterialIcon
              name="north_east"
              className="inline-block size-4 align-[-0.15em]"
            />{" "}
          </a>
          <PageLink className="text-link" href="/lab">
            <Localized text="All experiments" />{" "}
          </PageLink>
        </div>
      </footer>
    </article>
  );
}
