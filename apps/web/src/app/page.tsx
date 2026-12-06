import Link from "next/link";
import { FeaturedProject } from "@/components/featured-project";
import { HomeTerminal } from "@/components/home-terminal";
import { Localized } from "@/components/language-provider";
import { PixelCompanion } from "@/components/pixel-companion";
import { ArrowIcon } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { experiments } from "@/content/lab";
import { home, profile } from "@/content/site";
import { pageMetadata, personId, publicUrl, websiteId } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  description: profile.description,
});

export default function HomePage() {
  return (
    <div className="site-container personal-desktop">
      <StructuredData
        nodes={[
          {
            "@type": "WebSite",
            "@id": websiteId,
            url: publicUrl("/"),
            name: profile.name,
            description: profile.description,
            inLanguage: "en",
            publisher: { "@id": personId },
          },
        ]}
      />
      <section aria-labelledby="home-projects" className="desktop-welcome">
        <div className="desk-window welcome-window">
          <div className="window-bar">
            <span className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>home.md</span>
            <span className="window-extension">~/kiochan</span>
          </div>
          <div className="welcome-content">
            <p className="desk-label">
              <Localized text={home.label} />
            </p>
            <h1 id="home-projects">
              <Localized text={home.title} />
            </h1>
            <p className="welcome-introduction">
              <Localized text={home.introduction} />
            </p>
            <div className="desktop-actions">
              <Link
                href="/projects"
                prefetch={false}
                className="desk-button desk-button-primary"
              >
                <Localized text="All projects" />
                <ArrowIcon />
              </Link>
              <Link href="/lab" className="desk-button desk-button-secondary">
                <Localized text="Explore the lab" />
                <ArrowIcon diagonal />
              </Link>
            </div>
            <div className="welcome-bottom">
              <span>React · TypeScript · C#</span>
              <a href={profile.github}>
                github.com/kiochan <ArrowIcon diagonal />
              </a>
            </div>
            <div className="welcome-companion" aria-hidden="true">
              <span>hello, world!</span>
              <PixelCompanion />
            </div>
          </div>
        </div>
        <HomeTerminal />
      </section>
      <section
        aria-label="Projects"
        className="desktop-projects"
        id="selected-work"
      >
        <FeaturedProject />
        <div className="desk-window lab-window">
          <div className="window-bar">
            <span className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>lab/</span>
            <span className="window-extension">
              {String(experiments.length).padStart(2, "0")}
            </span>
          </div>
          <div className="lab-window-content">
            <p className="lab-kaomoji" aria-hidden="true">
              (˶ᵔ ᵕ ᵔ˶)
            </p>
            <h2>
              <Localized text={home.labHeading} />
            </h2>
            <p>
              <Localized text={home.labIntroduction} />
            </p>
            <div className="lab-folder-links">
              {experiments.slice(-2).map((item) => (
                <Link key={item.slug} href={`/lab/${item.slug}`}>
                  <span>{item.name}</span>
                  <ArrowIcon diagonal />
                </Link>
              ))}
            </div>
            <Link href="/lab" className="desk-text-link">
              <Localized text="Open the lab" />
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
      <section
        id="about"
        aria-labelledby="home-about"
        className="desktop-about"
      >
        <div>
          <p className="desk-label">about.txt</p>
          <h2 id="home-about">
            <Localized text={home.aboutTitle} />
          </h2>
        </div>
        <div>
          <p>
            <Localized text={home.aboutIntroduction} />
          </p>
          <div className="about-links">
            <Link href="/about" className="desk-text-link">
              <Localized text="More about me" />
              <ArrowIcon />
            </Link>
            <a href={profile.github} className="desk-text-link">
              GitHub
              <ArrowIcon diagonal />
            </a>
            <a href={profile.linkedin} className="desk-text-link">
              LinkedIn
              <ArrowIcon diagonal />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
