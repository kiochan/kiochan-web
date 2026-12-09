"use client";

import { useLanguage } from "@/components/language-provider";
import { meowRide } from "@/content/site";

export function MeowRideOriginalPrompt() {
  const { language, t } = useLanguage();
  const translation = t(meowRide.prompt);

  return (
    <figure className="my-4 border-l-2 border-edge pl-4">
      <figcaption className="text-sm text-ink-muted">
        {t("Original prompt")}
      </figcaption>
      <blockquote lang="en" className="mt-1 leading-7">
        {meowRide.prompt}
      </blockquote>
      {translation !== meowRide.prompt && (
        <p lang={language} className="mt-3 leading-7 text-ink-muted">
          <span className="block text-sm">{t("Prompt translation")}</span>
          {translation}
        </p>
      )}
    </figure>
  );
}
