"use client";

import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Github, Youtube } from "lucide-react";
import { useLang, useT } from "@/lib/i18n";
import { projects, type Project } from "@/data/projects";
import { links } from "@/data/site";
import { cn } from "@/lib/utils";

const TILE: Record<string, string> = {
  eyerone: "from-signal-violet to-[#2563eb]",
  cartoonlk: "from-[#0891b2] to-[#164e63]",
  "hesh-lankan-mart": "from-[#059669] to-[#065f46]",
  "air-music": "from-[#f59e0b] to-[#92400e]",
  jarvis: "from-[#e11d48] to-[#7f1d1d]",
  hologram: "from-[#06b6d4] to-[#4c1d95]",
  mrflexy: "from-[#ff1f4f] to-[#581c87]",
};
const GLYPH: Record<string, string> = { "air-music": "♪", hologram: "◎", mrflexy: "▶" };

type Filter = "all" | "live" | "building";

export function ProjectsApp() {
  const t = useT();
  const lang = useLang();
  const [filter, setFilter] = useState<Filter>("all");
  const [sel, setSel] = useState<Project | null>(null);
  const list = projects.filter((p) =>
    filter === "all" ? true : filter === "live" ? p.kind === "live" : p.kind !== "live"
  );

  const side = (f: Filter, label: string) => (
    <button
      onClick={() => { setFilter(f); setSel(null); }}
      className={cn(
        "-mx-2 block w-[calc(100%+1rem)] rounded-md px-2 py-1 text-left",
        filter === f && !sel ? "bg-signal-violet/25 text-ink" : "text-ink-dim hover:text-ink"
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="grid h-full min-h-[420px] grid-cols-[150px_1fr]">
      <aside className="border-r border-white/[0.06] p-4 text-[13px] leading-7">
        <div className="font-mono text-[10px] tracking-[0.15em] text-ink-faint">{t("FAVOURITES", "お気に入り")}</div>
        {side("all", t("All projects", "すべて"))}
        {side("live", t("Live", "公開中"))}
        {side("building", t("In progress", "開発中"))}
        <div className="mt-3 font-mono text-[10px] tracking-[0.15em] text-ink-faint">{t("LINKS", "リンク")}</div>
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-ink-dim hover:text-ink"><Github size={13} /> GitHub</a>
        <a href={links.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-ink-dim hover:text-ink"><Youtube size={13} /> YouTube</a>
      </aside>

      {sel ? (
        <Detail p={sel} lang={lang} back={() => setSel(null)} t={t} />
      ) : (
        <div className="grid content-start grid-cols-4 gap-x-3 gap-y-6 p-6">
          {list.map((p) => (
            <button key={p.id} onClick={() => setSel(p)} className="group flex flex-col items-center gap-2 rounded-xl p-2 text-center hover:bg-white/[0.04]">
              <span className={cn(
                "flex h-[68px] w-[68px] items-center justify-center rounded-[18px] bg-gradient-to-br font-display text-2xl font-bold text-white shadow-lg transition-transform group-hover:-translate-y-0.5",
                TILE[p.id] ?? "from-panel-light to-panel"
              )}>
                {GLYPH[p.id] ?? p.name[0]}
              </span>
              <span className="text-[12px] leading-tight text-ink-dim group-hover:text-ink">{p.name}</span>
              <span className="font-mono text-[9.5px] uppercase tracking-wider text-ink-faint">{p.status[lang]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Detail({ p, lang, back, t }: { p: Project; lang: "en" | "ja"; back: () => void; t: (en: string, ja: string) => string }) {
  return (
    <div className="p-6">
      <button onClick={back} className="mb-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-faint hover:text-ink">
        <ArrowLeft size={13} /> {t("All projects", "一覧へ")}
      </button>
      <div className="flex items-center gap-4">
        <span className={cn("flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br font-display text-xl font-bold text-white", TILE[p.id] ?? "from-panel-light to-panel")}>
          {GLYPH[p.id] ?? p.name[0]}
        </span>
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">{p.name}</h2>
          <div className="mt-0.5 flex items-center gap-2 font-mono text-[11px] text-ink-faint">
            <span className="rounded-full border border-white/10 px-2 py-0.5 text-ink-dim">{p.status[lang]}</span>
            <span>{p.year}</span>
          </div>
        </div>
      </div>
      <p className="mt-4 font-mono text-[12px] text-signal-cyan">{p.tagline[lang]}</p>
      <p className="mt-3 text-[14px] leading-relaxed text-ink-dim">{p.description[lang]}</p>
      {p.points[lang].length > 0 && (
        <ul className="mt-4 space-y-1.5">
          {p.points[lang].map((pt) => (
            <li key={pt} className="flex gap-2 font-mono text-[11.5px] text-ink-dim"><span className="text-signal-cyan">▸</span>{pt}</li>
          ))}
        </ul>
      )}
      {p.stack.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="rounded-md border border-white/[0.08] bg-void/60 px-2 py-0.5 font-mono text-[10.5px] text-ink-faint">{s}</span>
          ))}
        </div>
      )}
      <div className="mt-6 flex gap-2">
        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-void/50 px-3.5 py-2 text-[12.5px] text-ink hover:border-signal-cyan/40">
            {t("Visit", "サイトへ")} <ArrowUpRight size={13} />
          </a>
        )}
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-void/50 px-3.5 py-2 text-[12.5px] text-ink hover:border-signal-cyan/40">
            <Github size={13} /> {t("Source", "ソース")}
          </a>
        )}
      </div>
    </div>
  );
}
