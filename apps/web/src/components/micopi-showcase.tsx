import Image from "next/image";
import { Localized } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { micopi } from "@/content/site";
import { downloadUrl, type PublishedRelease } from "@/lib/releases/server";

export function MiCoPiShowcase({ releases }: { releases: PublishedRelease[] }) {
  const primaryRelease =
    releases.find((release) => release.channel === "prod") ?? releases[0];
  const windowsZip = primaryRelease?.metadata.downloads.find(
    (file) => file.id === "windows-x64",
  );

  return (
    <article>
      <header className="surface-panel grid items-center gap-7 p-5 sm:p-8 min-[53rem]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <h1>
            <span className="eyebrow block text-brand">{micopi.name}</span>{" "}
            <span className="detail-title mt-3 block">
              <Localized text={micopi.tagline} />
            </span>
          </h1>
          <p className="page-summary">
            <Localized text={micopi.summary} />
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {primaryRelease && windowsZip ? (
              <Button asChild>
                <a href={downloadUrl(primaryRelease, windowsZip)}>
                  <Localized
                    text={
                      primaryRelease.channel === "prod"
                        ? "Download for Windows"
                        : "Download development build"
                    }
                  />
                </a>
              </Button>
            ) : (
              <Button asChild>
                <a href="#releases">
                  <Localized text="Release notes & downloads" />
                </a>
              </Button>
            )}
            <Button asChild variant="outline">
              <a href={micopi.website}>
                <Localized text="MiCoPi on Esora" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={micopi.repository}>
                <Localized text="Source on GitHub" />
              </a>
            </Button>
          </div>
          <p className="mt-5 text-sm text-ink-muted">
            <Localized text={micopi.compatibility} />
          </p>
        </div>
        <Image
          src={micopi.screenshot.url}
          alt={micopi.screenshotAlt}
          width={micopi.screenshot.width}
          height={micopi.screenshot.height}
          unoptimized
          fetchPriority="high"
          loading="eager"
          className="h-auto w-full rounded-xl border border-edge shadow-lg"
        />
      </header>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {micopi.features.map((feature) => (
          <section key={feature.title} className="surface-panel p-5 sm:p-6">
            <h2 className="text-xl font-semibold">
              <Localized text={feature.title} />
            </h2>
            <p className="mt-3 leading-7 text-ink-muted">
              <Localized text={feature.text} />
            </p>
          </section>
        ))}
      </div>
      <section className="surface-panel mt-5 p-5 sm:p-6">
        <h2 className="text-xl font-semibold">
          <Localized text="Get started" />
        </h2>
        <p className="mt-3 leading-7 text-ink-muted">
          <Localized text={micopi.setup} />
        </p>
        <a
          className="mt-4 inline-block font-medium text-(--kio-micopi-accent) text-link"
          href={micopi.guide}
        >
          <Localized text="Read the user guide" />
        </a>
      </section>
    </article>
  );
}
