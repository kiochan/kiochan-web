import { LabProject, labMetadata } from "@/components/lab-project";
import MeowRideGenerator from "./runtime";

export const metadata = labMetadata("meow-ride");
export default function Page() {
  return (
    <LabProject slug="meow-ride">
      <MeowRideGenerator />
      <p className="mt-3 text-sm text-ink-muted">
        OpenAI Codex · GPT-6.2 Astra Ultra
      </p>
      <figure className="mt-4 border-l-2 pl-4">
        <figcaption className="text-sm text-ink-muted">
          Original prompt (English translation)
        </figcaption>
        <blockquote lang="en" className="mt-1 whitespace-pre-wrap leading-7">
          {"Make me a cute webpage using SVG that shows a catgirl riding a bicycle."}
        </blockquote>
      </figure>
    </LabProject>
  );
}
