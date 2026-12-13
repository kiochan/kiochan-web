import assert from "node:assert/strict";
import test from "node:test";
import { experiments } from "../apps/web/src/content/lab.ts";
import {
  projectCatalog,
  publicSections,
} from "../apps/web/src/content/site.ts";
import { quickLinks } from "../apps/web/src/lib/quick-links.ts";
import { reportLocales } from "../apps/web/src/lib/report-locale.ts";
import { resolveTerminalCommand } from "../apps/web/src/lib/terminal.ts";

test("quick navigation links MiCoPi directly to Esora and keeps other destinations local", () => {
  for (const [index, locale] of reportLocales.entries()) {
    const paths = new Set();
    for (const page of quickLinks) {
      const target = page.editions ? page.editions[index] : page;
      assert.ok(target?.name.trim(), locale);
      if (target.name === "MiCoPi") {
        assert.equal(target.path, "https://esora.one/tools/micopi");
      } else {
        assert.match(target.path, /^\/(?!\/)/);
      }
      assert.ok(!paths.has(target.path), target.path);
      paths.add(target.path);
    }
    for (const { path } of Object.values(publicSections))
      assert.ok(paths.has(path));
    for (const { slug } of experiments) assert.ok(paths.has(`/lab/${slug}`));
    for (const { slug } of projectCatalog)
      assert.ok(paths.has(`/projects/${slug}`));
    assert.ok(paths.has("https://esora.one/tools/micopi"));
    assert.ok(!paths.has("/projects/micopi"));
    const suffix = locale === "en" ? "" : `/${locale}`;
    assert.ok(paths.has(`/observations/tokyo-cosplay${suffix}`));
    assert.ok(paths.has(`/observations/massie-ai-replies${suffix}`));
  }
});

test("terminal commands navigate only to the advertised local routes", () => {
  for (const command of [
    "projects",
    "lab",
    "observations",
    "about",
    "contact",
  ]) {
    for (const input of [
      command,
      `  ${command.toUpperCase()}  `,
      `cd ${command}`,
      `open ${command}`,
      `/${command}`,
    ]) {
      assert.deepEqual(resolveTerminalCommand(input), {
        kind: "navigate",
        href: `/${command}`,
      });
    }
  }
});
test("terminal help and clear stay local and arbitrary input is rejected", () => {
  assert.deepEqual(resolveTerminalCommand("help"), { kind: "help" });
  assert.deepEqual(resolveTerminalCommand("ls"), { kind: "help" });
  assert.deepEqual(resolveTerminalCommand("clear"), { kind: "clear" });
  assert.deepEqual(resolveTerminalCommand("  "), { kind: "empty" });
  for (const input of [
    "constructor",
    "__proto__",
    "cd ../../private",
    "https://example.com",
    "lab; rm -rf /",
    "<script>alert(1)</script>",
  ]) {
    assert.deepEqual(resolveTerminalCommand(input), { kind: "unknown" });
  }
});
