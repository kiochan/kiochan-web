"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "./language-provider";

export function LanguageSwitcher() {
  const { language, languages, editionPath, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLFieldSetElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const selected =
    languages.find(({ code }) => code === language) ?? languages[0];
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !container.current?.contains(event.target)
      )
        setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  return (
    <fieldset
      aria-label={t("Language")}
      ref={container}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-label={`${t("Language")}: ${selected.name}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="language-trigger inline-flex h-[38px] min-w-11 cursor-pointer items-center justify-center gap-2 rounded-[var(--kio-radius-control)] border border-edge bg-canvas px-2.5 text-sm font-medium hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kio-color-focus)] sm:h-[42px]"
      >
        <span lang={language}>{selected.short}</span>
        <span
          aria-hidden="true"
          className={`size-1.5 border-e border-b text-ink-muted ${open ? "translate-y-0.5 rotate-225" : "-translate-y-0.5 rotate-45"}`}
        />
      </button>
      <fieldset
        id={id}
        hidden={!open}
        className="language-options absolute right-0 top-full z-50 mt-2 min-w-36 rounded-xl border border-edge bg-canvas p-1.5 shadow-lg"
        aria-label={t("Language")}
      >
        {languages.map(({ code, name }) => {
          const href = editionPath(code);
          const choose = () => {
            setLanguage(code);
            setOpen(false);
            trigger.current?.focus();
          };
          const optionClass = `block min-h-10 w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus ${code === language ? "bg-surface-muted font-medium text-brand" : "text-ink"}`;
          return href ? (
            <Link
              href={href}
              key={code}
              hrefLang={code}
              lang={code}
              prefetch={false}
              className={optionClass}
              aria-current={code === language ? "page" : undefined}
              onNavigate={(event) => {
                event.preventDefault();
                choose();
              }}
            >
              {name}
            </Link>
          ) : (
            <button
              type="button"
              key={code}
              lang={code}
              aria-pressed={code === language}
              onClick={choose}
              className={optionClass}
            >
              {name}
            </button>
          );
        })}
      </fieldset>
    </fieldset>
  );
}
