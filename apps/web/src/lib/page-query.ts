"use client";

import { useMemo, useSyncExternalStore } from "react";

const changeEvent = "kio-page-query";

function subscribe(update: () => void) {
  window.addEventListener(changeEvent, update);
  window.addEventListener("popstate", update);
  return () => {
    window.removeEventListener(changeEvent, update);
    window.removeEventListener("popstate", update);
  };
}
const empty = () => "";
export function usePageQuery() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    empty,
  );
  return useMemo(() => new URLSearchParams(search), [search]);
}
export function useLinkLanguage() {
  return useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get("lang") ?? "",
    empty,
  );
}
export function updatePageQuery(
  values: Record<string, string | undefined | null>,
  hash?: string,
) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (hash !== undefined) url.hash = hash;
  if (url.href === window.location.href) return;
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(changeEvent));
}
