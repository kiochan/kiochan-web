"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { Localized, useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { ArrowIcon } from "@/components/site-shell";
import {
  meowRide,
  meowRideModelsByAnnouncement,
  meowRideModelsByTier,
  meowRidePath,
} from "@/content/site";

type Model = (typeof meowRide.models)[number];
type ModelChoice = Pick<Model, "slug" | "name" | "asset">;

const filterGroups = [
  {
    key: "provider",
    label: "Model provider",
    all: "All providers",
    options: meowRide.providers,
  },
  {
    key: "interaction",
    label: "Interaction",
    all: "All interactions",
    options: meowRide.interactions,
  },
  {
    key: "tier",
    label: "Model tier",
    all: "All tiers",
    options: meowRide.tiers,
  },
  {
    key: "effort",
    label: "Reasoning effort",
    all: "All effort levels",
    options: meowRide.efforts,
  },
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
  const tone =
    effort === "Ultra" ? "bg-brand text-on-brand" : "bg-surface text-ink";
  return (
    <span
      data-effort={effort}
      className={`inline-block px-2.5 py-1 pr-4 text-xs leading-4 font-semibold [clip-path:polygon(0_0,100%_0,calc(100%_-_0.375rem)_50%,100%_100%,0_100%)] ${tone}`}
    >
      <span className="sr-only">
        <Localized text="Reasoning effort" />{" "}
      </span>
      {effort}
    </span>
  );
}

function readFilters(params: Pick<URLSearchParams, "get">) {
  const validated = new URLSearchParams();
  for (const { key, options } of filterGroups) {
    const value = params.get(key);
    if (value && options.some((option) => option === value))
      validated.set(key, value);
  }
  if (params.get("sort") === "tier") validated.set("sort", "tier");
  return validated;
}

function filterSuffix(filters: URLSearchParams) {
  return filters.size ? `?${filters}` : "";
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
    (!interaction || model.interactions.some((value) => value === interaction))
  );
}

export function MeowRideModelPicker({
  model,
  suffix = "",
  sortByTier = false,
}: {
  model: ModelChoice;
  suffix?: string;
  sortByTier?: boolean;
}) {
  const disclosure = useRef<HTMLDetailsElement>(null);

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

  function closePicker() {
    const element = disclosure.current;
    if (!element?.open) return;
    element.open = false;
    element.querySelector("summary")?.focus({ preventScroll: true });
  }

  return (
    <details
      ref={disclosure}
      className="group/picker relative min-w-0 max-w-full"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.stopPropagation();
          closePicker();
        }
      }}
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-md border border-edge bg-surface px-3 py-2 text-left hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
        <Image
          src={`/${model.asset}.png`}
          alt=""
          width={80}
          height={45}
          unoptimized
          className="h-9 w-16 shrink-0 rounded-sm object-cover"
        />
        <span className="min-w-0">
          <span className="block text-xs text-ink-muted">
            <Localized text="Switch model" />
          </span>
          <span className="block text-sm font-medium">{model.name}</span>
        </span>
        <span
          aria-hidden="true"
          className="mb-1 size-2 shrink-0 rotate-45 border-r-2 border-b-2 text-ink-muted group-open/picker:mt-2 group-open/picker:rotate-[225deg]"
        />
      </summary>
      <ul className="absolute top-full right-0 z-30 mt-2 grid max-h-64 w-88 max-w-[calc(100vw_-_2rem)] grid-cols-2 gap-2 overflow-y-auto overscroll-contain rounded-xl border border-edge bg-surface p-3 shadow-lg sm:max-h-[min(60svh,32rem)]">
        {(sortByTier ? meowRideModelsByTier : meowRideModelsByAnnouncement).map(
          (option) => (
            <li key={option.slug} className="min-w-0">
              <PageLink
                href={meowRidePath(option.slug) + suffix}
                aria-current={option.slug === model.slug ? "page" : undefined}
                prefetch={false}
                onClick={closePicker}
                className="block h-full rounded-lg border border-edge p-1.5 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus aria-current:border-brand aria-current:bg-surface-muted"
              >
                <span className="relative block">
                  <Image
                    src={`/${option.asset}.png`}
                    alt=""
                    width={160}
                    height={90}
                    unoptimized
                    className="aspect-video h-auto w-full rounded-sm object-cover"
                  />
                  <span className="absolute top-1 left-0">
                    <MeowRideEffort effort={option.effort} />
                  </span>
                </span>
                <span className="block px-1 py-1.5 text-xs leading-4 font-medium">
                  {option.name}
                  <time
                    dateTime={option.announcement.date}
                    className="block text-ink-muted"
                  >
                    {option.announcement.date}
                  </time>
                </span>
                <span className="block px-1 pb-1">
                  <MeowRideTier tier={option.tier} />
                </span>
              </PageLink>
            </li>
          ),
        )}
      </ul>
    </details>
  );
}

export function MeowRideModelSwitch({ model }: { model: ModelChoice }) {
  const filters = readFilters(useSearchParams());
  return (
    <MeowRideModelPicker
      model={model}
      suffix={filterSuffix(filters)}
      sortByTier={filters.get("sort") === "tier"}
    />
  );
}

export function MeowRideCards({
  models,
  suffix = "",
}: {
  models: readonly Model[];
  suffix?: string;
}) {
  const { t } = useLanguage();

  return (
    <ul
      className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      aria-label={t("Meow Ride models")}
    >
      {models.map((model) => (
        <li key={model.slug} id={model.slug}>
          <article
            id={model.legacySlug}
            className="flex h-full flex-col overflow-hidden rounded-xl border border-edge bg-surface"
          >
            <PageLink
              href={meowRidePath(model.slug) + suffix}
              aria-label={t("Open ride by {model}").replace(
                "{model}",
                () => model.name,
              )}
              className="relative block aspect-[1200/630] overflow-hidden bg-surface-muted focus-visible:outline-offset-[-4px]"
            >
              <Image
                src={`/${model.asset}.png`}
                alt={model.imageAlt}
                lang="en"
                fill
                unoptimized
                className="object-cover"
              />
              <span className="absolute top-3 left-0">
                <MeowRideEffort effort={model.effort} />
              </span>
            </PageLink>
            <div className="flex flex-1 flex-col items-start gap-3 p-5">
              <div>
                <p className="text-xs font-medium text-ink-muted">
                  {model.provider}
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight">
                  {model.name}
                </h2>
                <div className="my-1.5">
                  <MeowRideTier tier={model.tier} />
                </div>
                <MeowRideAnnouncement announcement={model.announcement} />
              </div>
              <p className="text-sm leading-6 text-ink-muted">
                <Localized text={model.description} />
              </p>
              <p className="text-sm leading-6">
                <Localized text={model.highlights} />
              </p>
              <PageLink
                href={meowRidePath(model.slug) + suffix}
                className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-brand text-link"
              >
                <Localized text="Open ride" />
                <span className="sr-only"> · {model.name}</span>
                <ArrowIcon />
              </PageLink>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function MeowRideAnnouncement({
  announcement,
}: {
  announcement: Model["announcement"];
}) {
  return (
    <p className="mt-1 text-xs text-ink-muted">
      <Localized text="Model announced" />{" "}
      <a
        className="text-brand text-link"
        href={announcement.url}
        target="_blank"
        rel="noopener"
      >
        <time dateTime={announcement.date}>{announcement.date}</time>
      </a>
    </p>
  );
}

export function MeowRideFilters() {
  const filters = readFilters(useSearchParams());
  const sortByTier = filters.get("sort") === "tier";
  const models = (
    sortByTier ? meowRideModelsByTier : meowRideModelsByAnnouncement
  ).filter((model) => matchesFilters(model, filters));

  function updateFilters(next: URLSearchParams) {
    window.history.replaceState(null, "", meowRide.path + filterSuffix(next));
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1 text-sm font-medium">
          <Localized text="Sort models" />
          <select
            className="min-h-10 rounded-md border border-edge bg-surface px-3 text-ink"
            value={sortByTier ? "tier" : ""}
            onChange={(event) => {
              const next = new URLSearchParams(filters);
              if (event.currentTarget.value === "tier")
                next.set("sort", "tier");
              else next.delete("sort");
              updateFilters(next);
            }}
          >
            <option value="">
              <Localized text="Newest announcement" />
            </option>
            <option value="tier">
              <Localized text="Highest tier first" />
            </option>
          </select>
        </label>
        {filterGroups.map(({ key, label, all, options }) => (
          <label key={key} className="flex flex-col gap-1 text-sm font-medium">
            <Localized text={label} />
            <select
              className="min-h-10 rounded-md border border-edge bg-surface px-3 text-ink"
              value={filters.get(key) ?? ""}
              onChange={(event) => {
                const next = new URLSearchParams(filters);
                const value = event.currentTarget.value;
                if (value) next.set(key, value);
                else next.delete(key);
                updateFilters(next);
              }}
            >
              <option value="">
                <Localized text={all} />
              </option>
              {options.map((option) => (
                <option key={option} value={option}>
                  {key === "effort" ? option : <Localized text={option} />}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button
          type="button"
          className="min-h-10 px-2 text-sm text-brand text-link disabled:opacity-50"
          disabled={!filterGroups.some(({ key }) => filters.has(key))}
          onClick={() => {
            const next = new URLSearchParams(filters);
            for (const { key } of filterGroups) next.delete(key);
            updateFilters(next);
          }}
        >
          <Localized text="Clear filters" />
        </button>
      </div>
      <p className="mb-1 text-sm text-ink-muted">
        <Localized text="Tiers reflect each provider’s positioning at announcement." />
      </p>
      <p className="mb-4 text-sm text-ink-muted" aria-live="polite">
        <Localized text="Models shown" /> {models.length} /{" "}
        {meowRide.models.length}
      </p>
      {models.length ? (
        <MeowRideCards models={models} suffix={filterSuffix(filters)} />
      ) : (
        <p className="rounded-xl border border-edge bg-surface p-5">
          <Localized text="No rides match these filters." />
        </p>
      )}
    </>
  );
}

export function MeowRideBack({ slug }: { slug: string }) {
  const filters = readFilters(useSearchParams());
  const model = meowRide.models.find((entry) => entry.slug === slug);
  return (
    <MeowRideBackLink
      slug={model && matchesFilters(model, filters) ? slug : undefined}
      suffix={filterSuffix(filters)}
    />
  );
}

export function MeowRideBackLink({
  slug,
  suffix = "",
}: {
  slug?: string;
  suffix?: string;
}) {
  return (
    <Link
      href={meowRide.path + suffix + (slug ? `#${slug}` : "")}
      className="inline-flex items-center gap-2 text-sm font-medium text-brand text-link"
    >
      <span className="rotate-180">
        <ArrowIcon />
      </span>
      <Localized text="Back to model comparison" />
    </Link>
  );
}
