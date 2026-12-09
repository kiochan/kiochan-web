import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";
import { meowRide } from "../apps/web/src/content/site.ts";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const expectedDatabase = process.env.EXPECT_DATABASE ?? "disconnected";
const faviconPath = "/favicon-k-dot.png";
const socialImagePath = "/social/kiochan-share.jpg";
const modelRoutes = meowRide.models.map(({ slug, name, asset }) => [
  slug,
  name,
  asset,
]);
const galleryPath = meowRide.path;
const modelPath = (slug) => `${galleryPath}/${slug}`;
const modelCard = (slug) => `/social/meow-ride-${slug}.jpg`;
const galleryCard = "/social/meow-ride-gallery.jpg";
assert.ok(["connected", "disconnected"].includes(expectedDatabase));

function verifyMetadata(html, path, imagePath = socialImagePath) {
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert.ok(head, path);
  const canonical = new URL(path, "https://kiochan.one").href;
  assert.deepEqual(
    [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(
      (match) => new URL(match[1]).href,
    ),
    [canonical],
    path,
  );
  const graphUrl = head.match(/property="og:url" content="([^"]+)"/)?.[1];
  assert.ok(graphUrl, path);
  assert.equal(new URL(graphUrl).href, canonical, path);
  assert.match(head, /property="og:title" content="[^"]+"/, path);
  const description = head.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(description, path);
  assert.ok(
    head.includes(`property="og:description" content="${description}"`),
    path,
  );
  assert.ok(
    head.includes(`name="twitter:description" content="${description}"`),
    path,
  );
  assert.match(head, /name="twitter:card" content="summary_large_image"/, path);
  assert.ok(
    head.includes(
      `property="og:image" content="https://kiochan.one${imagePath}"`,
    ),
    path,
  );
  assert.ok(
    head.includes(
      `name="twitter:image" content="https://kiochan.one${imagePath}"`,
    ),
    path,
  );
  assert.match(head, /property="og:image:width" content="1200"/, path);
  assert.match(head, /property="og:image:height" content="630"/, path);
  assert.doesNotMatch(head, /noindex/, path);
}

function structuredData(body) {
  return [
    ...body.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
  ].flatMap(([, json]) => JSON.parse(json)["@graph"]);
}

async function verify() {
  const page = await fetch(baseUrl, { signal: AbortSignal.timeout(10_000) });
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /Code, tools &amp; little experiments/);
  assert.ok(!html.includes("emerald-monolith"));
  assert.ok(html.includes('aria-label="Terminal command"'));
  verifyMetadata(html, "/");
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert.ok(head?.includes(`rel="icon" href="${faviconPath}"`));
  assert.ok(
    structuredData(html).some(
      (node) =>
        node["@type"] === "WebSite" && node.url === "https://kiochan.one/",
    ),
  );
  assert.ok(html.indexOf("Panel Tools") < html.indexOf('id="home-about"'));
  assert.ok(html.includes('href="/projects/panel-tools"'));
  assert.match(html, /href="\/projects"/);
  assert.match(html, /Skip to content/);
  const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
  assert.ok(header);
  const mainNavigation = header.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(mainNavigation);
  assert.deepEqual(
    [...mainNavigation.matchAll(/href="([^"]+)"/g)].map((match) => match[1]),
    ["/projects", "/lab", "/about", "/contact"],
  );
  assert.ok(!header.includes('href="/notes"'));
  assert.ok(!html.includes('href="/notes'));
  const routes = [
    ["/lab", "Small ideas. Open tabs"],
    ["/lab/liquid", "Start simulation"],
    [galleryPath, "Compare SVG takes"],
    ...modelRoutes.map(([slug, name]) => [modelPath(slug), name]),
    ["/lab/lattice", "Download layered SVG"],
    ["/lab/texture-array", "Texture Array"],
    ["/lab/texture-array/app", "Texture Array"],
    ["/lab/photo-mosaic", "Drop photos here"],
    ["/lab/photo-waterfall", "Canvas width (px)"],
    ["/lab/image-palette", "Choose an image"],
    ["/lab/cubism", "Model manifest"],
    ["/lab/breakout", "Read the game engine source"],
    ["/lab/snake", "Read the game engine source"],
    ["/projects", "MiCoPi"],
    ["/projects/micopi", "A painting studio for anime and manga."],
    ["/releases", "Panel Tools"],
    [
      "/projects/panel-tools",
      "Photoshop runtime compatibility has not been verified.",
    ],
    ["/projects/kio-color-picker", "Kio Color Picker"],
    ["/projects/run-actions", "Run Actions CEP"],
    ["/about", "Kiochan"],
    ["/contact", "conversation"],
    ["/sitemap.xml", "https://kiochan.one/projects"],
    ["/robots.txt", "Sitemap: https://kiochan.one/sitemap.xml"],
    ["/llms.txt", "# Kiochan"],
  ];
  for (const [path, content] of routes) {
    const response = await fetch(new URL(path, baseUrl), {
      signal: AbortSignal.timeout(10_000),
    });
    assert.equal(response.status, 200, path);
    const body = await response.text();
    assert.ok(body.includes(content), path);
    if (
      response.headers.get("content-type")?.startsWith("text/html") &&
      path !== "/releases"
    ) {
      const model = modelRoutes.find(([slug]) => modelPath(slug) === path);
      const imagePath = model
        ? modelCard(model[0])
        : {
            [galleryPath]: galleryCard,
            "/projects/micopi": "/social/micopi-workbench.jpg",
          }[path];
      verifyMetadata(body, path, imagePath);
    }
    if (path === "/robots.txt") {
      const groups = body.split(/\r?\n\r?\n/);
      for (const agent of [
        "*",
        "OAI-SearchBot",
        "Claude-SearchBot",
        "PerplexityBot",
      ]) {
        const group = groups.find((entry) =>
          entry.includes(`User-Agent: ${agent}\n`),
        );
        assert.ok(
          group?.includes("Allow: /\n") && group.includes("Disallow: /api/"),
          agent,
        );
      }
    }
    if (path === "/llms.txt") {
      assert.match(response.headers.get("content-type"), /^text\/plain/);
      assert.match(response.headers.get("cache-control"), /no-store/);
      assert.match(
        body,
        /\[Panel Tools\]\(https:\/\/kiochan.one\/projects\/panel-tools\)/,
      );
      assert.match(
        body,
        /\[Image Palette\]\(https:\/\/kiochan.one\/lab\/image-palette\)/,
      );
      assert.doesNotMatch(
        body,
        /\/notes|\/api\/|\/releases|\/downloads\/|\/projects\/modbus-monitor/,
      );
    }
    if (path === "/about") {
      const nodes = structuredData(body);
      const person = nodes.find((node) => node["@type"] === "Person");
      assert.equal(person?.name, "Kiochan");
      assert.equal(
        nodes.find((node) => node["@type"] === "ProfilePage")?.mainEntity[
          "@id"
        ],
        person["@id"],
      );
    }
    if (path.startsWith("/projects/")) {
      const nodes = structuredData(body);
      assert.equal(
        nodes.find((node) => node["@type"] === "SoftwareApplication")?.url,
        `https://kiochan.one${path}`,
      );
      assert.equal(
        nodes
          .find((node) => node["@type"] === "BreadcrumbList")
          ?.itemListElement.at(-1)?.item,
        `https://kiochan.one${path}`,
      );
    }
    if (path === "/lab/photo-mosaic") {
      const editor = body.match(
        /<section\b[^>]*aria-label="Photo mosaic editor"[^>]*>/,
      )?.[0];
      const editorClass = editor?.match(/\bclass="([^"\s]+)"/)?.[1];
      assert.ok(editorClass, "The mosaic editor must have a CSS module class.");
      const assets = new Set(
        [
          ...body.matchAll(
            /\b(?:href|src)="([^"]*\/_next\/static\/[^"\s]+\.(?:css|js))"/g,
          ),
        ].map((match) => match[1]),
      );
      assert.ok([...assets].some((asset) => asset.endsWith(".js")));
      const styles = await Promise.all(
        [...assets].map(async (asset) => {
          const file = await fetch(new URL(asset, baseUrl), {
            signal: AbortSignal.timeout(10_000),
          });
          assert.equal(file.status, 200, asset);
          if (!asset.endsWith(".css")) {
            await file.arrayBuffer();
            return "";
          }
          assert.match(file.headers.get("content-type") ?? "", /text\/css/);
          return file.text();
        }),
      );
      assert.ok(
        styles.some((css) => css.includes(`.${editorClass}`)),
        "The served CSS must style the mosaic editor.",
      );
    }
    if (path === "/projects") {
      assert.ok(body.includes('href="/projects/panel-tools"'));
      assert.ok(body.includes("Source on GitHub"));
      assert.ok(body.includes('href="https://github.com/kiochan/kiochan-web"'));
      assert.ok(!body.includes("Kiochan Web"));
      assert.ok(!body.includes('href="/projects/kiochan-web"'));
    }
    if (path === "/projects/panel-tools") {
      assert.ok(body.includes('href="#releases"'));
      assert.ok(body.includes("Release notes &amp; downloads"));
      assert.ok(!body.includes('href="/releases/panel-tools"'));
    }
    if (path === "/about") {
      for (const skill of [
        "React &amp; TypeScript",
        "Interactive graphics",
        "Windows tooling",
        "Builds &amp; delivery",
      ]) {
        assert.ok(body.includes(skill), skill);
      }
      assert.ok(
        body.includes(
          'href="https://github.com/kiochan/react-cubism/blob/dev/packages/live2d-react/src/Live2DViewer.tsx"',
        ),
      );
    }
    if (path === "/sitemap.xml") {
      assert.match(response.headers.get("content-type"), /^application\/xml/);
      assert.match(response.headers.get("cache-control"), /no-store/);
      const urls = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
        (match) => match[1],
      );
      assert.ok(urls.includes("https://kiochan.one/"));
      assert.equal(new Set(urls).size, urls.length);
      assert.ok(body.includes("/lab/image-palette"));
      assert.ok(urls.includes("https://kiochan.one/projects/micopi"));
      for (const [slug] of modelRoutes)
        assert.ok(urls.includes(`https://kiochan.one${modelPath(slug)}`), slug);
      assert.ok(body.includes("/lab/photo-mosaic"));
      assert.ok(body.includes("/lab/photo-waterfall"));
      assert.ok(body.includes("/lab/texture-array"));
      assert.ok(body.includes("/lab/texture-array/app"));
      assert.ok(!body.includes("/projects/kiochan-web"));
      assert.ok(body.includes("/projects/panel-tools"));
      assert.ok(body.includes("/projects/kio-color-picker"));
      assert.ok(body.includes("/projects/run-actions"));
      assert.ok(!body.includes("/notes"));
      assert.ok(!body.includes("https://kiochan.one/releases"));
    }
    if (path === galleryPath) {
      assert.match(
        body,
        /Make me a cute webpage using SVG that shows a catgirl riding a bicycle\./,
      );
      for (const [slug, name] of modelRoutes) {
        assert.ok(body.includes(`href="${modelPath(slug)}"`), slug);
        assert.ok(body.includes(name), slug);
      }
      assert.doesNotMatch(body, /<iframe\b/);
    }
    const model = modelRoutes.find(([slug]) => modelPath(slug) === path);
    if (model) {
      const [slug, , asset] = model;
      assert.match(
        body,
        /<iframe\b[^>]*sandbox="allow-scripts allow-downloads"/,
      );
      assert.ok(body.includes(`src="/${asset}.html"`), path);
      assert.ok(
        [...body.matchAll(/<a\b[^>]*>/g)].some(
          ([link]) =>
            link.includes(`href="/${asset}.html"`) &&
            link.includes('target="_blank"') &&
            link.includes('rel="noopener"'),
        ),
        `Missing standalone demo link for ${path}`,
      );
      assert.ok(body.includes("Open demo in a new tab"), path);
      assert.ok(body.includes(`href="${galleryPath}#${slug}"`), path);
      assert.match(
        body,
        /<figcaption\b[^>]*>Original prompt<\/figcaption>/,
        path,
      );
      assert.match(
        body,
        /Make me a cute webpage using SVG that shows a catgirl riding a bicycle\./,
        path,
      );
      const source = await fetch(new URL(`/${asset}.html`, baseUrl));
      assert.equal(source.status, 200);
      if (asset.startsWith("meow-ride-originals/"))
        assert.equal(source.headers.get("x-robots-tag"), "noindex");
      const demo = await source.text();
      assert.match(demo, /<svg\b/);
      assert.ok(!/\p{Script=Han}/u.test(demo), `Untranslated demo for ${path}`);
    }
    if (path === "/lab") {
      const cards = [
        ...body.matchAll(
          /<article\b[^>]*data-lab-card="([^"]+)"[^>]*>[\s\S]*?<\/article>/g,
        ),
      ];
      assert.equal(cards.length, 10);
      for (const [card, slug] of cards) {
        assert.ok(card.includes(`href="/lab/${slug}"`), slug);
        assert.match(card, /<svg\b/, slug);
        assert.doesNotMatch(card, /<button\b|Illustrated preview/, slug);
      }
    }
    if (path.startsWith("/lab/")) {
      assert.ok(body.includes('aria-label="Lab sidebar"'), path);
      assert.ok(body.includes(`href="https://kiochan.one${path}"`), path);
      const nodes = structuredData(body);
      if (!model)
        assert.equal(
          nodes.find((node) => node["@type"] === "WebApplication")?.url,
          `https://kiochan.one${path === "/lab/texture-array/app" ? "/lab/texture-array" : path}`,
        );
      assert.ok(
        nodes.some((node) => node["@type"] === "BreadcrumbList"),
        path,
      );
      if (!model)
        assert.ok(body.includes("Further development continues here"), path);
    }
  }
  for (const [path, contentType] of [
    [faviconPath, "image/png"],
    [socialImagePath, "image/jpeg"],
    ["/social/micopi-workbench.jpg", "image/jpeg"],
    [galleryCard, "image/jpeg"],
    ...modelRoutes.map(([slug]) => [modelCard(slug), "image/jpeg"]),
  ]) {
    const response = await fetch(new URL(path, baseUrl), {
      signal: AbortSignal.timeout(10_000),
    });
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("content-type"), contentType, path);
    await response.arrayBuffer();
  }
  for (const agent of [
    "Googlebot",
    "OAI-SearchBot",
    "Claude-SearchBot",
    "PerplexityBot",
  ]) {
    const path = "/projects/panel-tools";
    const response = await fetch(new URL(`${path}?utm_source=smoke`, baseUrl), {
      headers: { "User-Agent": agent },
      signal: AbortSignal.timeout(10_000),
    });
    assert.equal(response.status, 200, agent);
    verifyMetadata(await response.text(), path);
  }
  for (const path of [
    "/missing-page",
    "/projects/missing",
    "/notes/missing",
    "/notes",
    "/notes/a-theme-without-a-framework",
    "/notes/from-commit-to-production",
    "/lab/missing",
    "/lab/meow-ride/missing",
    "/lab/type-playground",
    "/projects/modbus-monitor",
    "/projects/kiochan-web",
  ]) {
    const response = await fetch(new URL(path, baseUrl), {
      signal: AbortSignal.timeout(10_000),
    });
    const body = await response.text();
    if (path.startsWith("/projects/")) {
      assert.ok([200, 404].includes(response.status), path);
      assert.match(body, /<meta[^>]+name="robots"[^>]+content="noindex"[^>]*>/);
    } else {
      assert.equal(response.status, 404, path);
    }
    assert.match(body, /Back home/);
  }
  for (const [legacy, canonical] of [
    ["/releases", "/projects"],
    ["/releases/panel-tools", "/projects/panel-tools"],
  ]) {
    const response = await fetch(new URL(legacy, baseUrl), {
      redirect: "manual",
    });
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), canonical);
  }
  for (const [legacy, slug] of [
    ["/lab/meow-ride-sol", "sol-ultra"],
    ["/lab/kitty-cycle", "opus"],
    ["/lab/meow-ride-carbon", "carbon"],
    ["/lab/meow-ride-sonnet", "sonnet"],
    ["/lab/meow-ride-haiku", "haiku"],
  ]) {
    const response = await fetch(new URL(legacy, baseUrl), {
      redirect: "manual",
    });
    assert.equal(response.status, 308, legacy);
    assert.equal(response.headers.get("location"), modelPath(slug), legacy);
  }
  // Next.js may already have streamed the shell for runtime notFound().
  // Require its not-found UI and noindex marker, not a normal content success.
  const missingRelease = await fetch(new URL("/releases/missing", baseUrl));
  assert.ok([200, 404].includes(missingRelease.status));
  const missingReleaseHtml = await missingRelease.text();
  assert.match(missingReleaseHtml, /Back home/);
  assert.match(
    missingReleaseHtml,
    /<meta[^>]+name="robots"[^>]+content="noindex"[^>]*>/,
  );
  assert.equal(
    (await fetch(new URL("/api/releases/missing/dev", baseUrl))).status,
    404,
  );
  const stylesheet = html.match(
    /href="([^"\s]*\/_next\/static\/[^"\s]*\.css)"/,
  );
  assert.ok(stylesheet, "The page must include a generated stylesheet.");
  const css = await fetch(new URL(stylesheet[1], baseUrl), {
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(css.status, 200);
  assert.match(css.headers.get("content-type") ?? "", /text\/css/);

  const health = await fetch(`${baseUrl}/api/health`, {
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), {
    status: "ok",
    service: "kiochan-web",
  });

  const database = await fetch(`${baseUrl}/api/health/database`, {
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(database.status, expectedDatabase === "connected" ? 200 : 503);
  assert.deepEqual(await database.json(), {
    status: expectedDatabase === "connected" ? "ok" : "unavailable",
    database: expectedDatabase,
  });

  const pageViews = new URL("/api/page-views", baseUrl);
  assert.equal((await fetch(pageViews)).status, 405);
  if (["localhost", "127.0.0.1"].includes(pageViews.hostname)) {
    const postView = (origin, page) =>
      fetch(pageViews, {
        method: "POST",
        headers: { Origin: origin, "X-Kiochan-Page": page },
      });
    assert.equal((await postView("https://example.com", "/")).status, 403);
    for (const invalid of [
      "/?query=ignored",
      "/projects/missing",
      "/api/health",
    ]) {
      assert.equal(
        (await postView("https://kiochan.one", invalid)).status,
        400,
      );
    }
    for (const page of ["/", "/lab/texture-array/app"]) {
      const recorded = await postView("https://kiochan.one", page);
      assert.equal(
        recorded.status,
        expectedDatabase === "connected" ? 204 : 503,
      );
      assert.equal(recorded.headers.get("set-cookie"), null);
    }
  }
}

for (let attempt = 1; ; attempt++) {
  try {
    await verify();
    console.log(`Smoke checks passed. Database: ${expectedDatabase}.`);
    break;
  } catch (error) {
    if (attempt === 30) throw error;
    await setTimeout(1_000);
  }
}
