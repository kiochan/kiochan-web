import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";
import {
  emptyFilters,
  histogram,
  inScope,
  sum,
} from "../apps/web/src/app/observations/tokyo-cosplay/dashboard/comparison-model.ts";
import { experiments } from "../apps/web/src/content/lab.ts";
import { massieMessages } from "../apps/web/src/content/massie-ai-messages.ts";
import massieReplies from "../apps/web/src/content/massie-ai-replies.json" with {
  type: "json",
};
import {
  cityPractices,
  comparisonLabels,
  comparisonTopics,
  cosplayArchiveCopy,
  cosplayDashboardCopy,
  cosplayObservation,
  cosplayPractices,
  massieObservation,
  meowRide,
  meowRideLegacyRedirects,
  meowRideModelsByAnnouncement,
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
  internationalLocales,
  massieEditionForPath,
  massiePath,
} from "../apps/web/src/lib/massie-locale.ts";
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
const socialImagePath = "/social/kiochan.png";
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

const massieReplyIds = new Set(massieReplies.map(({ id }) => id));
assert.equal(massieReplyIds.size, massieReplies.length);
for (const reply of massieReplies) {
  assert.match(reply.id, /^\d{19}$/);
  assert.match(reply.handle, /^[A-Za-z0-9_]{1,15}$/);
  assert.ok(Date.parse(reply.date) > Date.parse("2026-12-02T23:05:00Z"));
  assert.ok(["relevant", "recent"].includes(reply.capture));
  if (reply.status === "unavailable") {
    assert.ok(!reply.stance && !reply.tone && !reply.topics, reply.id);
  } else {
    assert.ok(["readable", "partial"].includes(reply.status), reply.id);
    assert.ok(
      Object.hasOwn(massieObservation.filters.stance.labels, reply.stance),
    );
    assert.ok(Object.hasOwn(massieObservation.filters.tone.labels, reply.tone));
    assert.ok(
      reply.topics.length && new Set(reply.topics).size === reply.topics.length,
    );
    assert.ok(
      reply.topics.every((topic) =>
        Object.hasOwn(massieObservation.filters.topic.labels, topic),
      ),
    );
  }
}
for (const { links } of massieObservation.overview) {
  for (const { id } of links) assert.ok(massieReplyIds.has(id), id);
}
const massiePaths = reportLocales.flatMap((locale) => [
  massiePath("article", locale),
  massiePath("dashboard", locale),
]);
for (const locale of reportLocales) {
  const copy = massieMessages[locale];
  for (const { topic, links, paragraphs } of massieObservation.overview) {
    assert.equal(
      copy.overview[topic].sourceLabels.length,
      links.length,
      locale,
    );
    assert.equal(
      copy.overview[topic].paragraphs.length,
      paragraphs.length,
      locale,
    );
  }
  if (locale !== "en") {
    assert.deepEqual(
      Object.keys(copy.summaries).sort(),
      massieReplies
        .filter(({ summary }) => summary)
        .map(({ id }) => id)
        .sort(),
      locale,
    );
  }
}

function editionGroup(path) {
  const massie = massieEditionForPath(path);
  if (massie)
    return {
      locale: massie.locale,
      pathFor: (code) => massiePath(massie.view, code),
      article: massie.view === "article",
    };
  const report = reportLocaleForPath(path);
  if (report) return { locale: report, pathFor: reportPath, article: true };
  const city = cityLocaleForPath(path);
  if (city) return { locale: city, pathFor: cityPath, article: false };
}

function verifyEditions(source, path, sitemap = false) {
  const group = editionGroup(path);
  if (!group) return;
  const { locale, pathFor, article } = group;
  const links = [
    ...source.matchAll(/<(?:xhtml:)?link\b[^>]*rel="alternate"[^>]*>/gi),
  ].map(([tag]) => tag);
  assert.equal(links.length, reportLocales.length + 1, path);
  for (const code of [...reportLocales, "x-default"]) {
    const href = `https://kiochan.one${pathFor(code === "x-default" ? "en" : code)}`;
    const link = links.find((tag) =>
      tag.toLowerCase().includes(`hreflang="${code}"`),
    );
    assert.ok(link?.includes(`href="${href}"`), `${path} · ${code}`);
  }
  if (sitemap) return;
  const graphLocale = (code) =>
    code === "en" ? "en_US" : internationalLocales[code].replace("-", "_");
  assert.ok(
    source.includes(`property="og:locale" content="${graphLocale(locale)}"`),
    path,
  );
  assert.ok(
    source.includes(
      `property="og:type" content="${article ? "article" : "website"}"`,
    ),
    path,
  );
  assert.deepEqual(
    [...source.matchAll(/property="og:locale:alternate" content="([^"]+)"/g)]
      .map(([, value]) => value)
      .sort(),
    reportLocales
      .filter((code) => code !== locale)
      .map(graphLocale)
      .sort(),
    path,
  );
}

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
  assert.equal((head.match(/<title>/g) ?? []).length, 1, path);
  assert.equal((head.match(/name="description"/g) ?? []).length, 1, path);
  const imageAlt = head.match(/property="og:image:alt" content="([^"]+)"/)?.[1];
  assert.ok(
    imageAlt && head.includes(`name="twitter:image:alt" content="${imageAlt}"`),
    path,
  );
  verifyEditions(head, path);
  return { title, description };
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
  assert.equal(
    (main.match(/<h1\b/g) ?? []).length,
    1,
    `One main heading for ${path}`,
  );
  return main;
}

function structuredData(body) {
  return [
    ...body.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
  ].flatMap(([, json]) => {
    const data = JSON.parse(json);
    assert.equal(data["@context"], "https://schema.org");
    return data["@graph"];
  });
}

function internalLinks(html) {
  const markup = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  const links = new Set();
  for (const [, href] of markup.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)) {
    if (href.startsWith("/") || href.startsWith("https://kiochan.one/")) {
      const url = new URL(href, "https://kiochan.one");
      if (url.origin === "https://kiochan.one") links.add(url.pathname);
    }
  }
  return links;
}

function verifyReachable(indexed, urls) {
  // Follow only links present before hydration, including language switches.
  const reached = new Set(["/"]);
  for (const path of reached) {
    for (const href of indexed.get(path)?.links ?? []) reached.add(href);
  }
  for (const url of urls) {
    const path = new URL(url).pathname;
    assert.ok(reached.has(path), `No link path from home to ${path}`);
  }
}

function verifyPageNavigation(body, path) {
  assert.match(body, /<a\b[^>]*href="#main-content"[^>]*>/, path);
  assert.match(body, /<main\b[^>]*id="main-content"[^>]*>/, path);
  const header = body.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
  assert.ok(header, path);
  const nav = header.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav, path);
  const routes = ["/projects", "/lab", "/observations", "/about", "/contact"];
  const footer = body
    .split("</main>")[1]
    ?.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
  assert.ok(footer, path);
  const footerLinks = internalLinks(footer);
  for (const href of ["/", ...routes]) {
    assert.ok(
      footerLinks.has(href),
      `Missing footer link to ${href} on ${path}`,
    );
  }
  const links = [...nav.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
  assert.deepEqual(
    links.map((tag) => tag.match(/href="([^"]+)"/)?.[1]),
    routes,
    path,
  );
  for (const [index, href] of routes.entries()) {
    const expected =
      href === path
        ? "page"
        : path.startsWith(`${href}/`)
          ? "location"
          : undefined;
    assert.equal(
      links[index].match(/aria-current="([^"]+)"/)?.[1],
      expected,
      path,
    );
  }
  const brand = header.match(/<a\b[^>]*href="\/"[^>]*>/)?.[0];
  assert.ok(brand, path);
  assert.equal(brand.includes('aria-current="page"'), path === "/", path);

  const main = readableMain(body, path);
  if (path === "/") {
    assert.doesNotMatch(main, /aria-label="Breadcrumb navigation"/);
    return;
  }
  const trail = main.match(/<nav\b[^>]*>\s*<ol\b/);
  assert.ok(trail && trail.index < main.indexOf("<h1"), path);
  if (path === "/lab" || path.startsWith("/lab/")) {
    const menus = [
      ...main.matchAll(
        /<nav\b[^>]*aria-label="Lab projects"[^>]*>([\s\S]*?)<\/nav>/g,
      ),
    ];
    const selected = path.split("/").slice(0, 3).join("/");
    const expectedMenus =
      path === "/lab" ? 0 : selected === galleryPath ? 1 : 2;
    assert.equal(menus.length, expectedMenus, path);
    const routes = ["/lab", ...experiments.map(({ slug }) => `/lab/${slug}`)];
    for (const [, menu] of menus) {
      const links = [...menu.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
      assert.deepEqual(
        links.map((tag) => tag.match(/href="([^"]+)"/)?.[1]),
        routes,
        path,
      );
      const active = links.filter((tag) => tag.includes("aria-current="));
      assert.equal(active.length, 1, path);
      assert.ok(active[0].includes(`href="${selected}"`), path);
      assert.ok(
        active[0].includes(
          `aria-current="${selected === path ? "page" : "location"}"`,
        ),
        path,
      );
    }
  }
  if (!path.startsWith("/observations")) return;

  const massie = massieEditionForPath(path);
  const locale =
    massie?.locale ??
    cityLocaleForPath(path) ??
    reportLocaleForPath(path) ??
    "en";
  const studies = [
    [massiePath("article", locale), massiePath("dashboard", locale)],
    [
      reportPath(locale),
      cosplayObservation.dashboard.path,
      cityPath(locale),
      cosplayObservation.data.path,
    ],
  ];
  const index = path === "/observations";
  const expected = index
    ? studies
    : studies.filter((pages) => pages.includes(path));
  const menus = [
    ...main.matchAll(
      /<nav\b[^>]*data-study-navigation="(index|sections)"[^>]*>[\s\S]*?<\/nav>/g,
    ),
  ];
  assert.equal(menus.length, index ? 2 : 1, path);
  for (const [i, menu] of menus.entries()) {
    assert.equal(menu[1], index ? "index" : "sections", path);
    if (!index)
      assert.ok(
        menu.index > trail.index && menu.index < main.indexOf("<h1"),
        path,
      );
    const items = [...menu[0].matchAll(/<a\b[^>]*>/g)].map(([tag]) => ({
      href: tag.match(/href="([^"]+)"/)?.[1],
      active: tag.includes('aria-current="page"'),
    }));
    assert.deepEqual(
      items,
      expected[i].map((href) => ({ href, active: href === path })),
      path,
    );
  }
}

function verifyBreadcrumbs(body, path, parents, { locale = "en", name } = {}) {
  const label = {
    en: "Breadcrumb navigation",
    zh: "面包屑导航",
    ja: "パンくずリスト",
    de: "Navigationspfad",
    ko: "탐색 경로",
  }[locale];
  const trails = [
    ...readableMain(body, path).matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/g),
  ].filter(([nav]) => nav.includes(`aria-label="${label}"`));
  assert.equal(trails.length, 1, path);
  const [[trail]] = trails;
  assert.match(trail, /<ol\b/, path);
  assert.deepEqual(
    [...trail.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(([, href]) => href),
    parents,
    path,
  );
  const current = [
    ...trail.matchAll(/<li\b[^>]*aria-current="page"[^>]*>([\s\S]*?)<\/li>/g),
  ];
  assert.equal(current.length, 1, path);
  assert.doesNotMatch(current[0][1], /<a\b/, path);
  const schema = structuredData(body).filter(
    (node) => node["@type"] === "BreadcrumbList",
  );
  const indexed = name !== "Page not found";
  assert.equal(schema.length, Number(indexed), path);
  if (indexed) {
    assert.deepEqual(
      schema[0].itemListElement.map(({ item, position }) => [item, position]),
      [...parents, path].map((route, index) => [
        `https://kiochan.one${route}`,
        index + 1,
      ]),
      path,
    );
    if (name) assert.equal(schema[0].itemListElement.at(-1).name, name, path);
  }
  const currentName = name ?? schema[0]?.itemListElement.at(-1).name;
  assert.ok(currentName, path);
  assert.ok(
    current[0][1].includes(
      `>${currentName
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#x27;")}</span>`,
    ),
    path,
  );
}

function verifyRouteBreadcrumbs(body, path) {
  const parents = ["/"];
  const massie = massieEditionForPath(path);
  const city = cityLocaleForPath(path);
  const report = reportLocaleForPath(path);
  const locale = massie?.locale ?? city ?? report ?? "en";
  const index = reportLocales.indexOf(locale);
  let name;

  if (massie) {
    parents.push("/observations");
    const copy = massieMessages[locale];
    name = copy.name;
    if (massie.view === "dashboard") {
      parents.push(massiePath("article", locale));
      name = copy.dashboard.name;
    }
  } else if (path.startsWith(`${cosplayObservation.path}/`) || report) {
    parents.push("/observations");
    name = observationViews.study[index];
    if (!report) parents.push(reportPath(locale));
    if (city) {
      parents.push(cosplayObservation.dashboard.path);
      name = observationViews.cities[index];
    } else if (path === cosplayObservation.data.path) {
      name = cosplayArchiveCopy.data[index];
    } else if (path === cosplayObservation.dashboard.path) {
      name = cosplayArchiveCopy.charts[index];
    }
  } else if (path.startsWith("/lab/")) {
    parents.push("/lab");
    if (path.startsWith(`${galleryPath}/`)) parents.push(galleryPath);
    if (path === "/lab/texture-array/app") parents.push("/lab/texture-array");
  } else if (path.startsWith("/projects/")) {
    parents.push("/projects");
  }

  verifyBreadcrumbs(body, path, parents, { locale, name });
}

async function verify() {
  const page = await fetch(baseUrl, { signal: AbortSignal.timeout(10_000) });
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /Code, tools &amp; little experiments/);
  assert.ok(!html.includes("emerald-monolith"));
  assert.ok(html.includes('aria-label="Terminal command"'));
  const indexed = new Map();
  const sitemap = new Set();
  function recordPage(document, path, imagePath) {
    const meta = verifyMetadata(document, path, imagePath);
    for (const [previous, other] of indexed) {
      assert.notEqual(
        meta.title,
        other.title,
        `Duplicate title for ${path} and ${previous}`,
      );
      assert.notEqual(
        meta.description,
        other.description,
        `Duplicate description for ${path} and ${previous}`,
      );
    }
    const nodes = structuredData(document);
    const canonical = `https://kiochan.one${path}`;
    const pages = nodes.filter((node) => node["@id"] === canonical);
    assert.equal(pages.length, 1, `Expected a single page entity for ${path}`);
    const [page] = pages;
    assert.equal(page.url, canonical, path);
    assert.match(page["@type"], /^(Web|Profile|Collection|Contact)Page$/, path);
    if (page.mainEntity?.["@id"]) {
      assert.ok(
        nodes.some((node) => node["@id"] === page.mainEntity["@id"]),
        `Missing main entity for ${path}`,
      );
    }
    const trail = nodes.find((node) => node["@type"] === "BreadcrumbList");
    if (path === "/") {
      assert.equal(trail, undefined);
      assert.equal(page.breadcrumb, undefined);
    } else {
      assert.equal(trail?.["@id"], `${canonical}#breadcrumb`, path);
      assert.equal(page.breadcrumb?.["@id"], trail["@id"], path);
    }
    const main = readableMain(document, path);
    if (["/lab", "/projects", "/observations"].includes(path)) {
      assert.equal(page["@type"], "CollectionPage", path);
      const list = page.mainEntity;
      assert.ok(list?.itemListElement.length > 0, path);
      assert.equal(list.numberOfItems, list.itemListElement.length, path);
      for (const [index, { url, position }] of list.itemListElement.entries()) {
        assert.equal(position, index + 1, path);
        assert.equal(new URL(url).origin, "https://kiochan.one", path);
        assert.ok(main.includes(`href="${new URL(url).pathname}"`), url);
      }
    }
    const group = editionGroup(path);
    if (group) {
      assert.equal(page.inLanguage, group.locale, path);
      if (group.article) {
        const article = nodes.find((node) => node["@type"] === "Article");
        assert.equal(article?.inLanguage, group.locale, path);
        assert.equal(article.mainEntityOfPage?.["@id"], canonical, path);
        assert.equal(article["@id"], page.mainEntity["@id"], path);
        assert.equal(
          article.translationOfWork?.["@id"],
          group.locale === "en"
            ? undefined
            : `https://kiochan.one${group.pathFor("en")}#article`,
          path,
        );
      }
      assert.ok(main.includes(`lang="${group.locale}"`), path);
      const anchors = [
        ...document.matchAll(/<a\b[^>]*hreflang="[^"]+"[^>]*>/gi),
      ].map(([tag]) => tag);
      for (const locale of reportLocales) {
        assert.ok(
          anchors.some(
            (tag) =>
              tag.toLowerCase().includes(`hreflang="${locale}"`) &&
              tag.includes(`href="${group.pathFor(locale)}"`),
          ),
          path,
        );
      }
    }
    indexed.set(path, { ...meta, links: internalLinks(document) });
  }
  recordPage(html, "/");
  verifyPageNavigation(html, "/");
  const homeMain = readableMain(html, "/");
  assert.match(homeMain, /Code, tools &amp; little experiments/);
  assert.ok(homeMain.includes('href="/projects/panel-tools"'));
  for (const study of [massieObservation, cosplayObservation]) {
    assert.ok(homeMain.includes(`href="${study.path}"`), study.path);
  }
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
    ["/projects/micopi", "Why I’m building MiCoPi"],
    ["/releases", "Panel Tools"],
    [
      "/projects/panel-tools",
      "Photoshop runtime compatibility has not been verified.",
    ],
    ["/projects/kio-color-picker", "Kio Color Picker"],
    ["/projects/run-actions", "Run Actions CEP"],
    ["/about", "Kiochan"],
    ["/observations", "Social Observations"],
    ...reportLocales.flatMap((locale) => [
      [
        massiePath("article", locale),
        massieMessages[locale].overview.media.title,
      ],
      [massiePath("dashboard", locale), massieMessages[locale].ui.byArgument],
    ]),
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
    if (response.headers.get("content-type")?.startsWith("text/html")) {
      const canonical = new URL(response.url).pathname;
      verifyPageNavigation(body, canonical);
      verifyRouteBreadcrumbs(body, canonical);
    }
    const language = reportLocaleForPath(path);
    const cityLocale = cityLocaleForPath(path);
    if (
      path.startsWith("/observations") &&
      !path.startsWith(massieObservation.path)
    ) {
      const locale = cityLocale ?? language ?? "en";
      for (const destination of [
        reportPath(locale),
        cosplayObservation.dashboard.path,
        cityPath(locale),
        cosplayObservation.data.path,
      ]) {
        if (destination !== path) {
          assert.ok(body.includes(`href="${destination}"`), destination);
        }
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
      recordPage(body, path, imagePath);
      const main = readableMain(body, path);
      const massieEdition = massieEditionForPath(path);
      if (path === "/observations") {
        assert.ok(main.includes(`href="${massieObservation.path}"`), path);
        assert.ok(
          main.includes(`href="${massieObservation.dashboard.path}"`),
          path,
        );
      }
      if (massieEdition?.view === "article") {
        const dashboardPath = massiePath("dashboard", massieEdition.locale);
        assert.ok(main.includes(`href="${massieObservation.source}"`), path);
        assert.ok(main.includes(`href="${dashboardPath}"`), path);
        assert.ok(main.includes('id="method"'), path);
        assert.ok(
          main.includes(`${dashboardPath}?topic=accountability#arguments`),
          path,
        );
        assert.ok(
          main.includes(
            'href="https://x.com/jungle788/status/2130625636561822144"',
          ),
          path,
        );
      }
      if (massieEdition?.view === "dashboard") {
        const { locale } = massieEdition;
        const copy = massieMessages[locale];
        assert.ok(
          main.includes(`href="${massiePath("article", locale)}"`),
          path,
        );
        assert.ok(main.includes('id="discussion-timeline"'), path);
        assert.ok(
          main.includes(copy.filters.topic.labels.accountability),
          path,
        );
        assert.ok(main.includes(copy.filters.stance.title), path);
        const distribution = main.match(
          /<section\b[^>]*aria-labelledby="massie-stance-title"[^>]*>([\s\S]*?)<\/section>/,
        )?.[1];
        assert.ok(distribution, path);
        const coded = massieReplies.filter(
          (reply) => reply.status !== "unavailable",
        );
        const percent = new Intl.NumberFormat(internationalLocales[locale], {
          style: "percent",
          maximumFractionDigits: 0,
        });
        const controls = [
          ...distribution.matchAll(
            /<button\b[^>]*aria-controls="massie-results"[^>]*>([\s\S]*?)<\/button>/g,
          ),
        ].map(([, body]) => body.replace(/<[^>]+>/g, "").replace(/\s+/g, ""));
        for (const [stance, label] of Object.entries(
          copy.filters.stance.labels,
        )) {
          const count = coded.filter((reply) => reply.stance === stance).length;
          const value = `${label}${count}${percent.format(count / coded.length)}`;
          assert.ok(
            controls.includes(value.replace(/\s+/g, "")),
            `${path} · ${value}`,
          );
        }
        assert.ok(main.includes(copy.ui.matching), path);
        assert.ok(main.includes('aria-controls="massie-results"'), path);
        assert.ok(main.includes(String(massieReplies.length)), path);
        for (const { id, handle } of massieReplies.slice(0, 12)) {
          assert.ok(
            main.includes(`href="https://x.com/${handle}/status/${id}"`),
          );
        }
        assert.match(main, /<blockquote lang="en"[^>]*>/, path);
        assert.ok(main.includes("This is the most based take on AI"), path);
      }
      if (path === "/projects") {
        assert.ok(main.includes('href="/projects/micopi"'));
        assert.doesNotMatch(
          main,
          /href="\/projects\/micopi#(dev|prod|releases)"/,
        );
      }
      if (path === "/projects/micopi") {
        assert.ok(main.includes(content));
        const note = main.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1];
        assert.ok(note?.includes("Mind · Color · Pixel"));
        assert.ok(
          note.includes("I believe technology should make drawing easier."),
        );
        const links = [...note.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(
          ([, href]) => href,
        );
        assert.deepEqual(links, [
          "https://esora.one/tools/micopi",
          "https://github.com/kiochan/MiCoPi",
        ]);
        assert.doesNotMatch(main, /id="releases"|\/downloads\/micopi\/|<img\b/);
        const app = structuredData(body).find(
          (node) => node["@type"] === "SoftwareApplication",
        );
        assert.deepEqual(app?.sameAs, links);
        assert.equal(app.softwareVersion, undefined);
        assert.equal(app.workExample, undefined);
        assert.equal(app.downloadUrl, undefined);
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
      const directory = [...body.matchAll(/^- \[.*?\]\(([^)]+)\)/gm)].map(
        ([, href]) => href,
      );
      assert.equal(directory.length, sitemap.size, path);
      assert.deepEqual(new Set(directory), sitemap, path);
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
        ...massiePaths,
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
      for (const url of urls) sitemap.add(url);
      assert.equal(sitemap.size, urls.length);
      verifyReachable(indexed, urls);
      for (const path of indexed.keys())
        assert.ok(urls.includes(`https://kiochan.one${path}`), path);
      for (const [, url, annotations] of body.matchAll(
        /<url><loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g,
      )) {
        const location = new URL(url);
        assert.equal(location.origin, "https://kiochan.one");
        assert.ok(!location.search && !location.hash, url);
        verifyEditions(annotations, location.pathname, true);
      }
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
      const main = readableMain(body, path);
      assert.match(main, /Compare features<\/button>/);
      assert.match(
        main,
        /Make me a cute webpage using SVG that shows a catgirl riding a bicycle\./,
      );
      for (const { slug, legacySlug, name } of modelRoutes) {
        assert.ok(main.includes(`href="${modelPath(slug)}"`), slug);
        assert.ok(main.includes(name.replaceAll("&", "&amp;")), slug);
        assert.ok(main.includes(`id="${slug}"`), slug);
        assert.ok(main.includes(`id="${legacySlug}"`), legacySlug);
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
      const main = readableMain(body, path);
      const frames = [...main.matchAll(/<iframe\b[^>]*>/g)];
      assert.equal(frames.length, 1, path);
      const [frame] = frames;
      assert.match(frame[0], /sandbox="allow-scripts allow-downloads"/, path);
      assert.ok(frame[0].includes(`src="/${asset}.html"`), path);
      const controls = main.slice(0, frame.index);
      assert.ok(
        [...controls.matchAll(/<summary\b[^>]*>[\s\S]*?<\/summary>/g)].some(
          ([summary]) => summary.includes("Switch model"),
        ),
        `Missing model picker above the demo on ${path}`,
      );
      const order = meowRideModelsByAnnouncement;
      const index = order.indexOf(model);
      const links = [...controls.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
      for (const [rel, offset] of [
        ["prev", -1],
        ["next", 1],
      ]) {
        const neighbor = order[(index + offset + order.length) % order.length];
        assert.ok(
          links.some(
            (link) =>
              link.includes(`rel="${rel}"`) &&
              link.includes(`href="${modelPath(neighbor.slug)}"`),
          ),
          `Missing ${rel} link to ${neighbor.slug} on ${path}`,
        );
      }
      const actions = [...main.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
      assert.ok(
        actions.some(
          (link) =>
            link.includes(`href="/${asset}.html"`) &&
            link.includes('target="_blank"') &&
            link.includes('rel="noopener"'),
        ),
        `Missing standalone demo link for ${path}`,
      );
      const download = sourceArchive ?? `${asset}.html`;
      assert.ok(
        actions.some(
          (link) =>
            link.includes(`href="/${download}"`) && /\sdownload\b/.test(link),
        ),
        `Missing source download for ${path}`,
      );
      assert.ok(body.includes("Open demo in a new tab"), path);
      assert.ok(body.includes(`href="${galleryPath}#${slug}"`), path);
      const belowDemo = main.slice(frame.index + frame[0].length);
      const comparison = belowDemo.match(
        /<table\b[^>]*aria-labelledby="compare-rides"[^>]*>([\s\S]*?)<\/table>/,
      )?.[1];
      assert.ok(comparison, `Missing static feature table for ${slug}`);
      assert.ok(comparison.includes(model.name), slug);
      assert.equal(comparison.match(/<th\b[^>]*scope="col"/g)?.length, 3, slug);
      for (const key of meowRide.interactions) {
        const row = comparison
          .split("</tr>")
          .find((row) => row.includes(`>${key}</th>`));
        const value = model.controls[key];
        const expected =
          value === true ? "Available" : value || "No dedicated control";
        assert.ok(
          row?.split("</td>")[0].includes(expected),
          `${slug} · ${key}`,
        );
      }
      assert.ok(
        belowDemo.includes(`href="${galleryPath}?view=table#${slug}"`),
        slug,
      );
      assert.match(
        belowDemo,
        /<figcaption\b[^>]*>Original prompt<\/figcaption>/,
        path,
      );
      assert.match(
        belowDemo,
        /Make me a cute webpage using SVG that shows a catgirl riding a bicycle\./,
        path,
      );
      const source = await fetch(new URL(`/${asset}.html`, baseUrl));
      assert.equal(source.status, 200);
      assert.equal(source.headers.get("x-robots-tag"), "noindex", asset);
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
      assert.doesNotMatch(
        readableMain(body, path),
        /Switch experiment|aria-label="Lab sidebar"/,
      );
      const cards = [
        ...body.matchAll(
          /<article\b[^>]*data-lab-card="([^"]+)"[^>]*>[\s\S]*?<\/article>/g,
        ),
      ];
      assert.deepEqual(
        cards.map(([, slug]) => slug),
        experiments.map(({ slug }) => slug),
      );
      for (const [card, slug] of cards) {
        assert.ok(card.includes(`href="/lab/${slug}"`), slug);
        assert.match(card, /<svg\b/, slug);
        assert.doesNotMatch(card, /<button\b|Illustrated preview/, slug);
      }
    }
    if (path.startsWith("/lab/")) {
      const main = readableMain(body, path);
      assert.equal(
        main.includes('aria-label="Lab sidebar"'),
        path !== galleryPath && !model,
        path,
      );
      const trail = main.indexOf('aria-label="Breadcrumb navigation"');
      const heading = main.indexOf("<h1");
      assert.ok(trail >= 0 && heading > trail, path);
      const switcher = main.slice(trail, heading);
      assert.match(switcher, /<summary\b[^>]*>[\s\S]*?Switch experiment/, path);
      assert.match(switcher, /<nav\b[^>]*aria-label="Lab projects"/, path);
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
    [socialImagePath, "image/png"],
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
    const data = Buffer.from(await response.arrayBuffer());
    if (contentType === "image/png") {
      assert.equal(data.toString("ascii", 12, 16), "IHDR", path);
      const size = path === faviconPath ? [96, 96] : [1200, 630];
      assert.deepEqual(
        [data.readUInt32BE(16), data.readUInt32BE(20)],
        size,
        path,
      );
    } else {
      assert.equal(data.readUInt16BE(0), 0xffd8, path);
      // Skip JPEG segments up to the baseline or progressive frame header.
      let offset = 2;
      while (
        offset + 9 <= data.length &&
        ![0xffc0, 0xffc1, 0xffc2].includes(data.readUInt16BE(offset))
      ) {
        offset += 2 + data.readUInt16BE(offset + 2);
      }
      assert.ok(offset + 9 <= data.length, path);
      assert.equal(data.readUInt16BE(offset + 5), 630, path);
      assert.equal(data.readUInt16BE(offset + 7), 1200, path);
    }
  }
  for (const agent of [
    "Googlebot",
    "Twitterbot",
    "facebookexternalhit",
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
    // Missing dynamic projects can render the 404 shell after hydration.
    if (
      !path.startsWith("/projects/") ||
      body.includes('<main id="main-content"')
    ) {
      verifyBreadcrumbs(body, path, ["/"], { name: "Page not found" });
    }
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
      "/observations/unknown",
      `${cosplayObservation.path}/unknown`,
      "/api/health",
    ]) {
      assert.equal(
        (await postView("https://kiochan.one", invalid)).status,
        400,
      );
    }
    for (const page of [
      "/",
      "/lab/texture-array/app",
      "/observations",
      massiePath("article", "zh"),
      cityPath("ko"),
    ]) {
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
    if (error.code === "ERR_ASSERTION" || attempt === 30) throw error;
    await setTimeout(1_000);
  }
}
