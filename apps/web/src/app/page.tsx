import Image from "next/image";
import Link from "next/link";
import { FeaturedProject } from "@/components/featured-project";
import { Localized } from "@/components/language-provider";
import { ArrowIcon } from "@/components/site-shell";
import { MaterialIcon } from "@/components/ui/material-icon";
import { experiments } from "@/content/lab";
import { home, profile } from "@/content/site";
import heroArtwork from "../../public/art/emerald-monolith.webp";

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="home-projects" className="cinematic-hero">
        <div className="cinematic-hero-art" aria-hidden="true">
          <Image
            src={heroArtwork}
            alt=""
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="cinematic-hero-image"
          />
        </div>
        <div className="cinematic-hero-shade" aria-hidden="true" />
        <div className="site-container cinematic-hero-inner">
          <div className="cinematic-hero-copy">
            <p className="cinematic-kicker">
              <span className="cinematic-signal" />
              <Localized text={home.heroLabel} />
            </p>
            <h1 id="home-projects" className="cinematic-title">
              <Localized text={home.heroLineOne} />
              <span>
                <Localized text={home.heroLineTwo} />
              </span>
            </h1>
            <p className="cinematic-intro">
              <Localized text={home.introduction} />
            </p>
            <div className="cinematic-actions">
              <Link
                href="/projects"
                prefetch={false}
                className="cinematic-button cinematic-button-primary"
              >
                <Localized text="All projects" />
                <ArrowIcon />
              </Link>
              <Link
                href="/lab"
                className="cinematic-button cinematic-button-ghost"
              >
                <Localized text="Explore the lab" />
                <ArrowIcon diagonal />
              </Link>
            </div>
          </div>
          <div className="cinematic-art-caption">
            <span aria-hidden="true">K / 001</span>
            <Localized text={home.artworkLabel} />
          </div>
          <div className="cinematic-hero-bottom">
            <a href="#selected-work" className="cinematic-scroll">
              <span className="cinematic-scroll-line" aria-hidden="true" />
              <Localized text={home.scrollLabel} />
              <MaterialIcon name="south" className="size-4" />
            </a>
            <span className="cinematic-hero-index" aria-hidden="true">
              01 — 03
            </span>
          </div>
        </div>
      </section>
      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="site-container cinematic-work"
      >
        <div className="cinematic-section-heading" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="cinematic-section-number">01 /</span>{" "}
              <Localized text="Projects" />
            </p>
            <h2 id="selected-work-heading">
              <Localized text={home.featuredHeading} />
            </h2>
          </div>
          <Link
            href="/projects"
            prefetch={false}
            className="cinematic-text-link"
          >
            <Localized text="All projects" />
            <ArrowIcon diagonal />
          </Link>
        </div>
        <FeaturedProject heading="h3" />
      </section>
      <section
        aria-labelledby="home-lab"
        className="site-container cinematic-lab"
        data-reveal
      >
        <div className="cinematic-lab-art" aria-hidden="true">
          <div className="cinematic-orbit cinematic-orbit-one" />
          <div className="cinematic-orbit cinematic-orbit-two" />
          <div className="cinematic-orbit cinematic-orbit-three" />
          <div className="cinematic-orbit-core" />
          <span className="cinematic-orbit-label">
            {String(experiments.length).padStart(2, "0")} / LAB
          </span>
        </div>
        <div className="cinematic-lab-copy">
          <p className="cinematic-kicker">
            02 / <Localized text="Lab" />
          </p>
          <h2 id="home-lab">
            <Localized text={home.labHeading} />
          </h2>
          <p>
            <Localized text={home.labIntroduction} />
          </p>
          <Link
            href="/lab"
            className="cinematic-button cinematic-button-primary"
          >
            <Localized text="Explore the lab" />
            <ArrowIcon diagonal />
          </Link>
        </div>
      </section>
      <section
        id="about"
        aria-labelledby="home-about"
        className="site-container cinematic-about"
        data-reveal
      >
        <div>
          <p className="eyebrow">
            <span className="cinematic-section-number">03 /</span>{" "}
            <Localized text="A little about me" />
          </p>
          <h2 id="home-about">
            <Localized text={home.aboutTitle} />
          </h2>
        </div>
        <div>
          <p className="cinematic-about-copy">
            <Localized text={home.aboutIntroduction} />
          </p>
          <div className="cinematic-about-links">
            <Link href="/about" className="cinematic-text-link">
              <Localized text="More about me" />
              <ArrowIcon />
            </Link>
            <a href={profile.github} className="cinematic-text-link">
              GitHub
              <ArrowIcon diagonal />
            </a>
            <a href={profile.linkedin} className="cinematic-text-link">
              LinkedIn
              <ArrowIcon diagonal />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
