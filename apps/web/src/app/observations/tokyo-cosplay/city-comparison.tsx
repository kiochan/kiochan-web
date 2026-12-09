"use client";

import { type ReactNode, useState } from "react";
import {
  type ComparisonTopic,
  comparisonTopics,
  type MetroEvidenceKind,
  metroEvidenceKinds,
  type PracticeRule,
} from "@/content/site";
import {
  type Centre,
  CityGlobe,
  type GlobeCopy as Copy,
  type GlobePoint,
} from "./city-globe";

type Rule = Omit<PracticeRule, "summary" | "source"> & {
  summary: string;
  href: string;
  sourceLabel: string;
};
export type ComparisonCity = {
  id: string;
  center: Centre;
  name: string;
  rules: Rule[];
  context: ReactNode;
  venue?: string;
};

function entryContext(
  city: ComparisonCity,
  topic: ComparisonTopic,
  matched: Rule[],
) {
  if (topic !== "metro" || matched.some((rule) => rule.authority === "event"))
    return;
  return city.rules.find(
    (rule) => rule.authority === "event" && rule.topics.includes("entry"),
  );
}

const borders = {
  allow: "border-s-[var(--kio-tone-warmth)]",
  limit: "border-s-[var(--kio-tone-concern)]",
  bar: "border-s-[var(--kio-tone-hostility)]",
  guide: "border-s-[var(--kio-tone-factual)]",
  general: "border-s-[var(--kio-tone-factual)]",
  network: "border-s-[var(--kio-tone-unclear)]",
  archive: "border-s-[var(--kio-tone-unclear)]",
};

function Source({ rule, copy }: { rule: Rule; copy: Copy }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-semibold text-ink-muted">
        {rule.metroEvidence === "network" ? copy.network : copy[rule.authority]}{" "}
        · {rule.actor}
        {rule.metroEvidence && rule.metroEvidence !== "network" && (
          <> · {copy[rule.metroEvidence]}</>
        )}
      </p>
      <p className="mt-1 text-sm">{rule.summary}</p>
      <blockquote
        lang={rule.language}
        translate="no"
        dir="auto"
        className="my-2 border-s-2 border-edge ps-3 leading-relaxed [overflow-wrap:anywhere]"
      >
        {rule.quote}
      </blockquote>
      <a className="text-link text-sm" href={rule.href}>
        {rule.sourceLabel} ↗
      </a>
    </div>
  );
}

export function CityComparison({
  cities,
  copy,
}: {
  cities: ComparisonCity[];
  copy: Copy;
}) {
  const [topic, setTopic] = useState<ComparisonTopic>("metro");
  const [knownOnly, setKnownOnly] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [tableVisit, setTableVisit] = useState(0);
  const [metroFilter, setMetroFilter] = useState<
    MetroEvidenceKind | "allCities"
  >("allCities");
  const rows = cities.map((city) => ({
    city,
    matched: city.rules.filter((rule) => rule.topics.includes(topic)),
    category: metroEvidenceKinds.find((kind) =>
      city.rules.some(
        (rule) => rule.authority === "operator" && rule.metroEvidence === kind,
      ),
    ),
  }));
  const covered = rows.filter((row) => row.matched.length);
  const remaining = rows.filter((row) => !row.matched.length);
  const visible =
    topic === "metro"
      ? rows.filter(
          (row) => metroFilter === "allCities" || row.category === metroFilter,
        )
      : [...covered, ...(knownOnly ? [] : remaining)];
  const points: GlobePoint[] = visible.map(({ city, category, matched }) => ({
    id: city.id,
    name: city.name,
    center: city.center,
    kind:
      topic === "metro" && category
        ? category
        : matched.length
          ? "globeDocumented"
          : "missing",
  }));
  const selected = visible.find(({ city }) => city.id === selectedId);
  const selectedVenue =
    selected && entryContext(selected.city, topic, selected.matched);
  return (
    <div className="mt-6">
      <div className="rounded-2xl border border-edge bg-surface-muted p-4 sm:p-5">
        <label className="block font-semibold" htmlFor="practice-topic">
          {copy.choose}
        </label>
        <select
          id="practice-topic"
          className="mt-2 w-full min-w-0 rounded-lg border border-edge bg-surface px-3 py-2.5 text-base font-semibold sm:w-auto sm:max-w-full"
          value={topic}
          onChange={(event) => setTopic(event.target.value as ComparisonTopic)}
        >
          {comparisonTopics.map((key) => (
            <option key={key} value={key}>
              {copy[key]}
            </option>
          ))}
        </select>
        {topic === "metro" ? (
          <fieldset className="mt-4 border-t border-edge pt-2">
            <legend className="px-1 text-sm font-semibold">
              {copy.metroScope}
            </legend>
            <div className="flex flex-wrap gap-2">
              {(["allCities", ...metroEvidenceKinds] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={metroFilter === kind}
                  onClick={() => setMetroFilter(kind)}
                  className="rounded-lg border border-edge bg-surface px-3 py-1.5 text-start text-sm aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
                >
                  {copy[kind]}{" "}
                  <strong className="ms-1 tabular-nums">
                    {kind === "allCities"
                      ? rows.length
                      : rows.filter((row) => row.category === kind).length}
                  </strong>
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {copy.metroMethod}
            </p>
            <p className="sr-only" aria-live="polite">
              {copy.results} {visible.length}
            </p>
          </fieldset>
        ) : (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-edge pt-3 text-sm">
            <p aria-live="polite">
              {copy.coverage}{" "}
              <strong className="ms-1 tabular-nums">
                {covered.length} / {cities.length}
              </strong>
            </p>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="size-4 accent-[var(--kio-color-brand)]"
                checked={knownOnly}
                onChange={(event) => setKnownOnly(event.target.checked)}
              />
              {copy.known}
            </label>
          </div>
        )}
      </div>
      <CityGlobe
        key={tableVisit}
        points={points}
        selected={points.find((point) => point.id === selectedId)}
        onSelect={setSelectedId}
        copy={copy}
      >
        {selected && (
          <div
            key={selected.city.id}
            className="border-t border-edge bg-surface-muted p-4 sm:px-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-xl font-semibold">{selected.city.name}</h4>
              <a
                className="text-link text-sm"
                href={`#practice-city-${selected.city.id}`}
                onClick={() => {
                  const details = document.querySelector<HTMLDetailsElement>(
                    `#practice-city-${selected.city.id} details`,
                  );
                  if (details) details.open = true;
                }}
              >
                {copy.globeTable} ↓
              </a>
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {(["operator", "event"] as const).map((authority) => {
                const entry = authority === "event" && selectedVenue;
                const rules = entry
                  ? [entry]
                  : selected.matched.filter(
                      (rule) => rule.authority === authority,
                    );
                return (
                  <div
                    key={authority}
                    className="space-y-3 rounded-xl border border-edge bg-surface p-3"
                  >
                    <h5 className="font-semibold">{copy[authority]}</h5>
                    {entry && (
                      <p className="text-sm font-semibold text-ink-muted">
                        {copy.entryOnly}
                      </p>
                    )}
                    {rules.map((rule) => (
                      <Source key={rule.quote} rule={rule} copy={copy} />
                    ))}
                    {!rules.length && (
                      <p className="text-sm text-ink-muted">{copy.missing}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CityGlobe>
      <table className="mt-5 block w-full table-fixed border-separate border-spacing-0 text-start sm:table">
        <caption className="sr-only">{copy[topic]}</caption>
        <thead className="sr-only sm:not-sr-only sm:table-header-group">
          <tr className="text-start text-sm">
            <th
              scope="col"
              className="w-1/5 border-b-2 border-edge px-2 py-3 text-start"
            >
              {copy.city}
            </th>
            <th
              scope="col"
              className="border-b-2 border-edge px-3 py-3 text-start"
            >
              {copy.operator}
            </th>
            <th
              scope="col"
              className="border-b-2 border-edge px-3 py-3 text-start"
            >
              {copy.event}
            </th>
          </tr>
        </thead>
        {visible.map(({ city, matched, category }) => {
          const venueContext = entryContext(city, topic, matched);
          const other = city.rules.filter(
            (rule) => !rule.topics.includes(topic) && rule !== venueContext,
          );
          return (
            <tbody
              key={city.id}
              id={`practice-city-${city.id}`}
              data-city={city.id}
              data-metro-category={category}
              className="block scroll-mt-24 border-b border-edge py-4 sm:table-row-group"
            >
              <tr className="block align-top sm:table-row">
                <th
                  scope="row"
                  className="block px-2 pb-2 text-start font-semibold sm:table-cell sm:pt-4"
                >
                  {city.name}
                  {/* biome-ignore lint/a11y/useValidAnchor: This link navigates to the globe section and selects the corresponding city. */}
                  <a
                    className="text-link mt-1 block w-fit text-xs font-normal"
                    href="#practice-globe"
                    onClick={() => {
                      setSelectedId(city.id);
                      setTableVisit((value) => value + 1);
                    }}
                  >
                    {copy.globeOnMap}
                    <span className="sr-only"> · {city.name}</span>
                  </a>
                </th>
                {(["operator", "event"] as const).map((authority) => {
                  let answers = matched.filter(
                    (rule) => rule.authority === authority,
                  );
                  const venueOnly = authority === "event" && venueContext;
                  if (venueOnly) answers = [venueOnly];
                  if (
                    topic === "metro" &&
                    category === "network" &&
                    authority === "operator"
                  )
                    answers = answers.slice(0, 1);
                  return (
                    <td
                      key={authority}
                      data-authority={authority}
                      className="block px-2 py-2 text-sm sm:table-cell sm:px-3 sm:pt-4"
                    >
                      <span className="mb-1 block text-xs font-semibold text-ink-muted sm:hidden">
                        {copy[authority]}
                      </span>
                      {answers.length ? (
                        answers.map((rule) => (
                          <div
                            key={rule.quote}
                            className={`mb-2 border-s-[3px] ps-3 last:mb-0 ${borders[rule.metroEvidence === "general" || rule.metroEvidence === "network" || rule.metroEvidence === "archive" ? rule.metroEvidence : rule.status]}`}
                          >
                            <p className="font-semibold">
                              {venueOnly
                                ? copy.entryOnly
                                : copy[rule.metroEvidence ?? rule.status]}{" "}
                              <span className="font-normal text-ink-muted">
                                · {rule.actor}
                              </span>
                            </p>
                            <p className="mt-1 leading-relaxed">
                              {rule.summary}
                            </p>
                          </div>
                        ))
                      ) : (
                        <span className="text-ink-muted">{copy.missing}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
              <tr className="block sm:table-row">
                <td
                  colSpan={3}
                  className="block px-2 sm:table-cell sm:border-b sm:border-edge sm:pb-3"
                >
                  <details className="group mt-1">
                    <summary className="w-fit cursor-pointer py-1 text-sm font-semibold text-brand underline underline-offset-4">
                      {copy.evidence}
                      <span className="sr-only"> · {city.name}</span>
                    </summary>
                    <div className="mt-2 space-y-4 rounded-xl border border-edge bg-surface p-4">
                      {matched.map((rule) => (
                        <Source key={rule.quote} rule={rule} copy={copy} />
                      ))}
                      {venueContext && (
                        <div>
                          <h3 className="mb-2 font-semibold">
                            {copy.entryOnly}
                          </h3>
                          <Source rule={venueContext} copy={copy} />
                        </div>
                      )}
                      {other.length > 0 && (
                        <div className="space-y-4">
                          <h3 className="font-semibold">{copy.other}</h3>
                          {other.map((rule) => (
                            <Source key={rule.quote} rule={rule} copy={copy} />
                          ))}
                        </div>
                      )}
                      {city.venue && (
                        <a
                          className="text-link block text-sm"
                          href={city.venue}
                        >
                          {copy.venue} ↗
                        </a>
                      )}
                      {city.context && (
                        <details className="border-t border-edge pt-2">
                          <summary className="w-fit cursor-pointer text-sm font-medium">
                            {copy.context}
                          </summary>
                          {city.context}
                        </details>
                      )}
                    </div>
                  </details>
                </td>
              </tr>
            </tbody>
          );
        })}
      </table>
    </div>
  );
}
