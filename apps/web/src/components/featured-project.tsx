import { PageLink } from "@/components/navigation-progress";
import { panelTools } from "@/content/site";
import { Localized } from "./language-provider";
import { ArrowIcon } from "./site-shell";

export function FeaturedProject({ heading = "h2" }: { heading?: "h2" | "h3" }) {
  const Heading = heading;
  return (
    <article className="desk-window project-window" data-reveal>
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>projects / panel-tools</span>
        <span className="window-extension">01</span>
      </div>
      <div className="project-window-content">
        <div className="project-heading">
          <span className="project-monogram" aria-hidden="true">
            Pt<span>_</span>
          </span>
          <div>
            <p className="desk-label">
              <Localized text={panelTools.category} />
            </p>
            <Heading>
              <PageLink href="/projects/panel-tools" prefetch={false}>
                {panelTools.name}
                <ArrowIcon diagonal />
              </PageLink>
            </Heading>
          </div>
        </div>
        <p className="project-description">
          <Localized text={panelTools.summary} />
        </p>
        <div className="project-shortcuts">
          <span>
            <Localized text="Default shortcuts" />
          </span>
          <div>
            <kbd>Alt</kbd>
            <span>+</span>
            <kbd>1</kbd>
            <span>—</span>
            <kbd>5</kbd>
          </div>
        </div>
        <div className="project-meta">
          <ul aria-label="Technology">
            {panelTools.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <span className="project-status">
            <Localized text={panelTools.status} />
          </span>
        </div>
        <p className="project-compatibility">
          <Localized text={panelTools.compatibility} />
        </p>
        <div className="desktop-actions">
          <PageLink
            href="/projects/panel-tools"
            prefetch={false}
            className="desk-button desk-button-primary"
          >
            <Localized text="View project" />
            <ArrowIcon />
          </PageLink>
          <a href={panelTools.repository} className="desk-text-link">
            <Localized text="Source on GitHub" />
            <ArrowIcon diagonal />
          </a>
        </div>
      </div>
    </article>
  );
}
