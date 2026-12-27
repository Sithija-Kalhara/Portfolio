"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import { useT } from "@/lib/i18n";
import type { AppId } from "./apps";

const EyeroneOS = dynamic(() => import("./EyeroneOS").then((m) => m.EyeroneOS), { ssr: false });

const PREF_KEY = "sk-view";
const DESKTOP_QUERY = "(min-width: 1024px) and (min-height: 620px) and (pointer: fine)";

/**
 * Runs before first paint: on a desktop that hasn't opted out, hide the classic
 * page so it doesn't flash before the OS mounts. If the OS never mounts (JS
 * error), CSS reveals the classic page again after a few seconds.
 */
const PRE_PAINT = `try{if(matchMedia(${JSON.stringify(DESKTOP_QUERY)}).matches&&localStorage.getItem(${JSON.stringify(PREF_KEY)})!=="classic")document.documentElement.dataset.os="1"}catch(e){}`;

/**
 * The classic scrolling site is always server-rendered (phones and search
 * engines get it). Desktop visitors get EyeroneOS instead, with a way back.
 */
export function ViewSwitch({ classic, panels }: { classic: ReactNode; panels: Partial<Record<AppId, ReactNode>> }) {
  const t = useT();
  const [mode, setMode] = useState<"classic" | "os" | null>(null);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const decide = () => {
      let pref: string | null = null;
      try { pref = localStorage.getItem(PREF_KEY); } catch { /* blocked */ }
      setDesktop(mq.matches);
      setMode(mq.matches && pref !== "classic" ? "os" : "classic");
    };
    decide();
    mq.addEventListener("change", decide);
    return () => mq.removeEventListener("change", decide);
  }, []);

  useEffect(() => {
    if (mode === "classic") delete document.documentElement.dataset.os;
  }, [mode]);

  const choose = (m: "classic" | "os") => {
    try { localStorage.setItem(PREF_KEY, m); } catch { /* blocked */ }
    if (m === "classic") { delete document.documentElement.dataset.os; window.scrollTo(0, 0); }
    setMode(m);
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PRE_PAINT }} />
      {mode !== "os" && <div className="classic-root">{classic}</div>}
      {mode === "os" && <EyeroneOS panels={panels} onClassic={() => choose("classic")} />}
      {mode === "classic" && desktop && (
        <button
          onClick={() => choose("os")}
          className="fixed bottom-6 left-6 z-[55] flex items-center gap-2 rounded-full border border-panel-border bg-panel/80 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim backdrop-blur-md transition-colors hover:border-signal-cyan/40 hover:text-signal-cyan"
        >
          ◆ {t("Open EyeroneOS", "EyeroneOSで見る")}
        </button>
      )}
    </>
  );
}
