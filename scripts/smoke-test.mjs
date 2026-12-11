import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";
import {
  emptyFilters,
  histogram,
  inScope,
  sum,
} from "../apps/web/src/app/observations/tokyo-cosplay/dashboard/comparison-model.ts";
import {
  cityPractices,
  comparisonLabels,
  comparisonTopics,
  cosplayDashboardCopy,
  cosplayObservation,
  cosplayPractices,
  meowRide,
  meowRideLegacyRedirects,
  metroEvidenceKinds,
  metroSourceForms,
  observationViews,
  practiceNavigation,
  practiceSources,
} from "../apps/web/src/content/site.ts";
import audit from "../apps/web/src/content/tokyo-cosplay-audit.json" with {
  type: "json",
};
import {
  auditClaims,
  auditTargets,
} from "../apps/web/src/content/tokyo-cosplay-audit.ts";
import culture from "../apps/web/src/content/tokyo-cosplay-culture.json" with {
  type: "json",
};
import {
  cultureLabels,
  cultureViews,
} from "../apps/web/src/content/tokyo-cosplay-culture.ts";
import {
  matchesSlice,
  overviewGroups,
  positionFor,
  positionNames,
  positionsFor,
  readingFor,
  subjectByTopic,
  subjects,
  topicNames,
} from "../apps/web/src/content/tokyo-cosplay-positions.ts";
import sources from "../apps/web/src/content/tokyo-cosplay-sources.json" with {
  type: "json",
};
import {
  cityLocaleForPath,
  cityPath,
  reportLocaleForPath,
  reportLocales,
  reportPath,
} from "../apps/web/src/lib/report-locale.ts";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const expectedDatabase = process.env.EXPECT_DATABASE ?? "disconnected";
const faviconPath = "/favicon-k-dot.png";
const socialImagePath = "/social/kiochan-share.jpg";
const modelRoutes = meowRide.models;
const galleryPath = meowRide.path;
const modelPath = (slug) => `${galleryPath}/${slug}`;
const modelCard = (slug) => `/social/meow-ride-${slug}.jpg`;
const galleryCard = "/social/meow-ride-gallery.jpg";
assert.ok(["connected", "disconnected"].includes(expectedDatabase));

assert.equal(cosplayDashboardCopy.groups.ko[4], "한국어");
assert.deepEqual(
  audit
    .filter((post) => post.language === "ko")
    .map((post) => [post.id, post.hostile])
    .sort(([a], [b]) => b.localeCompare(a)),
  [
    ["2128851343020642809", false],
    ["2128480478936408567", false],
  ].sort(([a], [b]) => b.localeCompare(a)),
);
const reviewById = new Map(audit.map((post) => [post.id, post]));
const readable = sources.filter((p) => p.text);
assert.equal(readable.length, 643);
assert.equal(sources.filter((r) => r.evidence === "x").length, 114);
assert.equal(sources.filter((r) => r.evidence === "matched").length, 529);
assert.equal(sources.filter((r) => r.reason === "restricted").length, 2);
assert.equal(sources.filter((r) => r.reason === "notFound").length, 1);
assert.equal(sources.filter((r) => r.evidence === "nonverbal").length, 19);
assert.equal(sources.filter((r) => r.changedLanguage).length, 29);
assert.equal(new Set(sources.map((p) => p.id)).size, 665);
for (const post of sources) {
  const reading = reviewById.get(post.id);
  assert.equal(post.evidence, reading.evidence);
  assert.equal(post.language, reading.language);
  for (const key of [
    "translations",
    "translation",
    "previousDisplay",
    "hasTranslation",
    "translationLang",
  ]) {
    assert.ok(!(key in post) && !(key in reading), key);
  }
  if (post.changedLanguage) assert.equal(post.evidence, "x");
  assert.equal(Boolean(post.text), ["x", "matched"].includes(post.evidence));
  if (post.mirror) assert.ok(post.mirror.endsWith(`/status/${post.id}#m`));
  if (!post.text) assert.equal(post.language, "und");
}
for (const { key, count } of cosplayObservation.stances)
  assert.equal(count, readable.filter((p) => p.stance === key).length, key);
for (const [i, labels] of cosplayDashboardCopy.toneLabels.entries())
  assert.equal(
    cosplayObservation.tone.find(
      ({ label }) => label === labels[0] || (i === 6 && label === "Unclear"),
    )?.count,
    readable.filter((p) => p.tone === i).length,
  );
const korean = sources.find((p) => p.id === "2128480478936408567");
assert.ok(korean.text.includes("길코"));
assert.equal(korean.changedLanguage, true);
assert.equal(
  sources.find((p) => p.id === "2128668192620810440").language,
  "es",
);
const practiceIds = cosplayPractices.map(({ id }) => id);
assert.deepEqual(practiceIds, Object.keys(practiceNavigation));
const regionalCases = cosplayPractices.find(
  (part) => part.id === "international-practice",
).items;
assert.equal(regionalCases.length, 26);
assert.equal(new Set(regionalCases.map((item) => item.city)).size, 26);
assert.ok(
  regionalCases.every((item) => Object.hasOwn(cityPractices, item.city)),
);
assert.equal(Object.keys(cityPractices).length, 42);
const centres = new Set();
for (const [city, { center, rules }] of Object.entries(cityPractices)) {
  assert.ok(center.length === 2 && center.every(Number.isFinite), city);
  assert.ok(Math.abs(center[0]) <= 180 && Math.abs(center[1]) <= 90, city);
  assert.ok(!centres.has(center.join(",")), city);
  centres.add(center.join(","));
  const categories = new Set(
    rules
      .filter(
        (rule) =>
          rule.authority === "operator" &&
          metroEvidenceKinds.includes(rule.metroEvidence),
      )
      .map((rule) => rule.metroEvidence),
  );
  assert.ok(categories.size >= 1, city);
  for (const scope of ["ordinary", "occasion"]) {
    const rulings = rules.filter((rule) => rule.metroScope === scope);
    assert.ok(new Set(rulings.map((rule) => rule.status)).size <= 1, city);
    for (const rule of rulings) {
      const provenance = practiceSources[rule.source].provenance;
      assert.ok(
        provenance?.issuer && Number.isInteger(provenance.year),
        rule.source,
      );
      assert.equal(metroSourceForms[provenance.form]?.length, 5, rule.source);
      assert.equal(rule.authority, "operator", city);
      assert.ok(
        rule.topics.includes("metro") &&
          ["allow", "limit", "bar"].includes(rule.status),
        city,
      );
      assert.equal(
        rule.metroEvidence,
        scope === "ordinary" ? "costume" : "archive",
        city,
      );
    }
  }
}
const rechecked = Object.values(cityPractices).filter(
  (city) => city.metroReview,
);
assert.equal(rechecked.length, 25);
assert.ok(
  rechecked.every(
    (city) =>
      city.metroReview.terms &&
      city.metroReview.language &&
      city.rules.some((rule) => rule.metroEvidence === "general") &&
      practiceSources[city.metroReview.source],
  ),
);
assert.deepEqual(
  rechecked
    .filter((city) => city.rules.some((rule) => rule.metroScope === "occasion"))
    .map((city) => city.names[0])
    .sort(),
  ["Atlanta", "Hangzhou", "Montréal", "São Paulo"].sort(),
);
for (const city of ["berlin", "hamburg", "munich", "vienna"]) {
  assert.ok(
    cityPractices[city].rules.some((rule) => rule.metroEvidence === "general"),
  );
  assert.ok(
    cityPractices[city].rules.some((rule) => rule.authority === "event"),
  );
}
for (const { names, rules } of Object.values(cityPractices)) {
  assert.equal(names.length, 5);
  assert.ok(rules.length);
  for (const rule of rules) {
    assert.equal(rule.summary.length, 5);
    assert.ok(
      rule.summary.every(Boolean) && rule.quote && rule.actor && rule.language,
    );
    assert.ok(Object.hasOwn(practiceSources, rule.source));
    assert.ok(rule.topics.every((topic) => comparisonTopics.includes(topic)));
    assert.ok(["operator", "event"].includes(rule.authority));
  }
}
assert.deepEqual(
  cityPractices.nagoya.rules
    .filter((rule) => rule.topics.includes("metro"))
    .map((rule) => rule.authority),
  ["operator", "event", "event"],
);
assert.ok(
  cityPractices.taipei.rules.some(
    (rule) => rule.source === "taipei" && rule.metroScope === "ordinary",
  ),
);
assert.ok(
  cityPractices["san-diego"].rules.every(
    (rule) =>
      !rule.topics.includes("metro") || rule.metroEvidence === "network",
  ),
);
for (const part of cosplayPractices) {
  assert.equal(practiceNavigation[part.id].length, 5);
  for (const { title, posts, sources: references } of part.items) {
    assert.ok(posts.length || references.length, title);
    for (const key of references) {
      assert.equal(new URL(practiceSources[key].href).protocol, "https:");
    }
    for (const { id } of posts) {
      const capture = sources.find((post) => post.id === id);
      assert.ok(capture?.text.trim(), id);
      assert.equal(capture.language, reviewById.get(id)?.language, id);
      assert.ok(!reviewById.get(id)?.truncated, id);
    }
  }
}
assert.equal(reviewById.size, audit.length);
assert.equal(audit.length, sources.length);
const cultureById = new Map(culture.map((row) => [row.id, row]));
for (const post of sources) {
  const reading = readingFor(post.id);
  assert.equal(
    Boolean(reading.topic.length),
    Boolean(post.text.trim()),
    post.id,
  );
  assert.equal(new Set(reading.topic).size, reading.topic.length);
  for (const topic of reading.topic)
    assert.equal(topicNames[topic]?.length, 5, topic);
  for (const subject of subjects) {
    const value = positionFor(reading, subject);
    assert.ok(positionsFor(subject).includes(value));
    assert.equal(positionNames[value]?.length, 5);
    if (value !== "unrated")
      assert.ok(
        reading.topic.some((key) => subjectByTopic[key] === subject),
        post.id,
      );
  }
}
assert.deepEqual(readingFor("2128451315038630351").positions, {
  wear: "wear_against",
  attacks: "attacks_against",
});
assert.equal(
  positionFor(readingFor("2128909625000910919"), "shoot"),
  "unrated",
);
assert.equal(
  positionFor(readingFor("2128434484592927229"), "rights"),
  "rights_against",
);
const readableRows = sources
  .filter((post) => post.text.trim())
  .map((post) => ({
    ...post,
    topic: readingFor(post.id).topic,
    stance: positionFor(readingFor(post.id), "wear"),
    language: reviewById.get(post.id)?.language ?? post.language,
  }));
const overviewRows = readableRows.map((post) => ({
  ...readingFor(post.id),
  language: post.language,
  tone: post.tone,
}));
for (const subject of subjects) {
  for (const metric of ["stance", "tone"]) {
    const { all, languages } = overviewGroups(overviewRows, subject, metric);
    assert.equal(
      all.total,
      languages.reduce((n, group) => n + group.total, 0),
    );
    for (const bucket of [all, ...languages]) {
      assert.equal(bucket.total, sum([...bucket.counts.values()]));
      for (const [key, count] of bucket.counts) {
        const slice = { subject, metric, language: bucket.language, key };
        assert.equal(
          overviewRows.filter((row) => matchesSlice(row, slice)).length,
          count,
        );
      }
    }
  }
}
const wearOverview = overviewGroups(overviewRows, "wear", "stance").all;
assert.equal(wearOverview.total, 151);
assert.equal(wearOverview.counts.get("wear_against"), 60);
const rightsCase = {
  subject: "rights",
  metric: "stance",
  language: "ja",
  key: "rights_against",
};
assert.deepEqual(
  readableRows
    .filter((_, i) => matchesSlice(overviewRows[i], rightsCase))
    .map((p) => p.id),
  ["2128434484592927229"],
);
const bilingual = { ...emptyFilters, languages: ["ja", "ko"] };
const pair = readableRows.filter((post) =>
  inScope(post, bilingual, "language"),
);
assert.equal(pair.length, 414);
const pairCounts = histogram(pair, "language", "stance", positionsFor("wear"));
assert.equal(sum(pairCounts.ja), 412);
assert.equal(sum(pairCounts.ko), 2);
assert.equal(
  readableRows.filter((post) => inScope(post, emptyFilters, "topic")).length,
  643,
);
assert.equal(
  readableRows.filter((p) =>
    inScope(p, { ...emptyFilters, stance: "stated" }, "language"),
  ).length,
  95,
);
const narrowed = {
  ...bilingual,
  topic: "norms",
  tone: "0",
  stance: "wear_against",
};
const selectedPosts = readableRows.filter((post) =>
  inScope(post, narrowed, "topic"),
);
assert.equal(selectedPosts.length, 11);
assert.deepEqual(
  histogram(selectedPosts, "topic", "language", ["ja", "ko"], narrowed.topic),
  { norms: [11, 0] },
);
assert.equal(
  readableRows.filter((post) =>
    inScope(post, { ...narrowed, languages: ["ko"] }, "language"),
  ).length,
  0,
);
const categories = Object.values(cultureViews).flat();
assert.equal(culture.length, 665);
assert.equal(cultureById.size, sources.length);
assert.equal(categories.length, new Set(categories).size);
assert.deepEqual(categories.toSorted(), Object.keys(cultureLabels).toSorted());
for (const label of Object.values(cultureLabels)) {
  assert.equal(label.length, 5);
  assert.ok(label.every((value) => value.trim()));
}
const culturalCounts = Object.groupBy(culture, (post) => post.reading);
assert.deepEqual(
  Object.fromEntries(
    categories.map((key) => [key, culturalCounts[key]?.length]),
  ),
  {
    other: 221,
    resistExclusion: 11,
    conditionalWelcome: 18,
    restrict: 91,
    stereotype: 37,
    accept: 42,
    adapt: 40,
    questionRules: 45,
    conditionalExit: 18,
    report: 40,
    uncertain: 29,
    inviteHome: 1,
    invite: 2,
    mock: 5,
    missing: 22,
    leave: 20,
    redirect: 16,
    belonging: 5,
    figurative: 2,
  },
);
for (const { id } of cosplayObservation.cultureReview.sources)
  assert.ok(cultureById.has(id));
for (const [reading, language] of [
  ["inviteHome", "zh"],
  ["invite", "zh"],
  ["mock", "ja"],
  ["figurative", "zh"],
]) {
  for (const post of culturalCounts[reading]) {
    assert.equal(reviewById.get(post.id)?.language, language);
    assert.ok(post.reason?.trim());
  }
}
assert.equal(cultureById.get("2129454692698816904").reading, "inviteHome");
assert.ok(cultureById.get("2129454692698816904").cue.includes("我们"));
for (const id of ["2129402303480275051", "2129122772937027883"])
  assert.equal(cultureById.get(id).reading, "invite");
assert.equal(cultureById.get("2128710312882802897").reading, "report");
assert.equal(cultureById.get("2128516634403107033").reading, "mock");
assert.equal(cultureById.get("2128851343020642809").reading, "other");
for (const source of sources) {
  const reading = cultureById.get(source.id);
  assert.ok(reading && categories.includes(reading.reading), source.id);
  assert.equal(reading.reading === "missing", !source.text.trim(), source.id);
  if (cultureViews.invitations.includes(reading.reading))
    assert.ok(reading.cue?.trim(), source.id);
  if (reading.cue) assert.ok(source.text.includes(reading.cue), source.id);
  const post = reviewById.get(source.id);
  assert.ok(
    post?.note?.trim() && Object.hasOwn(auditClaims, post.claim),
    source.id,
  );
  assert.deepEqual(post.topics, source.topic, source.id);
  assert.equal(post.hostile, source.tone === 0, source.id);
  if (post.hostile) assert.ok(post.targets.length > 0, source.id);
  assert.ok(
    post.targets.every((target) => Object.hasOwn(auditTargets, target)),
    source.id,
  );
}
assert.equal(
  audit.filter((post) => !post.hostile && post.targets.length).length,
  9,
);
assert.equal(audit.filter((post) => post.truncated).length, 15);
assert.equal(audit.filter((post) => post.claim === "U").length, 22);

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
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, `Missing document title for ${path}`);
  assert.ok(head.includes(`property="og:title" content="${title}"`), path);
  assert.ok(head.includes(`name="twitter:title" content="${title}"`), path);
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

function readableMain(html, path) {
  const main = html
    .match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]
    ?.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  assert.ok(main, `Missing main content for ${path}`);
  assert.match(
    main,
    /<h1\b[^>]*>[\s\S]+?<\/h1>/,
    `Missing main heading for ${path}`,
  );
  return main;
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
  const homeMain = readableMain(html, "/");
  assert.match(homeMain, /Code, tools &amp; little experiments/);
  assert.ok(homeMain.includes('href="/projects/panel-tools"'));
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert.ok(head?.includes(`rel="icon" href="${faviconPath}"`));
  assert.ok(
    structuredData(html).some(
      (node) =>
        node["@type"] === "WebSite" && node.url === "https://kiochan.one/",
    ),
  );
  assert.ok(html.indexOf("Panel Tools") < html.indexOf('id="home-about"'));
  assert.match(html, /href="\/projects"/);
  assert.match(html, /Skip to content/);
  const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
  assert.ok(header);
  const mainNavigation = header.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(mainNavigation);
  assert.deepEqual(
    [...mainNavigation.matchAll(/href="([^"]+)"/g)].map((match) => match[1]),
    ["/projects", "/lab", "/observations", "/about", "/contact"],
  );
  assert.ok(!header.includes('href="/notes"'));
  assert.ok(!html.includes('href="/notes'));
  const routes = [
    ["/lab", "Small ideas. Open tabs"],
    ["/lab/liquid", "Start simulation"],
    [galleryPath, "Compare SVG takes"],
    ...modelRoutes.map(({ slug, name }) => [modelPath(slug), name]),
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
    ["/observations", "Social Observations"],
    [cosplayObservation.path, cosplayObservation.cutoffLabel],
    ...Object.entries({
      zh: "东京列车上的 Cosplay",
      ja: "東京の電車でのコスプレ",
      de: "Cosplay in einem Zug in Tokio",
      ko: "도쿄 전철 안의 코스프레",
    }).map(([locale, title]) => [
      `${cosplayObservation.path}/${locale}`,
      title,
    ]),
    ...reportLocales.map((locale, i) => [
      cityPath(locale),
      observationViews.cityTitle[i],
    ]),
    [cosplayObservation.dashboard.path, "Compare reactions"],
    [cosplayObservation.data.path, "Browse all third-party posts by language"],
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
    if (/^\/(?:observations|lab)(?:\/|$)/.test(path)) {
      assert.ok(
        body.includes('aria-haspopup="dialog"') &&
          body.includes('id="share-page-url"'),
        path,
      );
    }
    const language = reportLocaleForPath(path);
    const cityLocale = cityLocaleForPath(path);
    if (path.startsWith("/observations")) {
      for (const part of [
        { path: reportPath(cityLocale ?? language ?? "en") },
        cosplayObservation.dashboard,
        cosplayObservation.data,
      ]) {
        assert.ok(body.includes(`href="${part.path}"`), part.path);
      }
    }
    if (cityLocale) {
      const index = reportLocales.indexOf(cityLocale);
      assert.ok(
        !body.includes('id="reaction-comparison"') &&
          !body.includes("<article"),
        path,
      );
      const head = body.split("</head>")[0];
      for (const locale of reportLocales)
        assert.ok(
          head.includes(`href="https://kiochan.one${cityPath(locale)}"`),
          locale,
        );
      const tables =
        body
          .match(/<table\b[^>]*>[\s\S]*?<\/table>/g)
          ?.filter((html) => html.includes('data-city="')) ?? [];
      const table = tables.join("");
      const listed = tables[0];
      assert.ok(table, path);
      assert.ok(
        body.includes('id="practice-globe"') &&
          body.includes(comparisonLabels.globeTitle[index]),
        path,
      );
      const picker = body.match(
        /<select id="globe-city"[\s\S]*?<\/select>/,
      )?.[0];
      assert.ok(picker, path);
      assert.equal(
        (table.match(/data-city="/g) ?? []).length,
        Object.keys(cityPractices).length,
      );
      assert.ok(
        table.includes(comparisonLabels.operator[index]) &&
          table.includes(comparisonLabels.event[index]),
        path,
      );
      for (const city of Object.keys(cityPractices)) {
        const mapped = cityPractices[city].rules.some(
          (rule) =>
            rule.metroScope === "ordinary" && rule.authority === "operator",
        );
        assert.equal(picker.includes(`value="${city}"`), mapped, city);
        assert.equal(listed.includes(`data-city="${city}"`), mapped, city);
        assert.ok(table.includes(`id="practice-city-${city}"`), city);
        const row = table.split(`data-city="${city}"`)[1]?.split("</tbody>")[0];
        assert.ok(row?.includes(cityPractices[city].names[index]), city);
        for (const rule of cityPractices[city].rules) {
          assert.ok(
            row.includes(
              `href="${practiceSources[rule.source].href.replaceAll("&", "&amp;")}"`,
            ),
            rule.source,
          );
          assert.ok(
            row.includes(`lang="${rule.language}"`) &&
              row.includes('translate="no"'),
            city,
          );
          if (rule.metroScope === "ordinary") {
            const { issuer, form, year } =
              practiceSources[rule.source].provenance;
            assert.ok(
              row.includes(
                [issuer, metroSourceForms[form][index], year].join(" · "),
              ),
              rule.source,
            );
          }
          if (rule.metroEvidence) {
            assert.ok(
              row.includes(
                rule.quote
                  .replaceAll("&", "&amp;")
                  .replaceAll('"', "&quot;")
                  .replaceAll("'", "&#x27;")
                  .replaceAll("<", "&lt;")
                  .replaceAll(">", "&gt;"),
              ),
              rule.source,
            );
          }
        }
      }
      for (const entry of regionalCases) {
        for (const key of entry.sources)
          assert.ok(
            body.includes(
              `href="${practiceSources[key].href.replaceAll("&", "&amp;")}"`,
            ),
            key,
          );
        for (const { id } of entry.posts)
          assert.ok(body.includes(`href="https://x.com/i/status/${id}"`), id);
      }
    }
    if (language) {
      assert.ok(body.includes(`href="${cityPath(language)}"`), path);
      assert.doesNotMatch(
        body,
        /id="(?:practice-globe|practice-topic|reaction-comparison|globe-city|archive-results|question-[a-z]+)"|data-city="/,
      );
      const cover = body.match(
        /<figure\b[^>]*>\s*<img\b([^>]+)>\s*<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/,
      );
      assert.ok(cover, path);
      assert.ok(
        cover[1].includes(`src="${cosplayObservation.cover.src}"`),
        path,
      );
      assert.match(cover[1], /alt="[^"]*Vesna[^"]*"/);
      const disclosure = {
        en: "AI-generated illustration",
        zh: "AI 示意图",
        ja: "AI生成イラスト",
        de: "KI-generierte Illustration",
        ko: "AI가 그린 삽화",
      };
      assert.ok(cover[2].includes(disclosure[language]), path);
      assert.ok(
        cover[2].includes(`href="${cosplayObservation.sources.original}"`),
        path,
      );
    }
    if (language && language !== "en") {
      const head = body.split("</head>")[0];
      assert.ok(
        body.includes(`<article`) && body.includes(`lang="${language}"`),
        path,
      );
      assert.ok(
        head.includes(`rel="canonical" href="https://kiochan.one${path}"`),
        path,
      );
      for (const locale of ["en", "zh", "ja", "de", "ko", "x-default"])
        assert.ok(head.toLowerCase().includes(`hreflang="${locale}"`), path);
      for (const part of cosplayPractices.filter(
        (part) => part.id !== "international-practice",
      ))
        for (const item of part.items)
          for (const { id } of item.posts)
            assert.ok(body.includes(`href="https://x.com/i/status/${id}"`), id);
    }
    if (path === cosplayObservation.data.path) {
      assert.ok(body.includes('id="archive-results"'));
      assert.ok(body.includes('aria-controls="archive-results"'));
      assert.ok(body.includes('translate="no"'));
      for (const post of sources.slice(0, 12)) {
        assert.ok(
          body.includes(`href="https://x.com/i/status/${post.id}"`),
          post.id,
        );
      }
    }
    if (
      path === cosplayObservation.data.path ||
      path === cosplayObservation.dashboard.path
    ) {
      assert.doesNotMatch(
        body,
        /corrected-posts|Posts with corrected language labels|Language corrected/,
      );
      assert.doesNotMatch(
        body,
        /X translation|Has a translation|Earlier display · likely translation|hasTranslation/,
      );
    }
    if (path === cosplayObservation.path) {
      for (const { id, title } of cosplayPractices) {
        assert.ok(body.includes(`id="${id}"`) && body.includes(title), id);
      }
      for (const section of cosplayPractices.filter(
        (part) => part.id !== "international-practice",
      )) {
        for (const item of section.items)
          for (const key of item.sources)
            assert.ok(
              body.includes(
                `href="${practiceSources[key].href.replaceAll("&", "&amp;")}"`,
              ),
              key,
            );
      }
      assert.ok(body.includes("Which text did we analyze?"), path);
      assert.ok(body.includes("Cultural acceptance and exclusion"), path);

      for (const { id } of cosplayObservation.cultureReview.sources)
        assert.ok(body.includes(`https://x.com/i/status/${id}`), id);
      assert.ok(
        body.includes("Copyright infringement and respect are distinct claims"),
        path,
      );
      assert.ok(
        body.includes("https://x.com/i/status/2128434484592927229"),
        path,
      );
    }
    if (path === cosplayObservation.dashboard.path) {
      assert.ok(body.includes(cosplayDashboardCopy.title[0]));
      assert.ok(
        body.includes(
          "665 third-party posts in the archive · 643 with readable text",
        ),
      );
      assert.ok(body.includes('id="discussion-timeline"'));
      for (const date of new Set(sources.map((post) => post.date))) {
        const daily = sources.filter((post) => post.date === date);
        const count = daily.filter((post) => post.text.trim()).length;
        assert.ok(
          body.includes(
            daily.length +
              " third-party posts in the archive · " +
              count +
              " with readable text",
          ),
          date,
        );
      }
      assert.ok(body.includes('id="overview-question"'));
      assert.ok(body.includes("151 posts discuss this topic"));
      assert.ok(body.includes("Compare languages"));
      assert.equal(
        (body.match(/<details name="study-charts"/g) ?? []).length,
        5,
      );
      assert.ok(body.includes(`href="${cityPath("en")}"`));
      assert.ok(body.includes(observationViews.sample[0]));
      assert.ok(
        !body.includes('id="practice-globe"') &&
          !body.includes('id="japan-etiquette"'),
      );
      assert.ok(body.includes("Language, arguments and hostility"), path);
      assert.ok(body.includes('id="culture"'), path);
      assert.doesNotMatch(
        body,
        /Cultural acceptance and exclusion(?:<!-- -->|\s|·)*665/,
      );
      for (const label of [
        "Invitations and dismissal · 64",
        "Acceptance and rules · 247",
        "Belonging and other cases · 354",
        "Full matrix · All 665 posts",
      ])
        assert.ok(body.includes(label), label);
      assert.ok(
        body.includes(
          "The writer speaks as a local and invites her to their own country or region · Chinese · 1 / 43 · 2.3%",
        ),
        path,
      );
      assert.ok(
        body.includes(
          "The writer invites her to visit without saying whether they are local · Chinese · 2 / 43 · 4.7%",
        ),
        path,
      );
      assert.ok(
        body.includes(
          "The writer uses a mock invitation or farewell to send someone away · Japanese · 5 / 412 · 1.2%",
        ),
        path,
      );
      assert.ok(body.includes("82 / 157"), path);
      assert.ok(body.includes("18 / 26"), path);
      assert.ok(
        body.includes("The writer claims public cosplay infringes copyright"),
        path,
      );
      assert.ok(body.includes("Only posts taking a position"), path);
      for (const text of [
        "Language × Stance",
        "Passenger privacy and image sharing",
        "Copyright and licensing",
        "Treatment of the work and its creators",
        "Wearing cosplay in public",
        positionNames.unrated[0],
        "Group posts by",
        "Compare within groups",
        "Swap grouping and comparison",
        "Post languages · Select one or more",
        "Posts in this comparison · 643 of 643",
      ])
        assert.ok(body.includes(text), text);
      assert.ok(!body.includes('value="language:stance"'), path);
      assert.ok(
        body.includes("Each bar shows a share of the posts in its column"),
        path,
      );
      assert.ok(body.includes("Who did hostile posts target?"), path);
      assert.ok(body.includes("Full matrix"), path);
      assert.ok(!body.includes('id="sample-languages"'), path);
      assert.ok(!body.includes('id="archive-results"'), path);
      assert.ok(body.includes('"inLanguage":["en","zh","ja","de","ko"]'), path);
      assert.ok(body.includes("55 of 412 posts"), path);
      assert.ok(body.includes("9 of 412 posts"), path);
      assert.ok(body.includes('aria-controls="matching-posts"'), path);
      assert.ok(body.includes('id="matching-posts-title"'), path);
      assert.ok(body.includes(`href="${cosplayObservation.path}"`), path);
      assert.doesNotMatch(body, /research\.sqlite|posts\.jsonl/);
      assert.doesNotMatch(body, /2128668192620810440|2130213639487721631/);
    }
    if (
      response.headers.get("content-type")?.startsWith("text/html") &&
      path !== "/releases"
    ) {
      const model = modelRoutes.find(({ slug }) => modelPath(slug) === path);
      const imagePath = model
        ? modelCard(model.legacySlug)
        : {
            [galleryPath]: galleryCard,
            "/projects/micopi": "/social/micopi-workbench.jpg",
          }[path];
      verifyMetadata(body, path, imagePath);
      const main = readableMain(body, path);
      if (path === "/projects") {
        assert.ok(main.includes('href="/projects/micopi"'));
      }
      if (path === "/projects/micopi") {
        assert.ok(main.includes(content));
        assert.ok(main.includes('id="releases"'));
      }
      if (path === cosplayObservation.path) {
        assert.ok(main.includes(content));
        assert.ok(main.includes('href="/observations/tokyo-cosplay/zh"'));
      }
      if (path === galleryPath) {
        assert.ok(main.includes(`href="${modelPath(modelRoutes[0].slug)}`));
      }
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
      for (const { slug } of modelRoutes)
        assert.ok(
          body.includes(`(https://kiochan.one${modelPath(slug)})`),
          slug,
        );
      for (const locale of reportLocales)
        assert.ok(
          body.includes(`https://kiochan.one${cityPath(locale)}`),
          locale,
        );
      assert.ok(
        body.includes(`https://kiochan.one${cosplayObservation.data.path}`),
      );
      assert.ok(body.includes(`https://kiochan.one${cosplayObservation.path}`));
      assert.ok(
        body.includes(
          `https://kiochan.one${cosplayObservation.dashboard.path}`,
        ),
      );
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
      for (const observationPath of [
        "/observations",
        cosplayObservation.path,
        cosplayObservation.dashboard.path,
        cosplayObservation.data.path,
        ...reportLocales.map(cityPath),
      ]) {
        assert.ok(
          body.includes(`<loc>https://kiochan.one${observationPath}</loc>`),
        );
      }
      assert.match(response.headers.get("content-type"), /^application\/xml/);
      assert.match(response.headers.get("cache-control"), /no-store/);
      const urls = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
        (match) => match[1],
      );
      assert.ok(urls.includes("https://kiochan.one/"));
      assert.equal(new Set(urls).size, urls.length);
      assert.ok(body.includes("/lab/image-palette"));
      assert.ok(urls.includes("https://kiochan.one/projects/micopi"));
      for (const { slug } of modelRoutes)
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
      for (const { slug, legacySlug, name } of modelRoutes) {
        assert.ok(body.includes(`href="${modelPath(slug)}"`), slug);
        assert.ok(body.includes(name.replaceAll("&", "&amp;")), slug);
        assert.ok(body.includes(`id="${legacySlug}"`), legacySlug);
      }
      const announcedDates = [
        ...body.matchAll(/<time\b[^>]*datetime="([^"]+)"/gi),
      ].map(([, date]) => date);
      assert.deepEqual(
        announcedDates,
        meowRide.models
          .map(({ announcement }) => announcement.date)
          .sort()
          .reverse(),
      );
      assert.doesNotMatch(body, /<iframe\b/);
    }
    const model = modelRoutes.find(({ slug }) => modelPath(slug) === path);
    if (model) {
      const { slug, asset } = model;
      const sourceArchive =
        "sourceArchive" in model ? model.sourceArchive : undefined;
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
      if (sourceArchive) {
        assert.ok(body.includes(`href="/${sourceArchive}"`), path);
        const archive = await fetch(new URL(`/${sourceArchive}`, baseUrl));
        assert.equal(archive.status, 200);
        assert.equal(
          Buffer.from(await archive.arrayBuffer())
            .subarray(0, 4)
            .toString("hex"),
          "504b0304",
        );
      }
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
    ...modelRoutes.map(({ legacySlug }) => [
      modelCard(legacySlug),
      "image/jpeg",
    ]),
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
    const body = await response.text();
    verifyMetadata(body, path);
    assert.ok(readableMain(body, path).includes("Panel Tools"), agent);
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
    assert.equal(response.status, 404, path);
    assert.match(body, /<meta[^>]+name="robots"[^>]+content="noindex"[^>]*>/);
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
  for (const { source, destination } of meowRideLegacyRedirects) {
    const filters = "?provider=OpenAI";
    const response = await fetch(new URL(source + filters, baseUrl), {
      redirect: "manual",
    });
    assert.equal(response.status, 308, source);
    assert.equal(
      response.headers.get("location"),
      destination + filters,
      source,
    );
  }
  const missingRelease = await fetch(new URL("/releases/missing", baseUrl));
  assert.equal(missingRelease.status, 404);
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
