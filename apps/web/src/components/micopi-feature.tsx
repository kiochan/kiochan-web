import Image from "next/image";
import { micopi } from "@/content/site";
import { Localized } from "./language-provider";
import { ArrowIcon } from "./site-shell";
import { Button } from "./ui/button";

export function MiCoPiFeature() {
  return (
    <article className="surface-panel grid items-center gap-6 overflow-hidden p-5 sm:p-8 min-[53rem]:grid-cols-[1fr_1.05fr] lg:gap-10">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">
            <Localized text="Selected project" />
          </p>
          <span className="rounded-full bg-surface-muted px-3 py-1.5 text-xs text-ink-muted">
            <Localized text={micopi.status} />
          </span>
        </div>
        <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
          <a href={micopi.website} className="text-link">
            {micopi.name}
          </a>
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-ink-muted">
          <Localized text={micopi.summary} />
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <a href={micopi.website}>
              <Localized text="Visit website" /> <ArrowIcon diagonal />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={micopi.repository}>
              GitHub <ArrowIcon diagonal />
            </a>
          </Button>
        </div>
      </div>
      <a
        href={micopi.website}
        className="group relative block overflow-hidden rounded-xl border border-edge bg-(--kio-micopi-paper) p-3 lg:p-5"
      >
        <Image
          src={micopi.screenshot.url}
          alt={micopi.screenshotAlt}
          loading="eager"
          width={micopi.screenshot.width}
          height={micopi.screenshot.height}
          unoptimized
          className="w-full rounded-md shadow-lg motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]"
        />
      </a>
    </article>
  );
}
