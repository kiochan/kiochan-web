"use client";

import { usePathname } from "next/navigation";
import { type ComponentProps, useRef } from "react";
import { Localized, useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { PageBreadcrumbs } from "@/components/page-breadcrumbs";
import { experiments } from "@/content/lab";
import { meowRide } from "@/content/site";

export function isMeowRidePath(path: string) {
  return path === meowRide.path || path.startsWith(`${meowRide.path}/`);
}

function Links({ onSelect }: { onSelect?: () => void }) {
  const pathname = usePathname();
  const { t } = useLanguage();
  return (
    <nav aria-label={t("Lab projects")} className="space-y-0.5">
      {[
        { href: "/lab", name: "All experiments" },
        ...experiments.map((item) => ({
          href: `/lab/${item.slug}`,
          name: item.name,
        })),
      ].map((item) => {
        const current =
          pathname === item.href
            ? "page"
            : item.href !== "/lab" && pathname.startsWith(`${item.href}/`)
              ? "location"
              : undefined;
        return (
          <PageLink
            key={item.href}
            href={item.href}
            onClick={onSelect}
            aria-current={current}
            className="block rounded-lg px-3 py-2.5 text-sm text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-offset-[-2px] aria-[current]:bg-surface-muted aria-[current]:font-medium aria-[current]:text-brand"
          >
            <Localized text={item.name} />
          </PageLink>
        );
      })}
    </nav>
  );
}
export function LabNavigation() {
  const { t } = useLanguage();
  return (
    <aside className="hidden lg:block" aria-label={t("Lab sidebar")}>
      <div className="sticky top-[calc(var(--site-header-height)+1.5rem)] max-h-[calc(100dvh-var(--site-header-height)-3rem)] overflow-y-auto overscroll-contain border-s border-edge ps-4">
        <p className="mb-2 flex min-h-9 items-center px-3 text-[0.8125rem] font-medium text-ink">
          {t("Lab projects")}
        </p>
        <Links />
      </div>
    </aside>
  );
}

export function LabBreadcrumbs({
  compact,
  ...trail
}: Omit<ComponentProps<typeof PageBreadcrumbs>, "className"> & {
  compact?: boolean;
}) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const menu = useRef<HTMLDetailsElement>(null);
  return (
    <div
      className={`relative flex items-start justify-between gap-3 ${compact ? "mb-3" : "mb-5 sm:mb-6"}`}
    >
      <PageBreadcrumbs {...trail} className="mb-0 min-w-0 flex-auto sm:mb-0" />
      <details
        key={pathname}
        ref={menu}
        className={`group shrink-0 ${isMeowRidePath(pathname) ? "" : "lg:hidden"}`}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.open = false;
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary
          title={t("Switch experiment")}
          className="flex min-h-9 cursor-pointer list-none items-center gap-2 rounded-lg border border-edge bg-surface px-2.5 text-[0.8125rem] font-medium text-ink-muted hover:text-ink [&::-webkit-details-marker]:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="size-4 sm:hidden"
          >
            {[2, 11].flatMap((x) =>
              [2, 11].map((y) => (
                <rect
                  key={`${x}-${y}`}
                  x={x}
                  y={y}
                  width="6.5"
                  height="6.5"
                  rx="1.25"
                />
              )),
            )}
          </svg>
          <span className="max-sm:sr-only">
            <Localized text="Switch experiment" />
          </span>
          <span
            aria-hidden="true"
            className="size-1.5 -translate-y-0.5 rotate-45 border-e border-b group-open:translate-y-0.5 group-open:rotate-225"
          />
        </summary>
        <div className="absolute inset-x-0 z-40 mt-1.5 max-h-[60dvh] overflow-y-auto overscroll-contain rounded-xl border border-edge bg-surface p-1.5 shadow-lg sm:start-auto sm:w-64">
          <Links
            onSelect={() => {
              if (menu.current) menu.current.open = false;
            }}
          />
        </div>
      </details>
    </div>
  );
}
