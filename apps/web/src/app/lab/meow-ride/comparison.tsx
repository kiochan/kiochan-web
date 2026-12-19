"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { ArrowIcon } from "@/components/site-shell";
import {
  meowRide,
  meowRideModelsByAnnouncement,
  meowRidePath,
} from "@/content/site";
import { updatePageQuery, usePageQuery } from "@/lib/page-query";
import { readFilters } from "./filters";
import { modelFamily, type RideGroup } from "./model-groups";
import { RideVersionLinks } from "./version-links";

type Model = (typeof meowRide.models)[number];
type Interaction = (typeof meowRide.interactions)[number];
const columns = ["What stands out", ...meowRide.interactions] as const;
const detailRows = [...columns, "In the scene"] as const;
const legend =
  "A dash means the demo has no dedicated control. SVG export refers to the artwork, separate from the source download.";

function ControlValue({ value }: { value: Model["controls"][Interaction] }) {
  const { t } = useLanguage();
  if (!value) {
    return (
      <span className="text-ink-muted">
        <span aria-hidden="true">—</span>
        <span className="sr-only">{t("No dedicated control")}</span>
      </span>
    );
  }
  if (value !== true) return t(value);
  return (
    <span className="inline-flex size-6 items-center justify-center rounded-full bg-[color-mix(in_srgb,currentColor_10%,transparent)] text-[var(--kio-color-positive)] align-middle">
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m3.5 8 3 3 6-6" />
      </svg>
      <span className="sr-only">{t("Available")}</span>
    </span>
  );
}

function Thumbnail({ model }: { model: Model }) {
  return (
    <Image
      src={`/${model.asset}.png`}
      width={96}
      height={54}
      alt=""
      unoptimized
      className="aspect-video h-auto w-16 shrink-0 rounded-md border border-edge object-cover"
    />
  );
}

export function RideTable({
  groups,
  suffix,
}: {
  groups: readonly RideGroup[];
  suffix: string;
}) {
  const { t } = useLanguage();
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    // On a direct link the static gallery is replaced by this scrollable table.
    const row = document
      .getElementById(window.location.hash.slice(1))
      ?.closest("tr");
    if (!row || !panel.current?.contains(row)) return;
    panel.current.scrollTop =
      row.offsetTop - (panel.current.clientHeight - row.offsetHeight) / 2;
    panel.current.scrollIntoView({ block: "nearest" });
  }, []);

  return (
    <>
      <section
        ref={panel}
        aria-label={t("Ride features")}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users need to scroll past the pinned model links.
        tabIndex={0}
        className="surface-panel relative max-h-[76svh] scroll-pt-20 overflow-auto"
      >
        <table
          aria-label={t("Ride features")}
          className="w-full min-w-[54rem] border-separate border-spacing-0 text-left text-[0.8125rem] leading-5"
        >
          <thead className="sticky top-0 z-20 text-xs font-medium text-ink-muted">
            <tr className="[&>th]:border-b [&>th]:border-edge [&>th]:bg-surface-muted [&>th]:px-3 [&>th]:py-3">
              <th scope="col" className="sticky start-0 z-10 border-e">
                <span className="flex items-center justify-between gap-2">
                  {t("Model")}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="size-4 lg:hidden"
                  >
                    <path d="M2 10h16M6 6l-4 4 4 4m8-8 4 4-4 4" />
                  </svg>
                </span>
              </th>
              {columns.map((key) => (
                <th
                  scope="col"
                  key={key}
                  className={key === "Pause" ? "text-center" : undefined}
                >
                  {t(key)}
                  {key !== "What stands out" && (
                    <span className="mt-0.5 block font-normal tabular-nums whitespace-nowrap">
                      {
                        groups.filter(({ primary }) => primary.controls[key])
                          .length
                      }{" "}
                      / {groups.length}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groups.map(({ primary: model, alternatives }) => (
              <tr
                key={model.slug}
                id={model.slug}
                className="bg-surface target:bg-surface-muted hover:bg-surface-muted focus-within:bg-surface-muted [&>*]:border-b [&>*]:border-edge [&>*]:px-3 [&>*]:py-3 last:[&>*]:border-b-0"
              >
                <th
                  scope="row"
                  id={model.legacySlug}
                  className="sticky start-0 z-10 w-32 min-w-28 border-e bg-inherit font-medium sm:w-64 sm:min-w-56"
                >
                  <PageLink
                    href={meowRidePath(model.slug) + suffix}
                    prefetch={false}
                    className="flex items-center gap-3 rounded-sm text-ink hover:underline max-sm:[&_img]:hidden"
                  >
                    <Thumbnail model={model} />
                    <span>
                      {model.name}
                      <span className="block text-xs font-normal text-ink-muted">
                        {model.provider}
                      </span>
                    </span>
                  </PageLink>
                  {alternatives.length > 0 && (
                    <RideVersionLinks versions={alternatives} suffix={suffix} />
                  )}
                </th>
                <td className="w-[20%] text-ink">{t(model.highlights)}</td>
                {meowRide.interactions.map((key) => (
                  <td
                    key={key}
                    className={key === "Pause" ? "text-center" : undefined}
                  >
                    <ControlValue value={model.controls[key]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="mt-3 text-xs leading-5 text-ink-muted">{t(legend)}</p>
    </>
  );
}

export function RideComparison({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const query = usePageQuery();
  const model = meowRide.models.find((m) => m.slug === slug);
  if (!model) return null;
  const choices = meowRideModelsByAnnouncement.filter((m) => m !== model);
  const family = modelFamily(model);
  const peer =
    choices.find((m) => m.slug === query.get("compare")) ??
    choices.find((m) => modelFamily(m) === family) ??
    choices.find((m) => m.provider === model.provider) ??
    choices[0];
  if (!peer) return null;
  const pair = [model, peer];
  const peerQuery = readFilters(query);
  peerQuery.set("compare", slug);
  const lang = peerQuery.get("lang");
  const tableQuery = new URLSearchParams({ view: "table" });
  if (lang) tableQuery.set("lang", lang);
  return (
    <section className="mt-7" aria-labelledby="compare-rides">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 id="compare-rides" className="text-xl font-semibold tracking-tight">
          {t("Compare rides")}
        </h2>
        <label className="flex min-w-0 flex-wrap items-center gap-2 text-sm text-ink-muted">
          {t("Compare with")}
          <select
            className="min-h-10 max-w-full cursor-pointer rounded-lg border border-edge bg-surface px-2.5 text-sm font-medium text-ink hover:border-brand"
            value={peer.slug}
            onChange={(event) =>
              updatePageQuery({ compare: event.currentTarget.value })
            }
          >
            {choices.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="surface-panel overflow-hidden">
        <table
          aria-labelledby="compare-rides"
          className="w-full table-fixed border-collapse text-left text-[0.8125rem] leading-5 hyphens-auto [overflow-wrap:anywhere] max-[23rem]:text-xs max-[23rem]:[&_tr>*]:px-1.5 sm:text-sm"
        >
          <thead>
            <tr className="bg-surface-muted [&>th]:p-2.5 sm:[&>th]:p-4">
              <th
                scope="col"
                className="w-1/4 text-xs font-medium text-ink-muted sm:w-40"
              >
                {t("Feature")}
              </th>
              {pair.map((item) => (
                <th scope="col" key={item.slug}>
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <Thumbnail model={item} />
                    {item === model ? (
                      item.name
                    ) : (
                      <PageLink
                        href={`${meowRidePath(item.slug)}?${peerQuery}`}
                        prefetch={false}
                        className="text-link inline-flex items-center gap-1"
                      >
                        {item.name} <ArrowIcon diagonal className="size-4" />
                      </PageLink>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {detailRows.map((key) => (
              <tr
                key={key}
                className="border-t border-edge hover:bg-surface-muted [&>*]:px-2.5 [&>*]:py-3 sm:[&>*]:px-4"
              >
                <th scope="row" className="font-medium text-ink-muted">
                  {t(key)}
                </th>
                {pair.map((item) => (
                  <td key={item.slug}>
                    {key === "What stands out" ? (
                      t(item.highlights)
                    ) : key === "In the scene" ? (
                      t(item.description)
                    ) : (
                      <ControlValue value={item.controls[key]} />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs leading-5 text-ink-muted">{t(legend)}</p>
        <PageLink
          href={`${meowRide.path}?${tableQuery}#${slug}`}
          className="inline-flex min-h-9 items-center gap-2 text-sm font-medium text-brand text-link"
        >
          {t("Compare all models")} <ArrowIcon />
        </PageLink>
      </div>
    </section>
  );
}
