import { experiments, textureWorkspace } from "@/content/lab";
import {
  meowRide,
  meowRidePath,
  profile,
  publicSections,
} from "@/content/site";
import { listProjects } from "@/lib/projects";
import { labPath, projectPath, publicUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function markdownText(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll(/[\\[\]*_`~]/g, "\\$&");
}

function entry(name: string, path: string, description: string) {
  return `- [${markdownText(name)}](${publicUrl(path)}): ${markdownText(description)}`;
}

export async function GET() {
  const projects = await listProjects();
  const markdown = [
    `# ${profile.name}`,
    "",
    `> ${profile.description}`,
    "",
    "## Main pages",
    "",
    ...Object.values(publicSections).map(({ name, path, description }) =>
      entry(name, path, description),
    ),
    "",
    "## Software projects",
    "",
    ...projects.map(({ slug, name, summary, releases }) => {
      const versions = releases.map(
        ({ channel, metadata }) => `${channel} v${metadata.version}`,
      );
      const description = versions.length
        ? `${summary} (Latest published channels: ${versions.join(", ")}.)`
        : summary;
      return entry(name, projectPath(slug), description);
    }),
    "",
    "## Browser experiments",
    "",
    ...experiments.map(({ slug, name, description }) =>
      entry(name, labPath(slug), description),
    ),
    ...meowRide.models.map(({ slug, name, description }) =>
      entry(name, meowRidePath(slug), description),
    ),
    entry(
      textureWorkspace.name,
      textureWorkspace.path,
      textureWorkspace.description,
    ),
    "",
  ].join("\n");

  return new Response(markdown, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
