import { Localized } from "@/components/language-provider";
import { SectionIntro } from "@/components/section-intro";
import { ArrowIcon } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import { profile, publicSections } from "@/content/site";
import { pageMetadata, pageNode, personId } from "@/lib/seo";

export const metadata = pageMetadata(publicSections.contact);
export default function ContactPage() {
  return (
    <section className="site-container page-space">
      <StructuredData
        nodes={[
          {
            ...pageNode(publicSections.contact, "ContactPage"),
            about: { "@id": personId },
          },
        ]}
      />
      <SectionIntro
        section="contact"
        title={
          <>
            <Localized text="Good things start" /> <br />
            <Localized text="with a conversation" />
            <span className="text-brand">.</span>
          </>
        }
      >
        <p className="page-summary">
          <Localized text="Have a question, spotted a bug, or want to share an idea? You can find me on GitHub or LinkedIn. For something project-specific, its issue tracker is the best place to start." />{" "}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild className="h-11 gap-5 px-5">
            <a href={profile.github}>
              <Localized text="Kiochan on GitHub" /> <ArrowIcon diagonal />
            </a>
          </Button>
          <Button asChild variant="outline" className="h-11 gap-5 px-5">
            <a href={profile.linkedin}>
              <Localized text="Connect on LinkedIn" /> <ArrowIcon diagonal />
            </a>
          </Button>
        </div>
      </SectionIntro>
      <div className="mt-12 grid items-center gap-7 border-t border-edge pt-8 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold">
            <Localized text="Start with a project." />
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-7 text-ink-muted">
            <Localized text="A little context makes it easier to have a useful conversation. Include the project, what you tried, and what you expected." />{" "}
          </p>
        </div>
        <div>
          <a
            href={`${profile.source}/issues`}
            className="surface-panel panel-link group flex items-center justify-between gap-6 p-5 sm:p-7"
          >
            <div>
              <h3 className="font-medium group-hover:text-brand">
                <Localized text="Website issues" />
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                <Localized text="Questions, ideas, and issue reports" />{" "}
              </p>
            </div>
            <ArrowIcon diagonal className="text-brand" />
          </a>
        </div>
      </div>
    </section>
  );
}
