import Link from "next/link";
import { panelTools } from "@/content/site";
import { Localized } from "./language-provider";
import { ArrowIcon } from "./site-shell";

export function FeaturedProject({ heading = "h2" }: { heading?: "h2" | "h3" }) {
  const Heading = heading;
  return (
    <article className="cinematic-project" data-reveal>
      <div className="cinematic-project-visual">
        <div className="panel-study" aria-hidden="true">
          <span className="panel-study-grid" />
          <div className="panel-study-window panel-study-window-back">
            <span />
            <span />
            <span />
            <div />
          </div>
          <div className="panel-study-halo" />
          <div className="panel-study-window panel-study-window-front">
            <div className="panel-study-title">
              <span className="panel-study-dot" /> PANEL TOOLS <span>×</span>
            </div>
            <div className="panel-study-body">
              <div className="panel-study-rail">
                {[1, 2, 3, 4, 5].map((slot) => (
                  <span key={slot} data-selected={slot === 1}>
                    {String(slot).padStart(2, "0")}
                  </span>
                ))}
              </div>
              <div className="panel-study-canvas">
                <span className="panel-study-cross" />
                <div className="panel-study-prism" />
                <div className="panel-study-canvas-line" />
              </div>
            </div>
            <div className="panel-study-shortcut">
              <span>ALT</span>
              <span>+</span>
              <span>1</span>
              <ArrowIcon />
            </div>
          </div>
          <svg
            aria-hidden="true"
            className="panel-study-cursor"
            viewBox="0 0 32 40"
            fill="currentColor"
          >
            <path d="M4 3v29l8-8 6 13 6-3-6-12h11L4 3Z" />
          </svg>
          <span className="panel-study-coordinate">01 / 05</span>
        </div>
        <p className="cinematic-study-caption">
          <span className="cinematic-signal" />
          <Localized text="Illustrative interface study" />
        </p>
      </div>
      <div className="cinematic-project-copy">
        <div className="cinematic-project-label">
          <span className="eyebrow">
            <Localized text="Selected project" />
          </span>
          <span className="cinematic-project-status">
            <Localized text={panelTools.status} />
          </span>
        </div>
        <Heading>
          <Link href="/projects/panel-tools" prefetch={false}>
            {panelTools.name}
            <ArrowIcon diagonal />
          </Link>
        </Heading>
        <p className="cinematic-project-summary">
          <Localized text={panelTools.summary} />
        </p>
        <ul className="cinematic-stack" aria-label="Technology">
          {panelTools.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="cinematic-project-compatibility">
          <Localized text={panelTools.compatibility} />
        </p>
        <div className="cinematic-project-actions">
          <Link
            href="/projects/panel-tools"
            prefetch={false}
            className="cinematic-button cinematic-button-primary"
          >
            <Localized text="Explore the project" />
            <ArrowIcon />
          </Link>
          <a href={panelTools.repository} className="cinematic-text-link">
            <Localized text="Source on GitHub" />
            <ArrowIcon diagonal />
          </a>
        </div>
      </div>
    </article>
  );
}
