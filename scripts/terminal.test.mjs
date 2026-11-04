import assert from "node:assert/strict";
import test from "node:test";
import { resolveTerminalCommand } from "../apps/web/src/lib/terminal.ts";

test("terminal commands navigate only to the advertised local routes", () => {
  for (const command of ["projects", "lab", "about", "contact"]) {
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
