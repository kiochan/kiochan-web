"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { publicSections } from "@/content/site";
import { massieEditionForPath } from "@/lib/massie-locale";
import { cityLocaleForPath, reportLocaleForPath } from "@/lib/report-locale";
import { useLanguage } from "./language-provider";

export function PageShare() {
  const pathname = usePathname();
  const enabled = [publicSections.lab, publicSections.observations].some(
    ({ path }) => pathname === path || pathname.startsWith(`${path}/`),
  );
  return enabled ? <ShareDialog key={pathname} /> : null;
}

function ShareDialog() {
  const { t, language } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState("");
  const [feedback, setFeedback] = useState("");
  const [systemShare, setSystemShare] = useState(false);
  function open() {
    const current = new URL(window.location.href);
    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    const target = new URL(canonical?.href ?? current.href);
    target.search = current.search;
    target.hash = current.hash;
    if (
      cityLocaleForPath(current.pathname) ||
      reportLocaleForPath(current.pathname) ||
      massieEditionForPath(current.pathname)
    ) {
      target.searchParams.delete("lang");
    } else {
      target.searchParams.set("lang", language);
    }
    setFeedback("");
    setUrl(target.href);
    setSystemShare(
      typeof navigator.share === "function" &&
        (!navigator.canShare || navigator.canShare({ url: target.href })),
    );
    dialog.current?.showModal();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback("Link copied");
    } catch {
      field.current?.focus();
      field.current?.select();
      setFeedback("Select and copy the link");
    }
  }
  async function share() {
    try {
      await navigator.share({ title: document.title, url });
      dialog.current?.close();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setSystemShare(false);
        field.current?.focus();
        field.current?.select();
        setFeedback("Select and copy the link");
      }
    }
  }
  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        title={t("Share this page")}
        className="inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-sm font-medium text-ink hover:bg-surface-muted min-[76rem]:border min-[76rem]:border-edge min-[76rem]:px-3"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-5"
        >
          <path d="M12 15V3m-4 4 4-4 4 4M6 11H4v9h16v-9h-2" />
        </svg>
        <span className="max-[76rem]:sr-only">{t("Share")}</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="share-page-title"
        className="fixed inset-0 m-auto w-[min(26rem,calc(100%-2rem))] max-w-full rounded-2xl border border-edge bg-surface p-5 text-ink shadow-xl backdrop:bg-[color-mix(in_srgb,var(--kio-color-text)_35%,transparent)] sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="share-page-title" className="text-xl font-semibold">
            {t("Share this page")}
          </h2>
          <button
            type="button"
            aria-label={t("Close")}
            onClick={() => dialog.current?.close()}
            className="size-9 cursor-pointer rounded-full text-xl leading-none hover:bg-surface-muted"
          >
            ×
          </button>
        </div>
        <label
          className="mt-4 block text-sm font-medium"
          htmlFor="share-page-url"
        >
          {t("Page link")}
        </label>
        <div className="mt-1 flex gap-2">
          <input
            ref={field}
            id="share-page-url"
            readOnly
            dir="ltr"
            value={url}
            onFocus={(event) => event.currentTarget.select()}
            className="min-w-0 flex-1 rounded-lg border border-edge bg-surface-muted px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={copy}
            className="cursor-pointer rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-on-brand"
          >
            {t("Copy link")}
          </button>
        </div>
        <p role="status" className="mt-1 text-sm text-ink-muted empty:mt-0">
          {feedback && t(feedback)}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-edge pt-4 text-sm">
          {systemShare && (
            <button
              type="button"
              onClick={share}
              className="cursor-pointer rounded-lg border border-edge px-3 py-2 hover:bg-surface-muted"
            >
              {t("More sharing options")}
            </button>
          )}
          <a
            href={
              "https://twitter.com/intent/tweet?" +
              new URLSearchParams({ url }).toString()
            }
            target="_blank"
            rel="noopener noreferrer"
            data-link-control
            className="inline-flex items-center gap-1 rounded-lg border border-edge px-3 py-2 hover:bg-surface-muted"
          >
            {t("Share on X")} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </dialog>
    </>
  );
}
