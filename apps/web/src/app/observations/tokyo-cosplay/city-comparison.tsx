"use client";

import { type ReactNode, useState } from "react";
import {
  type ComparisonTopic,
  type comparisonLabels,
  comparisonTopics,
  type PracticeRule,
} from "@/content/site";

type Copy = { [K in keyof typeof comparisonLabels]: string };
type Rule = Omit<PracticeRule, "summary" | "source"> & {
  summary: string;
  href: string;
  sourceLabel: string;
};
export type ComparisonCity = {
  id: string;
  name: string;
  rules: Rule[];
  context: ReactNode;
  venue?: string;
};

const borders = {
  allow: "border-s-[var(--kio-tone-warmth)]",
  limit: "border-s-[var(--kio-tone-concern)]",
  bar: "border-s-[var(--kio-tone-hostility)]",
  guide: "border-s-[var(--kio-tone-factual)]",
};

function Source({ rule, copy }: { rule: Rule; copy: Copy }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-semibold text-ink-muted">
        {copy[rule.authority]} · {rule.actor}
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
  const rows = cities.map((city) => ({
    city,
    matched: city.rules.filter((rule) => rule.topics.includes(topic)),
  }));
  const covered = rows.filter((row) => row.matched.length);
  const remaining = rows.filter((row) => !row.matched.length);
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
      </div>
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
        {[...covered, ...(knownOnly ? [] : remaining)].map(
          ({ city, matched }) => {
            const other = city.rules.filter(
              (rule) => !rule.topics.includes(topic),
            );
            return (
              <tbody
                key={city.id}
                data-city={city.id}
                className="block border-b border-edge py-4 sm:table-row-group"
              >
                <tr className="block align-top sm:table-row">
                  <th
                    scope="row"
                    className="block px-2 pb-2 text-start font-semibold sm:table-cell sm:pt-4"
                  >
                    {city.name}
                  </th>
                  {(["operator", "event"] as const).map((authority) => {
                    const answers = matched.filter(
                      (rule) => rule.authority === authority,
                    );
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
                              className={`mb-2 border-s-[3px] ps-3 last:mb-0 ${borders[rule.status]}`}
                            >
                              <p className="font-semibold">
                                {copy[rule.status]}{" "}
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
                        {other.length > 0 && (
                          <div className="space-y-4">
                            <h3 className="font-semibold">{copy.other}</h3>
                            {other.map((rule) => (
                              <Source
                                key={rule.quote}
                                rule={rule}
                                copy={copy}
                              />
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
                        <details className="border-t border-edge pt-2">
                          <summary className="w-fit cursor-pointer text-sm font-medium">
                            {copy.context}
                          </summary>
                          {city.context}
                        </details>
                      </div>
                    </details>
                  </td>
                </tr>
              </tbody>
            );
          },
        )}
      </table>
    </div>
  );
}
