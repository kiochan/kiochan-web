import { LabProject } from "@/components/lab-project";
import { textureWorkspace } from "@/content/lab";
import { pageMetadata } from "@/lib/seo";
import TextureArray from "../runtime";

export const metadata = pageMetadata(textureWorkspace);
export default function Page() {
  return (
    <LabProject
      slug="texture-array"
      compact
      workspace={{
        name: "Workspace",
        path: textureWorkspace.path,
        description: textureWorkspace.description,
      }}
    >
      <TextureArray workspace />
    </LabProject>
  );
}
