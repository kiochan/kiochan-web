"use client";

import { usePathname } from "next/navigation";
import {
  type ComponentProps,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useLanguage } from "@/components/language-provider";
import { PageLink } from "@/components/navigation-progress";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { MaterialIcon } from "@/components/ui/material-icon";
import { publicSections } from "@/content/site";

const sections = Object.values(publicSections);

export function NavigationLabel({
  name,
  compact = false,
}: {
  name: string;
  compact?: boolean;
}) {
  const { t } = useLanguage();
  const label = t(name);
  const short =
    name === publicSections.observations.name ? t("Observations") : label;
  if (short === label) return label;
  return (
    <>
      <span
        className={
          compact ? "hidden min-[62rem]:inline" : "hidden min-[36rem]:inline"
        }
      >
        {label}
      </span>
      <span className={compact ? "min-[62rem]:hidden" : "min-[36rem]:hidden"}>
        {short}
      </span>
    </>
  );
}

export function LocalizedNav({
  label,
  ...props
}: ComponentProps<"nav"> & { label: string }) {
  const { t } = useLanguage();
  return <nav aria-label={t(label)} {...props} />;
}

export function SiteNavigation() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const id = useId();
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (
        event.target instanceof Node &&
        !menu.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const desktop = matchMedia("(min-width: 60rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  useLayoutEffect(() => {
    const header = menu.current?.closest("header");
    if (!header) return;
    const root = document.documentElement;
    const measure = () =>
      root.style.setProperty(
        "--site-header-height",
        `${header.offsetHeight}px`,
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--site-header-height");
    };
  }, []);

  return (
    <>
      <PageLink
        href="/"
        aria-label={t("Kiochan home")}
        aria-current={pathname === "/" ? "page" : undefined}
        className="brand-lockup"
      >
        <span className="brand-prompt" aria-hidden="true">
          &gt;_
        </span>
        <span className="brand-wordmark">Kiochan</span>
      </PageLink>
      <div className="site-menu" ref={menu}>
        <button
          ref={trigger}
          type="button"
          className="menu-trigger"
          aria-label={t(open ? "Close menu" : "Open menu")}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="size-5"
          >
            <path
              d={open ? "M5 5l14 14M19 5 5 19" : "M3 5.5h18M3 12h18M3 18.5h18"}
            />
          </svg>
        </button>
        <div id={id} className="site-menu-panel" data-open={open}>
          <nav aria-label={t("Main navigation")} className="main-navigation">
            {sections.map(({ path, name }) => {
              const current =
                pathname === path
                  ? "page"
                  : pathname.startsWith(`${path}/`)
                    ? "location"
                    : undefined;
              return (
                <PageLink
                  key={path}
                  href={path}
                  prefetch={
                    path === publicSections.projects.path ? false : undefined
                  }
                  aria-current={current}
                  onClick={() => setOpen(false)}
                  className="nav-link"
                >
                  {name === publicSections.observations.name
                    ? t("Observations")
                    : t(name)}
                  <MaterialIcon
                    name="arrow_forward"
                    className="size-4 min-[60rem]:hidden"
                  />
                </PageLink>
              );
            })}
          </nav>
          <div className="menu-theme">
            <span className="min-[60rem]:hidden">{t("Theme")}</span>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </>
  );
}
