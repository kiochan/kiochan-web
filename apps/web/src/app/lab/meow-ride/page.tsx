import { LabProject, labMetadata } from "@/components/lab-project";
import MeowRideGenerator from "./runtime";

export const metadata = labMetadata("meow-ride");
export default function Page() {
  return (
    <LabProject slug="meow-ride">
      <MeowRideGenerator />
      <p className="mt-3 text-sm text-ink-muted">
        OpenAI Codex · GPT-6 · v1.0.0
      </p>
    </LabProject>
  );
}
