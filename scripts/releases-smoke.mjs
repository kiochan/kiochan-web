import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, mkdtemp } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fixtureBundle, publishFixture } from "./release-fixtures.mjs";

const base = new URL(process.env.BASE_URL ?? "http://127.0.0.1:3000");
const root = path.resolve(process.env.RELEASES_ROOT ?? "");
const temporaryRoot = path.resolve(process.env.RUNNER_TEMP ?? os.tmpdir());
assert.ok(
  ["localhost", "127.0.0.1"].includes(base.hostname),
  "Release fixtures are restricted to a local integration server.",
);
assert.ok(
  root.startsWith(temporaryRoot + path.sep) &&
    path.basename(root).startsWith("kiochan-release"),
  "Use an isolated temporary release mount.",
);
const fixtures = await mkdtemp(
  path.join(temporaryRoot, "kiochan-release-smoke-"),
);
async function get(route) {
  return fetch(new URL(route, base), { signal: AbortSignal.timeout(10000) });
}
const run = Date.now().toString(36);
const firstRevision = `smoke-first-${run}`;
const secondRevision = `smoke-second-${run}`;
const first = await fixtureBundle(fixtures, firstRevision);
for (const channel of ["dev", "prod"]) {
  const publication = publishFixture(
    root,
    first.bundle,
    channel,
    firstRevision,
  );
  assert.equal(publication.status, 0, publication.stderr);
}
const page = await get("/projects/panel-tools");
assert.equal(page.status, 200);
const html = await page.text();
const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
assert.ok(main?.includes('href="#releases"'));
assert.equal(main.match(/<h1\b/g)?.length, 1);
function verifyVersions(document, prod, dev) {
  const apps = [
    ...document.matchAll(
      /<script type="application\/ld\+json">([^<]+)<\/script>/g,
    ),
  ].flatMap(([, json]) => JSON.parse(json)["@graph"]);
  const published = apps.find(
    (node) => node["@type"] === "SoftwareApplication",
  );
  assert.equal(published?.softwareVersion, prod.version);
  assert.equal(published.workExample.length, 2);
  for (const [channel, expected] of Object.entries({ prod, dev })) {
    const entry = published.workExample.find(
      (item) =>
        item.url === `https://kiochan.one/projects/panel-tools#${channel}`,
    );
    assert.equal(entry?.softwareVersion, expected.version, channel);
    assert.equal(entry.datePublished, expected.publishedAt, channel);
    assert.ok(
      entry.downloadUrl.includes(
        `https://kiochan.one/downloads/panel-tools/${channel}/windows-x64`,
      ),
    );
  }
}
verifyVersions(html, first.metadata, first.metadata);
assert.ok(main.includes('href="/downloads/panel-tools/dev/windows-x64"'));
assert.ok(html.includes('href="https://kiochan.one/projects/panel-tools"'));
for (const [legacy, canonical] of [
  ["/releases", "/projects"],
  ["/releases/panel-tools", "/projects/panel-tools"],
]) {
  const redirect = await fetch(new URL(legacy, base), { redirect: "manual" });
  assert.equal(redirect.status, 307);
  assert.equal(redirect.headers.get("location"), canonical);
}
assert.ok(html.includes(firstRevision));
assert.ok(html.includes("Prod channel") && html.includes("Dev channel"));
assert.ok(!html.includes("<script>alert('unsafe')</script>"));
const initialDirectory = await get("/llms.txt");
assert.equal(initialDirectory.status, 200);
assert.match(initialDirectory.headers.get("cache-control"), /no-store/);
assert.match(await initialDirectory.text(), /prod v0\.1\.0, dev v0\.1\.0/);
async function verifyPublicationDates(metadata) {
  const sitemap = await (await get("/sitemap.xml")).text();
  const timestamp = new Date(metadata.publishedAt).toISOString();
  for (const path of ["/projects", "/projects/panel-tools"]) {
    assert.ok(
      sitemap.includes(
        `<loc>https://kiochan.one${path}</loc><lastmod>${timestamp}</lastmod>`,
      ),
      `Stale publication date for ${path}`,
    );
  }
}
await verifyPublicationDates(first.metadata);
const endpoint = "/downloads/panel-tools/dev/windows-x64";
const download = await get(endpoint);
assert.equal(download.status, 200);
assert.equal(download.headers.get("x-robots-tag"), "noindex");
assert.deepEqual(Buffer.from(await download.arrayBuffer()), first.data);
const image = await get(
  `/release-assets/panel-tools/dev/${firstRevision}/screenshots/test.png`,
);
assert.equal(image.status, 200);
assert.equal(image.headers.get("content-type"), "image/png");
await image.arrayBuffer();
assert.equal(
  (await get(`/release-assets/panel-tools/dev/${firstRevision}/release.md`))
    .status,
  404,
);
const second = await fixtureBundle(fixtures, secondRevision, false, {
  version: "0.2.0",
  publishedAt: "2026-11-02T00:00:00Z",
});
assert.equal(
  publishFixture(root, second.bundle, "dev", secondRevision).status,
  0,
);
const updatedProfile = await (await get("/projects/panel-tools")).text();
assert.ok(updatedProfile.includes(secondRevision));
verifyVersions(updatedProfile, first.metadata, second.metadata);
const updatedProjects = (await (await get("/projects")).text()).replaceAll(
  /<!--[\s\S]*?-->/g,
  "",
);
assert.ok(updatedProjects.includes("v0.2.0"));
assert.ok(updatedProjects.includes("v0.1.0"));
assert.match(
  await (await get("/llms.txt")).text(),
  /prod v0\.1\.0, dev v0\.2\.0/,
);
const latest = await get(endpoint);
assert.equal(
  createHash("sha256")
    .update(Buffer.from(await latest.arrayBuffer()))
    .digest("hex"),
  second.metadata.downloads[0].sha256,
);
assert.equal(
  (await (await get("/api/releases/panel-tools/dev")).json()).revision,
  secondRevision,
);
assert.equal(
  (await (await get("/api/releases/panel-tools/prod")).json()).revision,
  firstRevision,
);
await verifyPublicationDates(second.metadata);
await assert.rejects(
  access(
    path.join(
      root,
      `channels/dev/products/panel-tools/versions/${firstRevision}`,
    ),
  ),
);
await access(
  path.join(
    root,
    `channels/prod/products/panel-tools/versions/${firstRevision}`,
  ),
);
const micopiProducer = "kiochan/micopi";
const micopiRevision = `micopi-${run}`;
const micopi = await fixtureBundle(fixtures, micopiRevision, false, {
  slug: "micopi",
  producer: micopiProducer,
  compatibility: ["Windows 10 and 11 x64"],
});
assert.equal(
  publishFixture(root, micopi.bundle, "dev", micopiRevision).status,
  1,
  "The Panel Tools key cannot publish MiCoPi.",
);
for (const channel of ["dev", "prod"]) {
  const publication = publishFixture(
    root,
    micopi.bundle,
    channel,
    micopiRevision,
    micopiProducer,
  );
  assert.equal(publication.status, 0, publication.stderr);
}
for (const channel of ["dev", "prod"]) {
  const metadata = await get(`/api/releases/micopi/${channel}`);
  assert.equal(metadata.status, 200);
  assert.equal((await metadata.json()).revision, micopiRevision);
  const address = `/downloads/micopi/${channel}/windows-x64`;
  const response = await get(address);
  assert.equal(response.status, 200);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), micopi.data);
}
for (const path of ["/projects/micopi", "/releases/micopi"]) {
  const redirect = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(redirect.status, 307);
  assert.equal(
    redirect.headers.get("location"),
    "https://esora.one/tools/micopi",
  );
}
const projectIndex = await (await get("/projects")).text();
assert.ok(projectIndex.includes('href="https://esora.one/tools/micopi"'));
assert.ok(projectIndex.includes('href="https://github.com/kiochan/MiCoPi"'));
assert.doesNotMatch(
  projectIndex,
  /href="\/projects\/micopi[?#"]|\/downloads\/micopi\//,
);
for (const path of ["/sitemap.xml", "/llms.txt"]) {
  const directory = await (await get(path)).text();
  assert.ok(!directory.includes("https://kiochan.one/projects/micopi"), path);
}
assert.equal(
  (await (await get("/api/releases/panel-tools/dev")).json()).revision,
  secondRevision,
);
console.log(
  "Runtime Markdown, screenshots, fixed downloads and channel cleanup passed without rebuilding or restarting the website.",
);
