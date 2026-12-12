"use client";

import { useLanguage } from "@/components/language-provider";
import { meowRide } from "@/content/site";

export function MeowRideOriginalPrompt() {
  const { language, t } = useLanguage();
  const translation = t(meowRide.prompt);

  return (
    <figure className="border-s-2 border-edge ps-4 text-sm leading-6 sm:ps-5">
      <figcaption className="mb-1 text-xs font-medium text-ink-muted">
        {t("Original prompt")}
      </figcaption>
      <blockquote lang="en" className="text-pretty">
        {meowRide.prompt}
      </blockquote>
      {translation !== meowRide.prompt && (
        <p lang={language} className="mt-1.5 text-ink-muted">
          <span className="me-2 text-xs font-medium">
            {t("Prompt translation")}
          </span>
          {translation}
        </p>
      )}
    </figure>
  );
}
