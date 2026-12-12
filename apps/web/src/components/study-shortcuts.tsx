"use client";

import { useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { MaterialIcon } from "@/components/ui/material-icon";
import { reportLocales } from "@/lib/report-locale";

export function StudyShortcuts({
  studies,
}: {
  studies: { name: string; path: string }[][];
}) {
  const { language } = useLanguage();
  return (
    <ul className="divide-y divide-edge">
      {studies.map((editions) => {
        const { name, path } = editions[reportLocales.indexOf(language)];
        return (
          <li key={path}>
            <PageLink
              href={path}
              prefetch={false}
              className="group flex min-h-14 items-center justify-between gap-4 py-3 text-[0.9375rem] font-medium text-link"
            >
              {name}
              <MaterialIcon
                name="arrow_forward"
                className="size-4 shrink-0 text-ink-muted motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
              />
            </PageLink>
          </li>
        );
      })}
    </ul>
  );
}
