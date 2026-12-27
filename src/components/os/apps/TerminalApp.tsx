"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLang } from "@/lib/i18n";
import { APPS, ACTION_TO_APP, type AppId } from "../apps";

type Line = { kind: "in" | "out" | "sys" | "err"; text: string };
type Msg = { role: "user" | "assistant"; content: string };

const PROMPT = "guest@eyerone ~ %";
const isSinhala = (s: string) => /[\u0D80-\u0DFF]/.test(s);

function bold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((p, i) =>
    i % 2 ? <strong key={i} className="font-semibold text-signal-cyan">{p}</strong> : p
  );
}

export function TerminalApp({ open, focused }: { open: (id: AppId) => void; focused: boolean }) {
  const lang = useLang();
  const ja = lang === "ja";
  const [lines, setLines] = useState<Line[]>([
    { kind: "sys", text: ja ? "EyeroneOS 1.0 — NEXUS オンライン。" : "EyeroneOS 1.0 — NEXUS online." },
    { kind: "sys", text: ja
      ? "シティジャについて何でも聞いてください。`help` でコマンド一覧。"
      : "Ask anything about Sithija, or type `help` for commands." },
  ]);
  const [history, setHistory] = useState<Msg[]>([]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [recall, setRecall] = useState<string[]>([]);
  const [recallIdx, setRecallIdx] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { if (focused) input.current?.focus({ preventScroll: true }); }, [focused]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [lines, busy]);

  const print = (...l: Line[]) => setLines((prev) => [...prev, ...l]);

  async function ask(text: string) {
    setBusy(true);
    const content = isSinhala(text) ? `[SINHALA MESSAGE - Reply in Sinhala]: ${text}` : text;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...history.slice(-10), { role: "user", content }],
          lang: isSinhala(text) ? "si" : "en",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      const reply: string = data.text ?? "…";
      setHistory((h) => [...h, { role: "user", content }, { role: "assistant", content: reply }]);
      print({ kind: "out", text: reply });
      const app = data.action ? ACTION_TO_APP[data.action] : undefined;
      if (app) setTimeout(() => open(app), 500);
    } catch {
      print({ kind: "err", text: ja ? "接続エラー。もう一度お試しください。" : "Connection issue — try again in a moment." });
    } finally {
      setBusy(false);
    }
  }

  function run(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    print({ kind: "in", text: cmd });
    setRecall((r) => [cmd, ...r].slice(0, 30));
    setRecallIdx(-1);

    const [head, ...rest] = cmd.split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    switch (head.toLowerCase()) {
      case "help":
        print({ kind: "sys", text: [
          "help            this list",
          "ls              list apps",
          "open <app>      open an app (e.g. open projects)",
          "whoami          who is Sithija?",
          "clear           clear the screen",
          "anything else → asked to NEXUS",
        ].join("\n") });
        return;
      case "ls":
        print({ kind: "sys", text: APPS.map((a) => a.id).join("   ") });
        return;
      case "clear":
        setLines([]);
        return;
      case "whoami":
        open("about");
        print({ kind: "sys", text: ja ? "about-me.app を開きました。" : "Opened about-me.app." });
        return;
      case "open": {
        const app = APPS.find((a) => a.id === arg || a.title.toLowerCase() === arg);
        if (app) { open(app.id); print({ kind: "sys", text: `Opening ${app.file} …` }); }
        else print({ kind: "err", text: `open: no such app '${arg}'. Try \`ls\`.` });
        return;
      }
      default:
        void ask(cmd);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    run(value);
    setValue("");
  }

  return (
    <div className="flex min-h-full flex-col p-4 font-mono text-[12.5px] leading-[1.75]" onClick={() => input.current?.focus()}>
      {lines.map((l, i) => (
        <div key={i} className="whitespace-pre-wrap break-words">
          {l.kind === "in" && <><span className="text-emerald-400">{PROMPT}</span> <span className="text-ink">{l.text}</span></>}
          {l.kind === "out" && <><span className="text-signal-cyan">NEXUS ›</span> <span className="text-ink-dim">{bold(l.text)}</span></>}
          {l.kind === "sys" && <span className="text-ink-faint">{l.text}</span>}
          {l.kind === "err" && <span className="text-signal-crimson">{l.text}</span>}
        </div>
      ))}
      {busy && <div className="text-ink-faint">NEXUS › <span className="animate-pulse">thinking…</span></div>}
      <form onSubmit={onSubmit} className="flex items-center gap-2">
        <label htmlFor="nexus-input" className="shrink-0 text-emerald-400">{PROMPT}</label>
        <input
          id="nexus-input"
          ref={input}
          value={value}
          disabled={busy}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" && recall.length) {
              e.preventDefault();
              const i = Math.min(recallIdx + 1, recall.length - 1);
              setRecallIdx(i); setValue(recall[i]);
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              const i = recallIdx - 1;
              setRecallIdx(i); setValue(i < 0 ? "" : recall[i]);
            }
          }}
          autoComplete="off"
          spellCheck={false}
          aria-label={ja ? "NEXUSに質問" : "Ask NEXUS"}
          className="min-w-0 flex-1 bg-transparent text-ink caret-signal-cyan outline-none placeholder:text-ink-faint/60"
          placeholder={ja ? "質問を入力…" : "ask something…"}
        />
      </form>
      <div ref={end} />
    </div>
  );
}
