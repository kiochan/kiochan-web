import "server-only";
import { getDatabase } from "@kiochan/database";
import { readProject } from "@/lib/projects";
import { fixedPublicPaths, publicEditionGroups } from "@/lib/public-paths";
import { isSlug } from "@/lib/releases/server";
import { siteOrigin } from "@/lib/seo";

export const runtime = "nodejs";

const publicPaths = new Set([
  ...fixedPublicPaths,
  ...publicEditionGroups.flatMap(({ paths }) => paths),
]);
const projectPrefix = "/projects/";

export async function POST(request: Request) {
  if (request.headers.get("origin") !== siteOrigin) {
    return new Response(null, { status: 403 });
  }

  const pathname = request.headers.get("x-kiochan-page");
  if (!pathname) return new Response(null, { status: 400 });

  try {
    if (!publicPaths.has(pathname)) {
      const slug = pathname.slice(projectPrefix.length);
      if (
        !pathname.startsWith(projectPrefix) ||
        !isSlug(slug) ||
        !(await readProject(slug))
      ) {
        return new Response(null, { status: 400 });
      }
    }

    await getDatabase().$executeRaw`
      INSERT INTO "page_view_daily" ("day", "pathname", "views")
      VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date, ${pathname}, 1)
      ON CONFLICT ("day", "pathname") DO UPDATE
      SET "views" = "page_view_daily"."views" + 1
    `;

    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
