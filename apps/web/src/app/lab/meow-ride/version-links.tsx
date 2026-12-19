"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { meowRidePath } from "@/content/site";
import type { RideGroup } from "./model-groups";

export function RideVersionLinks({
  versions,
  suffix,
}: {
  versions: RideGroup["alternatives"];
  suffix: string;
}) {
  const { t } = useLanguage();
  const disclosure = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (
      disclosure.current &&
      versions.some(
        ({ slug, legacySlug }) => slug === anchor || legacySlug === anchor,
      )
    ) {
      disclosure.current.open = true;
    }
  }, [versions]);

  return (
    <details ref={disclosure} className="relative z-10 mt-2 text-xs">
      <summary className="w-fit cursor-pointer rounded py-1 font-medium text-brand">
        {t("{count} versions").replace("{count}", String(versions.length + 1))}
      </summary>
      <ul className="mt-1 grid gap-1">
        {versions.map((version) => (
          <li key={version.slug} id={version.slug}>
            <PageLink
              id={version.legacySlug}
              href={meowRidePath(version.slug) + suffix}
              prefetch={false}
              className="block rounded py-1 text-link"
            >
              {version.name}
            </PageLink>
          </li>
        ))}
      </ul>
    </details>
  );
}
