"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Localized, useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { ArrowIcon } from "@/components/site-shell";
import {
  meowRide,
  meowRideModelsByAnnouncement,
  meowRideModelsByTier,
  meowRidePath,
} from "@/content/site";
import { updatePageQuery, usePageQuery } from "@/lib/page-query";
import { RideTable } from "./comparison";
import { filterGroups, readFilters } from "./filters";
import { groupRideModels, modelFamily, type RideGroup } from "./model-groups";
import { RideVersionLinks } from "./version-links";

type Model = (typeof meowRide.models)[number];
const familyCount = new Set(meowRide.models.map(modelFamily)).size;

const views = [
  { label: "Gallery", value: null },
  { label: "Compare features", value: "table" },
] as const;

const tierColors = {
  Flagship: "text-brand",
  Balanced: "text-[var(--kio-color-link)]",
  Lightweight: "text-[var(--kio-color-positive)]",
} as const;

export function MeowRideTier({ tier }: { tier: Model["tier"] }) {
  return (
    <span
      data-tier={tier}
      className={`inline-flex items-center gap-1.5 rounded-full border border-current/25 bg-[color-mix(in_srgb,currentColor_10%,transparent)] px-2 py-0.5 text-xs font-semibold ${tierColors[tier]}`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      <Localized text={tier} />
    </span>
  );
}

export function MeowRideEffort({ effort }: { effort: Model["effort"] }) {
  return (
    <span
      data-effort={effort}
      className="rounded-md bg-surface-muted px-2 py-1 text-xs font-medium text-ink-muted"
    >
      <span className="sr-only">
        <Localized text="Reasoning effort" />{" "}
      </span>
      {effort}
    </span>
  );
}

function filterSuffix(filters: URLSearchParams) {
  return filters.size ? `?${filters}` : "";
}

function clearFilters() {
  updatePageQuery(
    Object.fromEntries(filterGroups.map(({ key }) => [key, null])),
  );
}

function matchesFilters(model: Model, filters: URLSearchParams) {
  const provider = filters.get("provider");
  const interaction = filters.get("interaction");
  const tier = filters.get("tier");
  const effort = filters.get("effort");
  return (
    (!provider || provider === model.provider) &&
    (!tier || tier === model.tier) &&
    (!effort || effort === model.effort) &&
    (!interaction ||
      meowRide.interactions.some(
        (key) => key === interaction && model.controls[key],
      ))
  );
}

function useGallery() {
  const filters = readFilters(usePageQuery());
  const ordered =
    filters.get("sort") === "tier"
      ? meowRideModelsByTier
      : meowRideModelsByAnnouncement;
  return {
    filters,
    ordered,
    models: ordered.filter((model) => matchesFilters(model, filters)),
    suffix: filterSuffix(filters),
  };
}

const iconButton =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-edge bg-surface text-brand hover:bg-surface-muted sm:size-10";

export function MeowRideModelSwitch({
  slug,
  sourceUrl,
}: {
  slug: string;
  sourceUrl: string;
}) {
  const { t } = useLanguage();
  const { ordered, models, suffix } = useGallery();
  const disclosure = useRef<HTMLDetailsElement>(null);
  const position = models.findIndex((model) => model.slug === slug);

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      const element = disclosure.current;
      if (element?.open && !element.contains(event.target as Node)) {
        element.open = false;
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, []);

  function step(direction: "prev" | "next") {
    if (models.length < 2 || position < 0) return null;
    const delta = direction === "prev" ? -1 : 1;
    const target = models[(position + delta + models.length) % models.length];
    const label = t(direction === "prev" ? "Previous model" : "Next model");
    return (
      <PageLink
        href={meowRidePath(target.slug) + suffix}
        rel={direction}
        prefetch={false}
        className={iconButton}
        title={`${label} · ${target.name}`}
        aria-label={`${label} · ${target.name}`}
      >
        <ArrowIcon
          className={direction === "prev" ? "size-5 rotate-180" : "size-5"}
        />
      </PageLink>
    );
  }

  return (
    <div className="flex shrink-0 items-center gap-1 sm:gap-2">
      {step("prev")}
      <details
        ref={disclosure}
        className="group/picker"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            event.currentTarget.open = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget
              .querySelector("summary")
              ?.focus({ preventScroll: true });
          }
        }}
      >
        <summary
          title={t("Switch model")}
          className="flex h-9 cursor-pointer list-none items-center justify-center gap-1.5 rounded-lg border border-edge bg-surface px-1.5 text-sm font-medium hover:bg-surface-muted group-open/picker:bg-surface-muted sm:h-10 sm:gap-2 sm:px-3.5 [&::-webkit-details-marker]:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="size-4"
          >
            <rect x="2" y="3" width="16" height="14" rx="2" />
            <path d="M2 12l4-4 5 5 3-3 4 4" />
            <circle cx="13.5" cy="7" r="1" />
          </svg>
          <span className="max-md:sr-only">{t("Switch model")}</span>
          <span
            aria-hidden="true"
            className="mb-1 size-1.5 rotate-45 border-r border-b group-open/picker:mt-1 group-open/picker:mb-0 group-open/picker:rotate-[225deg]"
          />
        </summary>
        <ul className="absolute top-full end-0 z-30 mt-2 grid max-h-[60svh] w-[26rem] max-w-full grid-cols-2 gap-2 overflow-y-auto overscroll-contain rounded-xl border border-edge bg-surface p-2 shadow-lg">
          {ordered.map((option) => (
            <li key={option.slug} className="min-w-0">
              <PageLink
                href={meowRidePath(option.slug) + suffix}
                aria-current={option.slug === slug ? "page" : undefined}
                prefetch={false}
                onClick={() => {
                  if (disclosure.current) disclosure.current.open = false;
                }}
                className="block h-full rounded-lg border border-transparent p-1.5 hover:bg-surface-muted focus-visible:outline-offset-[-2px] aria-current:border-brand aria-current:bg-surface-muted"
              >
                <Image
                  src={`/${option.asset}.png`}
                  alt=""
                  width={160}
                  height={90}
                  unoptimized
                  className="aspect-video h-auto w-full rounded-md object-cover"
                />
                <span className="block px-1 pt-2 pb-1 text-xs leading-4 font-medium">
                  {option.name}
                </span>
              </PageLink>
            </li>
          ))}
        </ul>
      </details>
      {step("next")}
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener"
        className={iconButton}
        title={t("Open demo in a new tab")}
      >
        <span className="sr-only">{t("Open demo in a new tab")}</span>
        <ArrowIcon diagonal />
      </a>
    </div>
  );
}

function MeowRideCards({
  groups,
  suffix,
}: {
  groups: readonly RideGroup[];
  suffix: string;
}) {
  const { t } = useLanguage();
  return (
    <ul
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      aria-label={t("Meow Ride models")}
    >
      {groups.map(({ primary: model, alternatives }) => (
        <li key={model.slug} id={model.slug} className="min-w-0">
          <article
            id={model.legacySlug}
            className="surface-panel group relative flex h-full flex-col overflow-hidden transition-colors hover:border-brand/50"
          >
            <div className="relative aspect-video overflow-hidden border-b border-edge bg-surface-muted">
              <Image
                src={`/${model.asset}.png`}
                alt={model.imageAlt}
                lang="en"
                fill
                unoptimized
                className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 px-4 py-4 sm:px-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <span>{model.provider}</span>
                <MeowRideAnnouncement
                  announcement={model.announcement}
                  compact
                />
              </div>
              <h2 className="text-lg font-semibold tracking-tight">
                <PageLink
                  href={meowRidePath(model.slug) + suffix}
                  prefetch={false}
                  aria-label={t("Open ride by {model}").replace(
                    "{model}",
                    () => model.name,
                  )}
                  className="flex items-center justify-between gap-2 rounded-lg after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-3px] focus-visible:after:outline-focus"
                >
                  {model.name}
                  <ArrowIcon
                    className="size-5 text-ink-muted group-hover:text-brand"
                    diagonal
                  />
                </PageLink>
              </h2>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                <MeowRideTier tier={model.tier} />
                <MeowRideEffort effort={model.effort} />
              </div>
              {alternatives.length > 0 && (
                <RideVersionLinks versions={alternatives} suffix={suffix} />
              )}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function MeowRideAnnouncement({
  announcement,
  compact = false,
}: {
  announcement: Model["announcement"];
  compact?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <a
      className="relative z-10 inline-flex items-center gap-1 text-xs text-ink-muted text-link"
      href={announcement.url}
      target="_blank"
      rel="noopener"
      title={t("Model announced")}
    >
      <span className={compact ? "sr-only" : undefined}>
        {t("Model announced")}{" "}
      </span>
      <time dateTime={announcement.date}>{announcement.date}</time>
    </a>
  );
}

const selectClass =
  "min-h-10 min-w-0 max-w-full cursor-pointer rounded-lg border border-edge bg-surface px-2.5 text-[0.8125rem] font-medium text-ink hover:border-brand";

export function MeowRideFilters() {
  const { filters, models, suffix } = useGallery();
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [provider, ...facets] = filterGroups;
  const active = facets.filter(({ key }) => filters.has(key)).length;
  const view = filters.get("view");
  const grouped = filters.has("group");
  const groups = groupRideModels(models, grouped);
  return (
    <>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <fieldset className="flex min-w-0 flex-wrap gap-1 max-sm:w-full max-sm:justify-between">
            <legend className="sr-only">{t(provider.label)}</legend>
            {["", ...provider.options].map((name) => (
              <button
                type="button"
                key={name}
                aria-pressed={name === (filters.get("provider") ?? "")}
                onClick={() => updatePageQuery({ provider: name })}
                className="min-h-10 cursor-pointer rounded-lg px-1.5 text-xs font-medium text-ink-muted not-aria-pressed:hover:bg-surface-muted not-aria-pressed:hover:text-ink aria-pressed:bg-brand aria-pressed:text-on-brand min-[23rem]:px-2.5 min-[23rem]:text-[0.8125rem] sm:px-3.5"
              >
                {name || t(provider.all)}
              </button>
            ))}
          </fieldset>
          <div className="flex min-w-0 flex-wrap items-center gap-2 max-sm:w-full">
            <span
              className="me-2 text-xs tabular-nums text-ink-muted max-xl:sr-only"
              role="status"
            >
              {t("Models shown")} {groups.length} /{" "}
              {grouped ? familyCount : meowRide.models.length}
            </span>
            <select
              aria-label={t("Sort models")}
              className={`${selectClass} max-sm:flex-1`}
              value={filters.get("sort") ?? ""}
              onChange={(event) =>
                updatePageQuery({ sort: event.currentTarget.value })
              }
            >
              <option value="">{t("Newest announcement")}</option>
              <option value="tier">{t("Highest tier first")}</option>
            </select>
            <label className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-edge bg-surface px-2.5 text-[0.8125rem] font-medium hover:border-brand">
              <input
                type="checkbox"
                role="switch"
                aria-checked={grouped}
                checked={grouped}
                onChange={(event) =>
                  updatePageQuery({
                    group: event.currentTarget.checked ? "1" : null,
                  })
                }
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="relative h-5 w-9 rounded-full bg-surface-muted ring-1 ring-ink-muted ring-inset before:absolute before:start-0.5 before:top-0.5 before:size-4 before:rounded-full before:bg-ink-muted peer-checked:bg-brand peer-checked:ring-brand peer-checked:before:translate-x-4 peer-checked:before:bg-on-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus motion-safe:before:transition-transform"
              />
              {t("Group by model")}
            </label>
            <button
              type="button"
              className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-edge bg-surface px-3 text-[0.8125rem] font-medium hover:border-brand aria-expanded:border-brand aria-expanded:bg-surface-muted"
              aria-expanded={expanded}
              title={t("Filter models")}
              aria-controls="ride-filters"
              onClick={() => setExpanded(!expanded)}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="size-4"
              >
                <path d="M2 6h4m4 0h8M2 14h8m4 0h4" />
                <circle cx="8" cy="6" r="2" />
                <circle cx="12" cy="14" r="2" />
              </svg>
              <span className="max-[24rem]:sr-only">{t("Filter models")}</span>
              {active > 0 && (
                <span className="text-xs font-semibold">{active}</span>
              )}
            </button>
            <fieldset className="flex min-w-0 rounded-lg border border-edge bg-surface-muted p-0.5 max-sm:w-full">
              <legend className="sr-only">{t("Meow Ride models")}</legend>
              {views.map(({ label, value }) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={view === value}
                  className="inline-flex min-h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-2.5 text-[0.8125rem] font-medium text-ink-muted hover:text-ink aria-pressed:bg-surface aria-pressed:text-ink aria-pressed:shadow-sm"
                  onClick={() => updatePageQuery({ view: value })}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    className="size-4"
                  >
                    {!value ? (
                      <path d="M2 2h4.5v4.5H2zM9.5 2H14v4.5H9.5zM2 9.5h4.5V14H2zM9.5 9.5H14V14H9.5z" />
                    ) : (
                      <path d="M1.5 2h13v12h-13zM2 6h12M2 10h12M6 6v8" />
                    )}
                  </svg>
                  {t(label)}
                </button>
              ))}
            </fieldset>
          </div>
        </div>
        <div
          hidden={!expanded}
          id="ride-filters"
          className="mt-4 rounded-xl border border-edge bg-surface p-4"
        >
          <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]">
            {facets.map(({ key, label, all, options }) => (
              <label
                key={key}
                className="flex min-w-0 flex-col gap-1.5 text-sm font-medium"
              >
                {t(label)}
                <select
                  className={selectClass}
                  value={filters.get(key) ?? ""}
                  onChange={(event) =>
                    updatePageQuery({ [key]: event.currentTarget.value })
                  }
                >
                  <option value="">{t(all)}</option>
                  {options.map((option) => (
                    <option key={option} value={option}>
                      {key === "effort" ? option : t(option)}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <button
              type="button"
              className="min-h-10 cursor-pointer px-2 text-sm text-brand text-link disabled:cursor-default disabled:opacity-50"
              disabled={!active && !filters.has("provider")}
              onClick={clearFilters}
            >
              {t("Clear filters")}
            </button>
          </div>
          <p className="mt-3 text-xs leading-5 text-ink-muted">
            {t("Tiers reflect each provider’s positioning at announcement.")}
          </p>
        </div>
      </div>
      {groups.length ? (
        view === "table" ? (
          <RideTable groups={groups} suffix={suffix} />
        ) : (
          <MeowRideCards groups={groups} suffix={suffix} />
        )
      ) : (
        <p role="status" className="surface-panel p-5">
          {t("No rides match these filters.")}{" "}
          <button
            type="button"
            className="cursor-pointer text-brand text-link"
            onClick={clearFilters}
          >
            {t("Clear filters")}
          </button>
        </p>
      )}
    </>
  );
}

export function MeowRideBack({ slug }: { slug: string }) {
  const { models, suffix } = useGallery();
  const anchor = models.some((entry) => entry.slug === slug) ? `#${slug}` : "";
  return (
    <Link
      href={meowRide.path + suffix + anchor}
      className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-brand text-link"
    >
      <ArrowIcon className="size-5 rotate-180" />
      <Localized text="Back to model comparison" />
    </Link>
  );
}
