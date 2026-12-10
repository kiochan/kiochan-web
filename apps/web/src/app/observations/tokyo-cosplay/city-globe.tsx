"use client";

import { geoDistance, geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { type ReactNode, useId, useMemo, useRef, useState } from "react";
import {
  type comparisonLabels,
  type MetroVerdict,
  metroVerdicts,
} from "@/content/site";
import land from "./globe-land.json";

export type GlobeCopy = { [K in keyof typeof comparisonLabels]: string };
export type Centre = readonly [number, number];
type Evidence = MetroVerdict | "globeDocumented";
export type GlobePoint = {
  id: string;
  name: string;
  center: Centre;
  kind: Evidence;
  sourceNote?: string;
};

const initialCentre: Centre = [32, 24];
const graticule = geoGraticule10();
const continents = {
  type: "MultiPolygon" as const,
  coordinates: land.coordinates,
};
const colours: Record<Evidence, string> = {
  allow: "var(--kio-tone-warmth)",
  limit: "var(--kio-tone-concern)",
  bar: "var(--kio-tone-hostility)",
  globeDocumented: "var(--kio-tone-factual)",
};

function moved(longitude: number, latitude: number): Centre {
  return [
    ((((longitude + 540) % 360) + 360) % 360) - 180,
    Math.max(-85, Math.min(85, latitude)),
  ];
}

export function CityGlobe({
  points,
  allPoints,
  filters,
  metro,
  verdict,
  onVerdict,
  recommendedCentre,
  selected,
  onSelect,
  copy,
  children,
}: {
  points: GlobePoint[];
  allPoints: Pick<GlobePoint, "id" | "name" | "kind" | "sourceNote">[];
  filters: ReactNode;
  metro: boolean;
  verdict: MetroVerdict | "allCities";
  onVerdict: (value: MetroVerdict | "allCities") => void;
  recommendedCentre?: Centre;
  selected: GlobePoint | undefined;
  onSelect: (id: string) => void;
  copy: GlobeCopy;
  children: ReactNode;
}) {
  const gradient = useId();
  const origin = selected?.center ?? recommendedCentre ?? initialCentre;
  const [pan, setPan] = useState<{ origin: Centre; center: Centre }>();
  const [zoom, setZoom] = useState(1);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    start: Centre;
    degrees: number;
  } | null>(null);
  const [lon, lat] = pan?.origin === origin ? pan.center : origin;
  const projection = useMemo(
    () =>
      geoOrthographic()
        .rotate([-lon, -lat])
        .translate([200, 150])
        .scale(134 * zoom)
        .precision(0.55),
    [lon, lat, zoom],
  );
  const paths = useMemo(() => {
    const path = geoPath(projection);
    return { land: path(continents) ?? "", grid: path(graticule) ?? "" };
  }, [projection]);
  const projected = points.flatMap((point) => {
    const coord: [number, number] = [...point.center];
    if (geoDistance([lon, lat], coord) >= Math.PI / 2) return [];
    const xy = projection(coord);
    if (!xy || xy[0] < 2 || xy[0] > 398 || xy[1] < 2 || xy[1] > 298) return [];
    return [{ point, x: xy[0], y: xy[1] }];
  });
  const labels = metro
    ? [true, false].flatMap((left) => {
        const side = projected
          .filter(({ x }) => x < 200 === left)
          .sort((a, b) => a.y - b.y);
        let lastY = -8;
        return side.map((pin, index) => {
          const row = Math.max(
            lastY + 19,
            Math.min(pin.y, 289 - (side.length - index - 1) * 19),
          );
          lastY = row;
          return { ...pin, left, row };
        });
      })
    : [];
  const controls = [
    {
      label: copy.globeWest,
      symbol: "←",
      action: () => setPan({ origin, center: moved(lon - 40, lat) }),
    },
    {
      label: copy.globeEast,
      symbol: "→",
      action: () => setPan({ origin, center: moved(lon + 40, lat) }),
    },
    {
      label: copy.globeOut,
      symbol: "−",
      disabled: zoom <= 1,
      action: () => setZoom(Math.max(1, zoom / 1.7)),
    },
    {
      label: copy.globeIn,
      symbol: "+",
      disabled: zoom >= 10,
      action: () => setZoom(Math.min(10, zoom * 1.7)),
    },
    {
      label: copy.globeReset,
      symbol: "↺",
      action: () => {
        setPan(undefined);
        setZoom(1);
        onSelect("");
      },
    },
  ];
  return (
    <section
      id="practice-globe"
      aria-labelledby="practice-globe-heading"
      className="my-5 scroll-mt-24 overflow-hidden rounded-2xl border border-edge bg-surface"
    >
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 pt-4 sm:px-6 sm:pt-5">
        <h3
          id="practice-globe-heading"
          className="text-xl font-semibold tracking-tight"
        >
          {copy.globeTitle}
        </h3>
        <p className="text-sm text-ink-muted">
          {copy.globeCoverage}{" "}
          <strong className="ms-1 text-lg tabular-nums text-ink">
            {points.length}
          </strong>
        </p>
      </header>
      {filters && <div className="px-4 pt-3 sm:px-6">{filters}</div>}
      <div className="grid items-start gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="overflow-hidden rounded-xl border border-edge bg-surface-muted">
          <div
            className="relative aspect-[4/3] overflow-hidden"
            style={{
              backgroundImage:
                "radial-gradient(var(--kio-color-border) 1px, transparent 1px)",
              backgroundSize: "13px 13px",
            }}
          >
            <svg
              viewBox="0 0 400 300"
              role="img"
              aria-label={copy.globeTitle}
              className="block h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
              onPointerDown={(event) => {
                if (!event.isPrimary || event.button !== 0) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                drag.current = {
                  id: event.pointerId,
                  x: event.clientX,
                  y: event.clientY,
                  start: [lon, lat],
                  degrees:
                    164 /
                    (zoom * event.currentTarget.getBoundingClientRect().width),
                };
              }}
              onPointerMove={(event) => {
                const gesture = drag.current;
                if (gesture?.id !== event.pointerId) return;
                setPan({
                  origin,
                  center: moved(
                    gesture.start[0] -
                      (event.clientX - gesture.x) * gesture.degrees,
                    gesture.start[1] +
                      (event.clientY - gesture.y) * gesture.degrees,
                  ),
                });
              }}
              onLostPointerCapture={() => {
                drag.current = null;
              }}
            >
              <title>{copy.globeTitle}</title>
              <defs>
                <radialGradient id={gradient} cx="34%" cy="28%" r="80%">
                  <stop stopColor="var(--kio-color-surface)" />
                  <stop offset="1" stopColor="var(--kio-color-border)" />
                </radialGradient>
              </defs>
              <circle
                cx="200"
                cy="150"
                r={134 * zoom}
                fill={`url(#${gradient})`}
                stroke="var(--kio-color-text-muted)"
                strokeWidth=".8"
              />
              <path
                d={paths.land}
                fill="color-mix(in srgb, var(--kio-color-brand) 47%, var(--kio-color-surface))"
                stroke="var(--kio-color-brand)"
                strokeWidth=".5"
              />
              <path
                d={paths.grid}
                fill="none"
                stroke="var(--kio-color-text-muted)"
                strokeOpacity=".34"
                strokeWidth=".5"
              />
              {labels.map(({ point, x, y, left, row }) => (
                <path
                  key={point.id}
                  d={`M${x},${y} L${left ? 72 : 328},${row} H${left ? 9 : 391}`}
                  stroke={colours[point.kind]}
                  strokeWidth=".8"
                  fill="none"
                  pointerEvents="none"
                />
              ))}
            </svg>
            {labels.map(({ point, left, row }) => (
              <button
                type="button"
                key={point.id}
                title={`${point.name} · ${copy[point.kind]}`}
                aria-pressed={selected?.id === point.id}
                style={{
                  top: `${row / 3}%`,
                  [left ? "left" : "right"]: "1.5%",
                  borderInlineStartColor: colours[point.kind],
                }}
                className="absolute -translate-y-1/2 rounded-sm border-s-2 bg-surface px-1 text-[clamp(0.625rem,1.3vw,0.8125rem)] font-semibold leading-tight text-ink shadow-sm hover:bg-surface-muted aria-pressed:ring-1 aria-pressed:ring-ink-muted"
                onClick={() => {
                  setPan(undefined);
                  onSelect(point.id);
                }}
              >
                {point.name}
              </button>
            ))}
            {projected.map(({ point, x, y }) => {
              const active = selected?.id === point.id;
              return (
                <button
                  key={point.id}
                  type="button"
                  aria-label={`${point.name} · ${copy[point.kind]}`}
                  aria-pressed={active}
                  title={`${point.name} · ${copy[point.kind]}`}
                  style={{
                    left: `${x / 4}%`,
                    top: `${y / 3}%`,
                    zIndex: active ? 2 : undefined,
                  }}
                  className="group absolute grid size-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full focus-visible:z-10"
                  onClick={() => {
                    setPan(undefined);
                    onSelect(point.id);
                  }}
                >
                  <span
                    style={{ backgroundColor: colours[point.kind] }}
                    className="size-2.5 rounded-full border-[1.5px] border-surface shadow-sm outline outline-1 outline-ink-muted group-hover:scale-125 group-aria-pressed:size-3.5 group-aria-pressed:outline-2 group-aria-pressed:outline-ink"
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-full z-10 w-max max-w-36 rounded bg-ink px-2 py-1 text-xs font-semibold text-surface ${metro ? "hidden" : active ? "" : "hidden group-hover:block group-focus-visible:block"}`}
                  >
                    {point.name}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-edge bg-surface px-2 py-1.5">
            <div className="flex gap-0.5">
              {controls.map(({ label, symbol, disabled, action }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  title={label}
                  disabled={disabled}
                  onClick={action}
                  className="grid size-9 place-items-center rounded-md text-lg font-semibold hover:bg-surface-muted disabled:opacity-35"
                >
                  {symbol}
                </button>
              ))}
            </div>
            <a
              className="text-link text-xs"
              href="https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/"
            >
              Natural Earth · 1:110m
            </a>
          </div>
        </div>
        <div className="min-w-0">
          <label htmlFor="globe-city" className="block font-semibold">
            {copy.globeCity}
          </label>
          <select
            id="globe-city"
            className="my-2 w-full min-w-0 rounded-lg border border-edge bg-surface px-3 py-2.5"
            value={selected?.id ?? ""}
            onChange={(event) => {
              setPan(undefined);
              onSelect(event.target.value);
            }}
          >
            <option value="">{copy.globeCity}…</option>
            {points.map(({ id, name }) => (
              <option value={id} key={id}>
                {name}
              </option>
            ))}
          </select>
          <p className="text-sm leading-relaxed text-ink-muted">
            {points.length ? copy.globeHelp : copy.globeNoMatch}
          </p>
          {metro && (
            <ul className="my-3 divide-y divide-edge border-y border-edge text-sm">
              {metroVerdicts.map((kind) => {
                const located = allPoints.filter(
                  (point) => point.kind === kind,
                );
                return (
                  <li key={kind} className="py-2">
                    <button
                      type="button"
                      disabled={!located.length}
                      aria-pressed={verdict === kind}
                      onClick={() =>
                        onVerdict(verdict === kind ? "allCities" : kind)
                      }
                      className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-start font-semibold hover:bg-surface-muted aria-pressed:bg-surface-muted disabled:opacity-70"
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-5 place-items-center rounded-full border text-xs font-bold"
                        style={{
                          borderColor: colours[kind],
                          backgroundColor: `color-mix(in srgb, ${colours[kind]} 32%, var(--kio-color-surface))`,
                        }}
                      >
                        {kind === "allow" ? "✓" : kind === "limit" ? "!" : "×"}
                      </span>
                      {copy[kind]}
                      <strong className="ms-auto tabular-nums">
                        {located.length}
                      </strong>
                    </button>
                    {(verdict === "allCities" || verdict === kind) && (
                      <div className="mt-1 grid grid-cols-1 gap-1 ps-2 sm:grid-cols-2">
                        {located.map((point) => (
                          <button
                            type="button"
                            key={point.id}
                            aria-pressed={selected?.id === point.id}
                            className="cursor-pointer rounded-md px-2 py-1.5 text-start text-sm text-ink hover:bg-surface-muted hover:text-ink aria-pressed:bg-surface-muted aria-pressed:font-semibold aria-pressed:text-ink"
                            onClick={() => {
                              setPan(undefined);
                              onSelect(point.id);
                            }}
                          >
                            <span className="block font-medium">
                              {point.name}
                            </span>
                            <small className="block text-xs font-normal leading-snug text-ink-muted">
                              {point.sourceNote}
                            </small>
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          <p className="text-xs leading-relaxed text-ink-muted">
            {copy.globeNotes}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}
