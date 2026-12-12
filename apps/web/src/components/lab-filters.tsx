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
      <fieldset>
        <legend className="sr-only">
          <Localized text="Filter by tag" />
        </legend>
        <div className="flex flex-wrap items-center gap-2">
          {[null, ...categories].map((tag) => (
            <button
              key={tag ?? ""}
              type="button"
              aria-pressed={tag === selected}
              onClick={() => updatePageQuery({ tag })}
              className="min-h-10 cursor-pointer rounded-lg border border-edge bg-surface px-3.5 text-[0.8125rem] font-medium text-ink not-aria-pressed:hover:bg-surface-muted aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
            >
              <Localized text={tag ?? "All experiments"} />
            </button>
          ))}
          <select
            aria-label={t("Filter by tag")}
            value={selected && tags.includes(selected) ? selected : ""}
            onChange={(event) => updatePageQuery({ tag: event.target.value })}
            className="min-h-10 max-w-full cursor-pointer rounded-lg border border-edge bg-surface px-3 text-[0.8125rem] font-medium text-ink hover:border-brand has-[option:checked:not(:first-child)]:border-brand has-[option:checked:not(:first-child)]:text-brand sm:ms-auto"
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
      <p role="status" className="mt-4 text-sm text-ink-muted">
        {t("{count} of {total} experiments")
          .replace("{count}", String(visible.length))
          .replace("{total}", String(entries.length))}
      </p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map(({ slug, card }) => (
          <Fragment key={slug}>{card}</Fragment>
        ))}
      </div>
    </div>
  );
}
