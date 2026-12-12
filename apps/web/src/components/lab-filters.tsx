"use client";

import { Fragment, type ReactNode } from "react";
import { Localized, useLanguage } from "@/components/language-provider";
import { updatePageQuery, usePageQuery } from "@/lib/page-query";

export function LabFilters({
  entries,
}: {
  entries: {
    slug: string;
    category: string;
    tags: string[];
    card: ReactNode;
  }[];
}) {
  const { t } = useLanguage();
  const query = usePageQuery();
  const categories = [
    ...new Set(entries.map((entry) => entry.category)),
  ].sort();
  const tags = [...new Set(entries.flatMap((entry) => entry.tags))].sort();
  const selected =
    [...categories, ...tags].find((tag) => tag === query.get("tag")) ?? null;
  const visible = entries.filter(
    (entry) =>
      selected === null ||
      entry.category === selected ||
      entry.tags.includes(selected),
  );

  return (
    <div className="mt-7">
      <fieldset className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <legend className="sr-only">
          <Localized text="Filter by tag" />
        </legend>
        <div className="grid w-full grid-cols-3 gap-1 sm:flex sm:w-auto sm:flex-wrap">
          {[null, ...categories].map((tag) => (
            <button
              key={tag ?? ""}
              type="button"
              aria-pressed={tag === selected}
              onClick={() => updatePageQuery({ tag })}
              className="min-h-10 cursor-pointer rounded-lg px-1 text-[0.8125rem] font-medium text-ink-muted [overflow-wrap:anywhere] not-aria-pressed:hover:bg-surface-muted not-aria-pressed:hover:text-ink aria-pressed:bg-brand aria-pressed:text-on-brand sm:px-3.5"
            >
              <Localized text={tag ?? "All experiments"} />
            </button>
          ))}
        </div>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 max-lg:w-full">
          <p role="status" className="text-[0.8125rem] text-ink-muted">
            {t("{count} of {total} experiments")
              .replace("{count}", String(visible.length))
              .replace("{total}", String(entries.length))}
          </p>
          <select
            aria-label={t("Filter by tag")}
            value={selected && tags.includes(selected) ? selected : ""}
            onChange={(event) => updatePageQuery({ tag: event.target.value })}
            className="min-h-10 max-w-full cursor-pointer rounded-lg border border-edge bg-surface px-3 text-[0.8125rem] font-medium text-ink hover:border-brand has-[option:checked:not(:first-child)]:border-brand has-[option:checked:not(:first-child)]:text-brand"
          >
            <option value="">{t("Filter by tag")}</option>
            {tags.map((tag) => (
              <option key={tag} value={tag}>
                {t(tag)}
              </option>
            ))}
          </select>
        </div>
      </fieldset>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ slug, card }) => (
          <Fragment key={slug}>{card}</Fragment>
        ))}
      </div>
    </div>
  );
}
