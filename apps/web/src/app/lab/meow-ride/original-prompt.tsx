import { Localized } from "@/components/language-provider";
import { meowRide } from "@/content/site";

export function MeowRideOriginalPrompt() {
  return (
    <figure className="my-4 border-l-2 border-edge pl-4">
      <figcaption className="text-sm text-ink-muted">
        <Localized text="Original prompt" />
      </figcaption>
      <blockquote lang="en" className="mt-1 whitespace-pre-wrap leading-7">
        {meowRide.prompt}
      </blockquote>
    </figure>
  );
}
