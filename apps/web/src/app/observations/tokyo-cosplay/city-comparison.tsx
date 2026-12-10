"use client";

import { type ReactNode, useEffect, useState } from "react";
import {
  type ComparisonTopic,
  comparisonTopics,
  type MetroEvidenceKind,
  type MetroReview,
  type MetroScope,
  type MetroVerdict,
  metroEvidenceKinds,
  metroVerdicts,
  type PracticeRule,
} from "@/content/site";
import { updatePageQuery, usePageQuery } from "@/lib/page-query";
import {
  type Centre,
  CityGlobe,
  type GlobeCopy as Copy,
  type GlobePoint,
} from "./city-globe";

type Rule = Omit<PracticeRule, "summary" | "source"> & {
  summary: string;
  href: string;
  archivedHref?: string;
  sourceLabel: string;
  sourceNote?: string;
};
export type ComparisonCity = {
  id: string;
  center: Centre;
  name: string;
  review?: Omit<MetroReview, "source"> & {
    source: { href: string; label: string };
  };
  rules: Rule[];
  context: ReactNode;
  venue?: string;
};

const eastAsia: Centre = [87, 36];
const americas: Centre = [-52, 18];
type Ruling = Rule & { status: MetroVerdict };
function getRuling(city: ComparisonCity, scope: MetroScope) {
  return city.rules.find(
    (rule): rule is Ruling =>
      rule.authority === "operator" &&
      rule.topics.includes("metro") &&
      rule.metroScope === scope &&
      rule.status !== "guide",
  );
}
function currentRules(matched: Rule[], scope?: MetroScope) {
  return scope
    ? matched.filter(
        (rule) => rule.authority === "event" || rule.metroScope === scope,
      )
    : matched;
}
type CityRow = {
  city: ComparisonCity;
  matched: Rule[];
  category: MetroEvidenceKind | undefined;
  ruling: Ruling | undefined;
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
        · {rule.sourceNote ?? rule.actor}
        {!rule.sourceNote &&
          rule.metroEvidence &&
          rule.metroEvidence !== "network" && (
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
        {rule.sourceLabel}
      </a>
      {rule.archivedHref && (
        <a className="text-link ms-3 text-sm" href={rule.archivedHref}>
          {copy.sourceArchive}
        </a>
      )}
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
  const query = usePageQuery();
  const topic =
    comparisonTopics.find((key) => key === query.get("topic")) ?? "metro";
  const scope = query.get("scope") === "occasion" ? "occasion" : "ordinary";
  const verdict =
    metroVerdicts.find((key) => key === query.get("verdict")) ?? "allCities";
  const selectedId = query.get("city") ?? "";
  const setSelectedId = (city: string) => updatePageQuery({ city });
  const [tableVisit, setTableVisit] = useState(0);
  useEffect(() => {
    function revealSource() {
      const hash = window.location.hash.slice(1);
      const target = document.getElementById(hash);
      if (!target) return;
      if (hash === "metro-review-notes" || hash === "metro-city-archive") {
        if (target instanceof HTMLDetailsElement) target.open = true;
      } else if (hash.startsWith("practice-city-")) {
        const archive = target.closest("details");
        if (archive) archive.open = true;
        const evidence = target.querySelector("details");
        if (evidence) evidence.open = true;
      } else return;
      target.scrollIntoView();
    }
    revealSource();
    window.addEventListener("hashchange", revealSource);
    return () => window.removeEventListener("hashchange", revealSource);
  }, []);
  const metro = topic === "metro";
  const rows = cities.map((city) => {
    const matched = city.rules.filter((rule) => rule.topics.includes(topic));
    const category = metroEvidenceKinds.find((kind) =>
      city.rules.some(
        (rule) => rule.authority === "operator" && rule.metroEvidence === kind,
      ),
    );
    const ruling = getRuling(city, scope);
    return { city, matched, category, ruling };
  });
  const eligible = rows.filter((row) =>
    metro ? row.ruling : row.matched.length,
  );
  const visible = eligible.filter(
    (row) =>
      !metro || verdict === "allCities" || row.ruling?.status === verdict,
  );
  const points: GlobePoint[] = visible.map(({ city, ruling }) => ({
    id: city.id,
    name: city.name,
    center: city.center,
    kind: metro && ruling ? ruling.status : "globeDocumented",
  }));
  const selected = visible.find(({ city }) => city.id === selectedId);
  const selectedRules = selected
    ? currentRules(selected.matched, metro ? scope : undefined)
    : [];
  const selectedVenue =
    selected && entryContext(selected.city, topic, selectedRules);
  const ordinaryCount = cities.filter((city) =>
    getRuling(city, "ordinary"),
  ).length;
  const occasionCount = cities.filter((city) =>
    getRuling(city, "occasion"),
  ).length;
  const noMetro = rows.filter((row) => row.category === "network").length;
  const unknown = cities.filter(
    (city) =>
      !getRuling(city, "ordinary") &&
      !city.rules.some((rule) => rule.metroEvidence === "network"),
  ).length;
  const reviews = cities.filter((city) => city.review);
  const locate = (city: ComparisonCity) => {
    setSelectedId(city.id);
    setTableVisit((value) => value + 1);
  };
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
          onChange={(event) => {
            updatePageQuery({
              topic: event.target.value === "metro" ? null : event.target.value,
              city: null,
              verdict: null,
            });
          }}
        >
          {comparisonTopics.map((key) => (
            <option key={key} value={key}>
              {copy[key]}
            </option>
          ))}
        </select>
      </div>
      <CityGlobe
        key={tableVisit}
        points={points}
        selected={points.find((point) => point.id === selectedId)}
        onSelect={setSelectedId}
        copy={copy}
        metro={metro}
        recommendedCentre={
          metro ? (scope === "ordinary" ? eastAsia : americas) : undefined
        }
        filters={
          metro && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {(["ordinary", "occasion"] as const).map((key) => (
                  <button
                    type="button"
                    key={key}
                    aria-pressed={scope === key}
                    className="rounded-lg border border-edge px-3 py-1.5 text-sm font-semibold aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
                    onClick={() => {
                      updatePageQuery({
                        scope: key === "ordinary" ? null : key,
                        city: null,
                        verdict: null,
                      });
                    }}
                  >
                    {copy[key]} ·{" "}
                    {key === "ordinary" ? ordinaryCount : occasionCount}
                  </button>
                ))}
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">
                {copy.rulingMethod}
              </p>
              {/* biome-ignore lint/a11y/useValidAnchor: Navigate to the city archive and open its native disclosure. */}
              <a
                className="text-link text-sm"
                href="#metro-city-archive"
                onClick={() => {
                  const review = document.querySelector<HTMLDetailsElement>(
                    "#metro-city-archive",
                  );
                  if (review) review.open = true;
                }}
              >
                {copy.ordinary} · {copy.unresolved} {unknown} · {copy.network}{" "}
                {noMetro} ↓
              </a>
            </div>
          )
        }
        verdict={verdict}
        onVerdict={(value) => {
          updatePageQuery({
            verdict: value === "allCities" ? null : value,
            city: null,
          });
        }}
        allPoints={eligible.map(({ city, ruling }) => ({
          id: city.id,
          name: city.name,
          sourceNote: metro ? ruling?.sourceNote : undefined,
          kind: metro && ruling ? ruling.status : "globeDocumented",
        }))}
      >
        {selected && (
          <div
            key={selected.city.id}
            className="border-t border-edge bg-surface-muted p-4 sm:px-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-xl font-semibold">
                {selected.city.name}
                {metro && selected.ruling && (
                  <span className="ms-2 text-sm font-medium">
                    {copy[selected.ruling.status]} · {copy[scope]}
                    <small className="mt-1 block text-xs font-normal text-ink-muted">
                      {selected.ruling.sourceNote}
                    </small>
                  </span>
                )}
              </h4>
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
                  : selectedRules.filter(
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
      <CityTable
        rows={visible}
        topic={topic}
        scope={metro ? scope : undefined}
        copy={copy}
        locate={locate}
      />
      {metro && (
        <>
          <details
            id="metro-review-notes"
            className="my-3 scroll-mt-24 rounded-xl border border-edge bg-surface p-4"
          >
            <summary className="cursor-pointer font-semibold">
              {copy.review25} · {reviews.length}
            </summary>
            <p className="my-3 text-sm text-ink-muted">{copy.reviewNotes}</p>
            <ul className="grid gap-3 md:grid-cols-2">
              {reviews.map(
                ({ id, name, review, rules }) =>
                  review && (
                    <li
                      key={id}
                      className="min-w-0 border-t border-edge pt-2 text-sm"
                    >
                      <strong>{name}</strong> ·{" "}
                      {
                        copy[
                          rules.some((rule) => rule.metroScope === "occasion")
                            ? "occasion"
                            : "unresolved"
                        ]
                      }
                      <p className="my-1 text-xs text-ink-muted">
                        {copy.reviewTerms} ·{" "}
                        <bdi lang={review.language} translate="no">
                          {review.terms}
                        </bdi>
                      </p>
                      {rules
                        .filter((rule) => rule.href === review.source.href)
                        .slice(0, 1)
                        .map((rule) => (
                          <blockquote
                            key={rule.quote}
                            lang={rule.language}
                            translate="no"
                            dir="auto"
                            className="my-2 border-s-2 border-edge ps-3 leading-relaxed"
                          >
                            {rule.quote}
                          </blockquote>
                        ))}
                      <a className="text-link" href={review.source.href}>
                        {review.source.label}
                      </a>
                      {review.extra && (
                        <p className="mt-1">
                          {copy[review.extra[2]]} ·{" "}
                          <a className="text-link" href={review.extra[1]}>
                            {review.extra[0]}
                          </a>
                        </p>
                      )}
                    </li>
                  ),
              )}
            </ul>
          </details>
          <details
            id="metro-city-archive"
            className="scroll-mt-24 rounded-xl border border-edge bg-surface p-4"
          >
            <summary className="cursor-pointer font-semibold">
              {copy.archiveList} · {rows.length - visible.length}
            </summary>
            <CityTable
              rows={rows.filter(
                (row) => !points.some((point) => point.id === row.city.id),
              )}
              topic={topic}
              copy={copy}
            />
          </details>
        </>
      )}
    </div>
  );
}

function CityTable({
  rows,
  topic,
  scope,
  copy,
  locate,
}: {
  rows: CityRow[];
  topic: ComparisonTopic;
  scope?: MetroScope;
  copy: Copy;
  locate?: (city: ComparisonCity) => void;
}) {
  return (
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
      {rows.map(({ city, matched: allMatches, category, ruling }) => {
        const matched = currentRules(allMatches, scope);
        const venueContext = entryContext(city, topic, matched);
        const other = city.rules.filter(
          (rule) => !matched.includes(rule) && rule !== venueContext,
        );
        return (
          <tbody
            key={city.id}
            id={`practice-city-${city.id}`}
            data-city={city.id}
            data-metro-category={category}
            data-ruling={scope ? ruling?.status : undefined}
            className="block scroll-mt-24 border-b border-edge py-4 sm:table-row-group"
          >
            <tr className="block align-top sm:table-row">
              <th
                scope="row"
                className="block px-2 pb-2 text-start font-semibold sm:table-cell sm:pt-4"
              >
                {locate ? (
                  <>
                    {/* biome-ignore lint/a11y/useValidAnchor: Select the city while navigating to the globe. */}
                    <a
                      className="text-link"
                      href="#practice-globe"
                      title={copy.globeOnMap}
                      onClick={() => locate(city)}
                    >
                      {city.name}
                      <span className="sr-only"> · {copy.globeOnMap}</span>
                    </a>
                  </>
                ) : (
                  city.name
                )}
                {scope && ruling && (
                  <span className="mt-1 block text-xs font-medium text-ink-muted">
                    {copy[ruling.status]}
                    <small className="mt-1 block text-xs font-normal">
                      {ruling.sourceNote}
                    </small>
                  </span>
                )}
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
                          <p className="mt-1 leading-relaxed">{rule.summary}</p>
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
                  <summary className="w-fit cursor-pointer rounded-md px-2 py-1 text-sm font-medium text-ink-muted hover:bg-surface-muted hover:text-ink">
                    {copy.evidence}
                    <span className="sr-only"> · {city.name}</span>
                  </summary>
                  <div className="mt-2 space-y-4 rounded-xl border border-edge bg-surface p-4">
                    {matched.map((rule) => (
                      <Source key={rule.quote} rule={rule} copy={copy} />
                    ))}
                    {venueContext && (
                      <div>
                        <h3 className="mb-2 font-semibold">{copy.entryOnly}</h3>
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
                    {city.venue &&
                      !city.rules.some((rule) => rule.href === city.venue) && (
                        <a
                          className="text-link block text-sm"
                          href={city.venue}
                        >
                          {copy.venue}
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
  );
}
