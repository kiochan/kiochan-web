import { AnalyticsPreferences } from "@/components/analytics-preferences";
import { Localized } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { MaterialIcon } from "@/components/ui/material-icon";
import { profile, publicSections } from "@/content/site";
import { quickLinks } from "@/lib/quick-links";
import { LanguageSwitcher } from "./language-switcher";
import { PageShare } from "./page-share";
import { QuickNavigation } from "./quick-navigation";
import {
  LocalizedNav,
  NavigationLabel,
  SiteNavigation,
} from "./site-navigation";

export function ArrowIcon({
  className = "",
  diagonal = false,
}: {
  className?: string;
  diagonal?: boolean;
}) {
  return (
    <MaterialIcon
      name={diagonal ? "north_east" : "arrow_forward"}
      className={`size-5 ${className}`}
    />
  );
}

export function SiteHeader() {
  return (
    <header className="site-header border-b border-edge">
      <div className="site-container header-layout">
        <SiteNavigation />
        <div className="header-tools">
          <PageShare />
          <LanguageSwitcher />
          <QuickNavigation pages={quickLinks} />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-edge bg-surface">
      <div className="site-container grid items-start gap-6 py-9 text-sm md:grid-cols-[minmax(12rem,1fr)_2fr] md:gap-10">
        <div>
          <PageLink href="/" className="brand-lockup">
            <span aria-hidden="true" className="brand-prompt">
              &gt;_
            </span>
            <span className="brand-wordmark">Kiochan</span>
          </PageLink>
          <p className="mt-3 max-w-xs leading-6 text-ink-muted">
            <Localized text="Made with care. Always a work in progress." />{" "}
          </p>
        </div>
        <LocalizedNav
          label="Footer navigation"
          className="grid gap-3 text-ink-muted [&_a]:inline-flex [&_a]:min-h-9 [&_a]:items-center [&_a]:gap-1"
        >
          <div className="flex flex-wrap gap-x-5 font-medium text-ink md:justify-end">
            {Object.values(publicSections).map(({ path, name }) => (
              <PageLink
                className="text-link"
                key={path}
                href={path}
                prefetch={false}
              >
                <NavigationLabel name={name} compact />
              </PageLink>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-edge pt-3 text-[0.8125rem] md:justify-end">
            <a href={profile.github} className="text-link">
              GitHub{" "}
              <MaterialIcon
                name="north_east"
                className="inline-block size-4 align-[-0.15em]"
              />{" "}
            </a>
            <a href={profile.linkedin} className="text-link">
              LinkedIn{" "}
              <MaterialIcon
                name="north_east"
                className="inline-block size-4 align-[-0.15em]"
              />
            </a>

            <a href={profile.source} className="text-link">
              <Localized text="Source on GitHub" />{" "}
              <MaterialIcon name="north_east" className="size-4" />
            </a>
            <AnalyticsPreferences />
          </div>
        </LocalizedNav>
      </div>
    </footer>
  );
}

export function ContactInvitation() {
  return (
    <section className="site-container pb-12 sm:pb-16">
      <div className="surface-panel flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="eyebrow">
            <Localized text="Keep in touch" />
          </p>
          <h2 className="section-title mt-3">
            <Localized text="A question, an idea, a hello." />{" "}
          </h2>
        </div>
        <PageLink
          href="/contact"
          className="inline-flex items-center gap-4 text-sm font-medium text-brand text-link"
        >
          <Localized text="Find a way to connect" /> <ArrowIcon />
        </PageLink>
      </div>
    </section>
  );
}
