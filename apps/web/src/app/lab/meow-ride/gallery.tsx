"use client";

import { useRouter } from "@bprogress/next/app";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Localized } from "@/components/language-provider";
import { ArrowIcon } from "@/components/site-shell";
import { meowRide, meowRidePath } from "@/content/site";

type Model = (typeof meowRide.models)[number];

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
] as const;

function readFilters(params: Pick<URLSearchParams, "get">) {
  const validated = new URLSearchParams();
  for (const { key, options } of filterGroups) {
    const value = params.get(key);
    if (value && options.some((option) => option === value))
      validated.set(key, value);
  }
  return validated;
}

function filterSuffix(filters: URLSearchParams) {
  return filters.size ? `?${filters}` : "";
}

function matchesFilters(model: Model, filters: URLSearchParams) {
  const provider = filters.get("provider");
  const interaction = filters.get("interaction");
  return (
    (!provider || provider === model.provider) &&
    (!interaction || model.interactions.some((value) => value === interaction))
  );
}

export function MeowRideModelSelect({
  slug,
  onSelect,
}: {
  slug: string;
  onSelect?: (slug: string) => void;
}) {
  return (
    <label className="flex min-w-0 max-w-full flex-col gap-1 text-sm font-medium">
      <Localized text="Switch model" />
      <select
        name="model"
        className="h-10 max-w-full rounded-md border border-edge bg-surface px-3 text-ink"
        value={slug}
        disabled={!onSelect}
        onChange={(event) => onSelect?.(event.currentTarget.value)}
      >
        {meowRide.providers.map((provider) => (
          <optgroup key={provider} label={provider}>
            {meowRide.models
              .filter((model) => model.provider === provider)
              .map((model) => (
                <option key={model.slug} value={model.slug}>
                  {model.name}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

export function MeowRideModelSwitch({ slug }: { slug: string }) {
  const router = useRouter();
  const filters = readFilters(useSearchParams());
  return (
    <MeowRideModelSelect
      slug={slug}
      onSelect={(nextSlug) => {
        router.push(meowRidePath(nextSlug) + filterSuffix(filters), {
          scroll: false,
        });
      }}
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
  return (
    <ul
      className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      aria-label="Meow Ride models"
    >
      {models.map((model) => (
        <li key={model.slug} id={model.slug} className="scroll-mt-24">
          <article className="flex h-full flex-col overflow-hidden rounded-xl border border-edge bg-surface">
            <Link
              href={meowRidePath(model.slug) + suffix}
              aria-label={`Open ride by ${model.name}`}
              className="relative block aspect-[1200/630] overflow-hidden bg-surface-muted focus-visible:outline-offset-[-4px]"
            >
              <Image
                src={`/${model.asset}.png`}
                alt={model.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </Link>
            <div className="flex flex-1 flex-col items-start gap-3 p-5">
              <div>
                <p className="text-xs font-medium text-ink-muted">
                  {model.tool}
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight">
                  {model.name}
                </h2>
              </div>
              <p className="text-sm leading-6 text-ink-muted">
                <Localized text={model.description} />
              </p>
              <p className="text-sm leading-6">
                <Localized text={model.highlights} />
              </p>
              <Link
                href={meowRidePath(model.slug) + suffix}
                className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-brand text-link"
              >
                <Localized text="Open ride" />
                <span className="sr-only"> · {model.name}</span>
                <ArrowIcon />
              </Link>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function MeowRideFilters() {
  const filters = readFilters(useSearchParams());
  const models = meowRide.models.filter((model) =>
    matchesFilters(model, filters),
  );

  function updateFilters(next: URLSearchParams) {
    window.history.replaceState(null, "", meowRide.path + filterSuffix(next));
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-end gap-3">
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
                  <Localized text={option} />
                </option>
              ))}
            </select>
          </label>
        ))}
        <button
          type="button"
          className="min-h-10 px-2 text-sm text-brand text-link disabled:opacity-50"
          disabled={!filters.size}
          onClick={() => updateFilters(new URLSearchParams())}
        >
          <Localized text="Clear filters" />
        </button>
      </div>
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
