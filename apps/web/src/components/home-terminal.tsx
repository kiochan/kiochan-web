"use client";

import { useRouter } from "@bprogress/next/app";
import { type FormEvent, useState } from "react";
import { PageLink } from "@/components/navigation-progress";
import { terminalCommands } from "@/content/site";
import { resolveTerminalCommand } from "@/lib/terminal";
import { useLanguage } from "./language-provider";
import { MaterialIcon } from "./ui/material-icon";

type Entry = { id: number; command: string; kind: "help" | "unknown" };
export function HomeTerminal() {
  const { t } = useLanguage();
  const router = useRouter();
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [sequence, setSequence] = useState(0);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = resolveTerminalCommand(input);
    if (result.kind === "navigate") {
      setInput("");
      router.push(result.href);
      return;
    }
    if (result.kind === "clear") {
      setEntries([]);
      setInput("");
      return;
    }
    if (result.kind === "empty") return;
    const entry: Entry = { id: sequence, command: input, kind: result.kind };
    setEntries((previous) => [...previous.slice(-2), entry]);
    setSequence((value) => value + 1);
    setInput("");
  }
  return (
    <section className="desk-window terminal-window" aria-label="Terminal">
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>terminal</span>
        <span className="window-extension">~</span>
      </div>
      <div className="terminal-content">
        <p className="terminal-welcome">{t("Type help to get started.")}</p>
        <nav
          className="terminal-command-list"
          aria-label={t("Available commands")}
        >
          {terminalCommands.map((item) => (
            <PageLink
              key={item.command}
              href={item.href}
              prefetch={item.href === "/projects" ? false : undefined}
            >
              <span>{item.command}</span>
              <span>
                {t(item.label)}
                <MaterialIcon name="north_east" className="size-3" />
              </span>
            </PageLink>
          ))}
        </nav>
        <div
          className="terminal-history"
          role="status"
          aria-live="polite"
          aria-atomic="false"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="terminal-entry">
              <p>
                <span aria-hidden="true">$ </span>
                {entry.command}
              </p>
              <p>
                {entry.kind === "help"
                  ? terminalCommands.map((item) => item.command).join(" · ") +
                    " · clear"
                  : t("Command not found. Type help.")}
              </p>
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="terminal-form">
          <span aria-hidden="true" className="terminal-prompt">
            ~ $
          </span>
          <input
            aria-label={t("Terminal command")}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setInput("");
            }}
            placeholder="help"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={64}
          />
          <button
            type="submit"
            aria-label={t("Run command")}
            className="terminal-submit"
          >
            <MaterialIcon name="arrow_forward" className="size-4" />
          </button>
        </form>
        <p className="terminal-footnote">
          {t("Navigate with a command, or click a shortcut.")}
        </p>
      </div>
    </section>
  );
}
