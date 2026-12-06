"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function PageViewCounter({ origin }: { origin: string }) {
  const pathname = usePathname();
  const lastReportedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || window.location.origin !== origin) return;
    const page = pathname;

    function countVisiblePage() {
      if (
        document.visibilityState !== "visible" ||
        lastReportedPath.current === page
      ) {
        return;
      }

      lastReportedPath.current = page;
      void fetch("/api/page-views", {
        method: "POST",
        headers: { "X-Kiochan-Page": page },
        credentials: "omit",
        mode: "same-origin",
        referrer: "",
        referrerPolicy: "strict-origin",
        keepalive: true,
      }).catch(() => {
        // The visit can continue if the counter is unavailable.
      });
    }

    countVisiblePage();
    document.addEventListener("visibilitychange", countVisiblePage);
    return () =>
      document.removeEventListener("visibilitychange", countVisiblePage);
  }, [origin, pathname]);

  return null;
}
