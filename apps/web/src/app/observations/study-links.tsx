import { PageLink } from "@/components/navigation-progress";
import { MaterialIcon } from "@/components/ui/material-icon";
import { cn } from "@/lib/utils";

const sectionIcons = [
  "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  "M3 20h18M6 16V9m6 7V3m6 13v-5",
  "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  "M3 4h18v5H3zM5 9v11h14V9M10 13h4",
];
type StudyLink = { path: string; label: string; short?: string };

export function StudyLinks({
  label,
  links,
  current,
}: {
  label: string;
  links: readonly StudyLink[];
  current?: string;
}) {
  return (
    <nav
      aria-label={label}
      data-study-navigation={current ? "sections" : "index"}
      className={cn(
        "flex flex-wrap items-center text-sm font-medium",
        current
          ? "mb-6 gap-x-4 border-b border-edge sm:mb-6 sm:gap-x-7"
          : "mt-5 gap-x-5 border-t border-edge pt-2",
      )}
    >
      {links.map(({ path, label, short }, index) => (
        <PageLink
          key={path}
          href={path}
          data-link-control
          prefetch={false}
          aria-current={current === path ? "page" : undefined}
          className={
            current
              ? "nav-link gap-2 text-[0.8125rem] sm:text-sm"
              : "text-link inline-flex min-h-11 items-center gap-1.5 text-brand"
          }
        >
          {current && (
            <svg
              className="hidden size-4 sm:inline"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={sectionIcons[index]} />
            </svg>
          )}
          {current && short && short !== label ? (
            <>
              <span className="hidden min-[30rem]:inline">{label}</span>
              <span className="min-[30rem]:hidden">{short}</span>
            </>
          ) : (
            label
          )}
          {!current && <MaterialIcon name="arrow_forward" className="size-4" />}
        </PageLink>
      ))}
    </nav>
  );
}
