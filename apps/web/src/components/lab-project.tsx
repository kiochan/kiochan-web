import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Localized } from "@/components/language-provider";
import { StructuredData } from "@/components/structured-data";
import { MaterialIcon } from "@/components/ui/material-icon";
import { experiments } from "@/content/lab";
import { profile, publicSections } from "@/content/site";
import { breadcrumb, labPath, pageMetadata, publicUrl } from "@/lib/seo";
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
}: {
  slug: string;
  children: ReactNode;
  source?: string;
  compact?: boolean;
}) {
  const project = experiments.find((item) => item.slug === slug);
  if (!project) throw new Error("Unknown lab project");
  const path = labPath(slug);
  const url = publicUrl(path);
  const packageSource = `${profile.source}/tree/prod/packages/${project.packageName}`;
  return (
    <article>
      <StructuredData
        nodes={[
          {
            "@type": "WebApplication",
            "@id": `${url}#software`,
            url,
            name: project.name,
            description: project.description,
            applicationCategory: project.category,
            sameAs: packageSource,
          },
          breadcrumb(publicSections.lab, { name: project.name, path }),
        ]}
      />
      <p className={compact ? "sr-only" : "eyebrow"}>
        <Localized text={project.category} /> / Kiochan Lab
      </p>
      <h1
        className={
          compact
            ? "mb-4 text-xl font-medium tracking-tight"
            : "mt-4 text-4xl font-medium tracking-tight sm:text-5xl"
        }
      >
        <Localized text={project.name} />
        <span className="text-brand">.</span>
      </h1>
      <p
        className={
          compact
            ? "sr-only"
            : "mt-5 mb-9 max-w-2xl text-base leading-8 text-ink-muted"
        }
      >
        <Localized text={project.description} />
      </p>
      {children}
      {source && (
        <details className="mt-8 rounded-xl border border-edge p-5">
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
          <Link className="text-link" href="/lab">
            <Localized text="All experiments" />{" "}
          </Link>
        </div>
      </footer>
    </article>
  );
}
