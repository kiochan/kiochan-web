import { Localized } from "@/components/language-provider";
import { ArrowIcon } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { micopi } from "@/content/site";

export function MiCoPiProfile() {
  return (
    <article className="mx-auto max-w-3xl py-5 sm:py-12">
      <header>
        <p className="text-sm font-medium tracking-wide text-brand" lang="en">
          {micopi.fullName}
        </p>
        <h1 className="page-title mt-3">
          <Localized text={micopi.searchTitle} />
        </h1>
      </header>
      <div className="mt-7 max-w-2xl space-y-5 text-pretty leading-8 text-ink-muted sm:text-lg sm:leading-8">
        {micopi.philosophy.map((text) => (
          <p key={text}>
            <Localized text={text} />
          </p>
        ))}
      </div>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button asChild>
          <a href={micopi.website}>
            <Localized text="Official website" /> <ArrowIcon diagonal />
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={micopi.repository}>
            GitHub <ArrowIcon diagonal />
          </a>
        </Button>
      </div>
    </article>
  );
}
