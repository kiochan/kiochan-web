import { terminalCommands } from "../content/site.ts";

type CommandResult =
  | { kind: "navigate"; href: string }
  | { kind: "help" | "clear" | "unknown" | "empty" };

export function resolveTerminalCommand(input: string): CommandResult {
  const command = input
    .trim()
    .toLowerCase()
    .replace(/^(?:cd|open)\s+/, "")
    .replace(/^\//, "");
  if (!command) return { kind: "empty" };
  if (command === "help" || command === "ls") return { kind: "help" };
  if (command === "clear") return { kind: "clear" };
  const target = terminalCommands.find((item) => item.command === command);
  return target ? { kind: "navigate", href: target.href } : { kind: "unknown" };
}
