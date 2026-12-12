"use client";

import { useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { NavigationLabel } from "@/components/site-navigation";
import { StructuredData } from "@/components/structured-data";
import { publicSections } from "@/content/site";
import { breadcrumb } from "@/lib/seo";
import { cn } from "@/lib/utils";

type BreadcrumbPage = { name: string; path: string };

const home = { name: "Home", path: "/" };

function HomeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      className="size-4 shrink-0"
    >
      <path d="m3 10 9-7 9 7v10H15v-7H9v7H3z" />
    </svg>
  );
}

export function PageBreadcrumbs({
  parents = [],
  current,
  hideCurrent = false,
  className,
}: {
  parents?: readonly BreadcrumbPage[];
  current: BreadcrumbPage | string;
  hideCurrent?: boolean;
  className?: string;
}) {
  const { t } = useLanguage();
  const ancestors = [home, ...parents];
  const currentName = t(typeof current === "string" ? current : current.name);

  return (
    <>
      {typeof current !== "string" && (
        <StructuredData
          nodes={[
            breadcrumb(
              ...ancestors.map(({ name, path }) => ({ name: t(name), path })),
              { name: currentName, path: current.path },
            ),
          ]}
        />
      )}
      <nav
        aria-label={t("Breadcrumb navigation")}
        className={cn("mb-5 min-w-0 sm:mb-6", className)}
      >
        <ol className="flex min-h-9 flex-wrap items-center gap-x-2 text-[0.8125rem] leading-5 text-ink-muted sm:gap-x-3">
          {ancestors.map(({ name, path }, index) => (
            <li
              key={path}
              className="inline-flex min-w-0 max-w-full items-center gap-1.5 sm:gap-2.5"
            >
              <PageLink
                href={path}
                prefetch={
                  path === publicSections.projects.path ? false : undefined
                }
                className="-mx-1 inline-flex min-h-8 min-w-0 items-center gap-1.5 rounded-sm px-1 [overflow-wrap:anywhere] decoration-1 underline-offset-4 hover:text-ink hover:underline focus-visible:text-ink focus-visible:underline"
              >
                {index === 0 && <HomeIcon />}
                <span
                  className={
                    index === 0 && ancestors.length > 1
                      ? "max-sm:sr-only"
                      : undefined
                  }
                >
                  <NavigationLabel name={name} />
                </span>
              </PageLink>
              {(!hideCurrent || index < ancestors.length - 1) && (
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 -rotate-45 border-e border-b opacity-60"
                />
              )}
            </li>
          ))}
          <li
            aria-current="page"
            className={
              hideCurrent
                ? "sr-only"
                : "inline-flex min-h-8 min-w-0 max-w-full items-center gap-1.5 font-medium text-ink"
            }
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {currentName}
            </span>
          </li>
        </ol>
      </nav>
    </>
  );
}
