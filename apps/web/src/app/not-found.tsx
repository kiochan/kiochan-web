import { Localized } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { PageBreadcrumbs } from "@/components/page-breadcrumbs";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="site-container page-space">
      <PageBreadcrumbs current="Page not found" />
      <p className="eyebrow">
        <Localized text="404 / A wrong turn" />
      </p>
      <h1 className="page-title mt-4">
        <Localized text="Nothing here. Plenty to explore." />{" "}
      </h1>
      <p className="page-summary">
        <Localized text="This page may have moved, or the address may be incomplete. Find your way back to the projects and experiments." />{" "}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <PageLink href="/">
            <Localized text="Back home" />
          </PageLink>
        </Button>
        <Button asChild variant="outline">
          <PageLink href="/projects">
            <Localized text="Explore projects" />
          </PageLink>
        </Button>
      </div>
    </section>
  );
}
