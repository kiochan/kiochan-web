"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { publicSections } from "@/content/site";
import { cn } from "@/lib/utils";
import { isMeowRidePath, LabNavigation } from "./lab-navigation";

export function LabLayoutFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === publicSections.lab.path) {
    return <div className="site-container page-space">{children}</div>;
  }
  if (isMeowRidePath(pathname)) {
    return (
      <div className="site-container pt-3 pb-14 sm:pt-4 sm:pb-20">
        {children}
      </div>
    );
  }
  const wide = pathname === "/lab/texture-array/app";
  return (
    <div
      className={
        wide ? "lab-wide @container mx-auto max-w-[1800px]" : undefined
      }
    >
      <div
        className={cn(
          "site-container page-space grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-10",
          wide && "max-w-none lg:grid-cols-[minmax(0,1fr)_11rem] lg:gap-6",
        )}
      >
        <div className="min-w-0">{children}</div>
        <LabNavigation />
      </div>
    </div>
  );
}
