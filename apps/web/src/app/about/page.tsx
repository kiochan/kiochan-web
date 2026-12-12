import { Localized } from "@/components/language-provider";
import { SectionIntro } from "@/components/section-intro";
import { ArrowIcon, ContactInvitation } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { MaterialIcon } from "@/components/ui/material-icon";
import { about, profile, publicSections } from "@/content/site";
import { pageMetadata, pageNode, personId, publicUrl } from "@/lib/seo";

export const metadata = pageMetadata(publicSections.about);
export default function AboutPage() {
  return (
    <>
      <StructuredData
        nodes={[
          {
            ...pageNode(publicSections.about, "ProfilePage"),
            mainEntity: { "@id": personId },
          },
          {
            "@type": "Person",
            "@id": personId,
            name: profile.name,
            url: publicUrl(publicSections.about.path),
            description: about.introduction,
            sameAs: [profile.github, profile.linkedin],
          },
        ]}
      />
      <section id="kiochan" className="site-container page-space">
        <SectionIntro
          section="about"
          title={
            <>
              <Localized text="Hello, I’m Kiochan" />
              <span className="text-brand">.</span>
            </>
          }
        >
          <div className="article-copy mt-4 max-w-3xl">
            <p>
              <Localized text={about.introduction} />
            </p>
            <p>
              <Localized text={about.perspective} />
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-brand">
            <a href={profile.github} className="text-link">
              <Localized text="Find me on GitHub" />{" "}
              <MaterialIcon
                name="north_east"
                className="inline-block size-4 align-[-0.15em]"
              />
            </a>
            <a href={profile.linkedin} className="text-link">
              <Localized text="Connect on LinkedIn" />{" "}
              <MaterialIcon
                name="north_east"
                className="inline-block size-4 align-[-0.15em]"
              />
            </a>
          </div>
        </SectionIntro>
        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          <Localized text="Grounded in public code" />
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {about.skills.map((skill) => (
            <section
              key={skill.title}
              className="surface-panel panel-link flex flex-col p-5 sm:p-7"
            >
              <h3 className="text-xl font-semibold">
                <Localized text={skill.title} />
              </h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-ink-muted">
                <Localized text={skill.text} />
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology">
                {skill.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md bg-surface-muted px-2.5 py-1 text-xs text-ink-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={skill.url}
                className="mt-6 inline-flex items-center gap-3 text-sm text-brand text-link"
              >
                <Localized text="View the code" /> · {skill.evidence}{" "}
                <ArrowIcon diagonal />
              </a>
            </section>
          ))}
        </div>
        <aside className="mt-10 max-w-3xl border-t border-edge pt-7">
          <h2 className="text-sm font-medium">
            <Localized text="Origins & attribution" />
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink-muted">
            <Localized text={about.attribution} />
          </p>
          <a
            href={about.attributionUrl}
            className="mt-4 inline-block text-sm text-brand text-link"
          >
            Lattice Generator{" "}
            <MaterialIcon
              name="north_east"
              className="inline-block size-4 align-[-0.15em]"
            />
          </a>
        </aside>
      </section>
      <ContactInvitation />
    </>
  );
}
