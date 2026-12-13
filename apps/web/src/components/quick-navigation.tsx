"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { MaterialIcon } from "@/components/ui/material-icon";
import type { QuickLink } from "@/lib/quick-links";
import { reportLocales } from "@/lib/report-locale";

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="size-5 shrink-0"
    >
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="m16 16 5 5" />
    </svg>
  );
}

function normalize(text: string) {
  return text.normalize("NFKC").toLowerCase().trim();
}

export function QuickNavigation({ pages }: { pages: QuickLink[] }) {
  const { t, language } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [mac, setMac] = useState(false);

  const show = useCallback(() => {
    dialog.current?.showModal();
    input.current?.focus();
    setOpen(true);
  }, []);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const shortcut = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.shiftKey ||
        !(event.ctrlKey || event.metaKey) ||
        event.key.toLowerCase() !== "k"
      )
        return;
      event.preventDefault();
      if (!event.repeat) show();
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, [show]);

  const needle = normalize(query);
  const terms = needle.split(/\s+/);
  const locale = reportLocales.indexOf(language);
  const matches = open
    ? pages
        .flatMap((page) => {
          const edition = page.editions?.[locale];
          const name = edition?.name ?? t(page.name);
          const path = edition?.path ?? page.path;
          const section = page.section && t(page.section);
          const text = normalize(
            [name, page.name, path, section, page.keywords].join(" "),
          );
          return terms.every((term) => text.includes(term))
            ? [
                {
                  name,
                  path,
                  section,
                  primary:
                    normalize(name).startsWith(needle) ||
                    normalize(page.name).startsWith(needle),
                },
              ]
            : [];
        })
        .sort((a, b) => Number(b.primary) - Number(a.primary))
    : [];

  return (
    <>
      <button
        type="button"
        className="search-trigger"
        onClick={show}
        aria-label={t("Jump to a page")}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
        title={t("Jump to a page")}
      >
        <SearchIcon />
        <kbd className="hidden text-xs text-ink-muted min-[68rem]:inline">
          {mac ? "⌘ K" : "Ctrl K"}
        </kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label={t("Jump to a page")}
        className="quick-navigation fixed inset-x-0 top-[min(12dvh,6rem)] mx-auto w-[min(36rem,92vw)] overflow-hidden rounded-2xl border border-edge bg-surface text-ink"
        onClose={() => {
          setOpen(false);
          setQuery("");
        }}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && !event.nativeEvent.isComposing) {
            event.preventDefault();
            dialog.current?.close();
            return;
          }
          if (
            event.nativeEvent.isComposing ||
            !["ArrowDown", "ArrowUp", "Enter"].includes(event.key)
          )
            return;
          const links = Array.from(
            results.current?.querySelectorAll("a") ?? [],
          );
          if (event.key === "Enter" && event.target === input.current) {
            event.preventDefault();
            links[0]?.click();
          }
          if (event.key === "Enter") return;
          event.preventDefault();
          const current =
            event.target instanceof HTMLAnchorElement
              ? links.indexOf(event.target)
              : -1;
          const next =
            event.key === "ArrowDown"
              ? current + 1
              : current === -1
                ? links.length - 1
                : current - 1;
          (links[next] ?? input.current)?.focus();
        }}
      >
        <div className="flex items-center gap-3 border-b border-edge px-4 py-3">
          <SearchIcon />
          <input
            ref={input}
            type="search"
            autoComplete="off"
            maxLength={100}
            className="h-10 min-w-0 flex-1 text-base outline-none placeholder:text-ink-muted"
            aria-label={t("Find a project, experiment or study")}
            placeholder={t("Jump to a page")}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              results.current?.scrollTo(0, 0);
            }}
          />
          <button
            type="button"
            aria-label={t("Close search")}
            onClick={() => dialog.current?.close()}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-muted hover:bg-surface-muted"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.7"
              className="size-5"
            >
              <path d="m5 5 14 14m0-14L5 19" />
            </svg>
          </button>
        </div>
        <div
          ref={results}
          className="max-h-[min(55dvh,25rem)] overflow-y-auto overscroll-contain p-2 text-sm"
        >
          <p
            role="status"
            className={
              matches.length ? "sr-only" : "py-6 text-center text-ink-muted"
            }
          >
            {matches.length
              ? `${t("Matching pages")} · ${matches.length}`
              : t("No matching pages")}
          </p>
          {matches.map(({ path, name, section }) => (
            <PageLink
              key={path}
              href={path}
              prefetch={false}
              onClick={() => dialog.current?.close()}
              className="flex min-h-12 items-center gap-3 rounded-lg px-3 py-2 hover:bg-surface-muted focus-visible:bg-surface-muted focus-visible:outline-offset-[-2px]"
            >
              <span className="me-auto font-medium">{name}</span>
              <span className="text-xs text-ink-muted">{section}</span>
              <MaterialIcon
                name={
                  path.startsWith("https://") ? "north_east" : "arrow_forward"
                }
                className="size-4 shrink-0 text-ink-muted"
              />
            </PageLink>
          ))}
        </div>
      </dialog>
    </>
  );
}
