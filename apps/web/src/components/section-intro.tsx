import type { ReactNode } from "react";
import { publicSections } from "@/content/site";
import { PageBreadcrumbs } from "./page-breadcrumbs";

const marks = {
  projects: (
    <>
      <path d="M37 50V25a5 5 0 0 1 5-5h32l10 11h49q6 0 6 6v14" />
      <path
        d="M24 49q-1-6 6-6h108q6 0 5 6l-9 49q-1 6-8 6H42q-6 0-7-6Z"
        fill="var(--kio-color-surface)"
      />
      <path
        d="m70 65-10 9 10 9m26-18 10 9-10 9M87 60l-8 28"
        stroke="var(--kio-chart-sea)"
      />
    </>
  ),
  lab: (
    <>
      <path
        d="M65 16h38M72 16v31L43 94q-7 12 7 12h68q14 0 7-12L96 47V16"
        fill="var(--kio-color-surface)"
      />
      <path
        d="M59 73q13-8 25 0t25 0l11 22q3 6-4 6H52q-7 0-4-6Z"
        fill="var(--kio-chart-sea)"
        fillOpacity=".22"
        stroke="var(--kio-chart-sea)"
      />
      <circle cx="76" cy="88" r="4" />
      <circle cx="95" cy="92" r="2" />
      <circle cx="82" cy="54" r="3" />
      <circle cx="110" cy="35" r="5" stroke="var(--kio-chart-sea)" />
    </>
  ),
  observations: (
    <>
      <path
        d="M76 48h56q9 0 9 9v32q0 8-9 8h-8v13l-18-13H76q-9 0-9-8V57q0-9 9-9Z"
        fill="var(--kio-color-surface)"
        stroke="var(--kio-chart-sea)"
      />
      <path
        d="M37 22h62q9 0 9 9v38q0 9-9 9H68L47 94V78H37q-9 0-9-9V31q0-9 9-9Z"
        fill="var(--kio-color-surface)"
      />
      <path d="M50 61V50m17 11V36m17 25V44" strokeWidth="5" />
    </>
  ),
  about: (
    <>
      <rect
        x="27"
        y="24"
        width="114"
        height="76"
        rx="10"
        fill="var(--kio-color-surface)"
      />
      <path d="M27 44h114M40 34h1m8 0h1m8 0h1" />
      <path
        d="m49 60 15 12-15 12m26 0h17"
        stroke="var(--kio-chart-sea)"
        strokeWidth="4"
      />
    </>
  ),
  contact: (
    <>
      <path
        d="m21 56 119-36-41 88-25-30-14 17-1-28Z"
        fill="var(--kio-color-surface)"
      />
      <path
        d="m60 95 14-17 66-58-81 47Z"
        fill="var(--kio-chart-sea)"
        fillOpacity=".18"
      />
      <path d="m24 91 19-9m-4 19 10-7" stroke="var(--kio-chart-sea)" />
    </>
  ),
};

export function SectionIntro({
  section,
  title,
  children,
}: {
  section: keyof typeof publicSections;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <PageBreadcrumbs current={publicSections[section]} />
      <header className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_9rem] lg:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="min-w-0">
          <h1 className="page-title">{title}</h1>
          {children}
        </div>
        <svg
          aria-hidden="true"
          focusable="false"
          className="hidden w-full text-brand md:block"
          viewBox="0 0 168 120"
          stroke="currentColor"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.8"
        >
          <circle
            cx="84"
            cy="60"
            r="55"
            fill="currentColor"
            fillOpacity=".055"
            strokeWidth="1.5"
            strokeDasharray="1 7"
            strokeOpacity=".44"
          />
          <path
            d="M16 33h12m-6-6v12m116 53h10m-5-5v10"
            stroke="var(--kio-chart-sea)"
            strokeWidth="2"
          />
          <circle
            cx="150"
            cy="38"
            r="3"
            fill="var(--kio-chart-sun)"
            stroke="none"
          />
          {marks[section]}
        </svg>
      </header>
    </>
  );
}
