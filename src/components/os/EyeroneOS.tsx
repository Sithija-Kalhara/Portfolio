"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, LayoutList } from "lucide-react";
import { useLang, useT } from "@/lib/i18n";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { HeroSceneCanvas } from "@/components/three/HeroSceneCanvas";
import { APPS, appById, type AppId } from "./apps";
import { Window } from "./Window";
import { AboutApp } from "./apps/AboutApp";
import { ProjectsApp } from "./apps/ProjectsApp";
import { TerminalApp } from "./apps/TerminalApp";

type Win = { id: AppId; x: number; y: number; w: number; h: number; min: boolean; max: boolean };

const MENU: AppId[] = ["projects", "stack", "timeline", "stream", "writing", "contact"];
const BOOT_KEY = "eyeroneos-booted";

function Clock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tokyo" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>Oyama · {now}</span>;
}

export function EyeroneOS({ panels, onClassic }: { panels: Partial<Record<AppId, ReactNode>>; onClassic: () => void }) {
  const t = useT();
  const lang = useLang();
  const desk = useRef<HTMLDivElement>(null);
  const [wins, setWins] = useState<Win[]>([]);
  const [booting, setBooting] = useState(false);

  /** default frame for an app, cascading so new windows never fully overlap */
  const frameFor = useCallback((id: AppId, n: number) => {
    const el = desk.current;
    const W = el?.clientWidth ?? 1280;
    const H = el?.clientHeight ?? 760;
    const s = appById(id).size;
    const w = Math.round(Math.min(s.maxW, Math.max(s.minW, W * s.w), W - 32));
    const h = Math.round(Math.min(H - 110, Math.max(360, H * s.h)));
    const off = (n % 6) * 28;
    return { x: Math.round((W - w) / 2) + off - 70, y: Math.max(16, Math.round((H - h) / 2) - 50 + off) };
  }, []);

  const open = useCallback((id: AppId) => {
    setWins((ws) => {
      const found = ws.find((w) => w.id === id);
      if (found) return [...ws.filter((w) => w.id !== id), { ...found, min: false }];
      const el = desk.current;
      const W = el?.clientWidth ?? 1280;
      const H = el?.clientHeight ?? 760;
      const s = appById(id).size;
      const w = Math.round(Math.min(s.maxW, Math.max(s.minW, W * s.w), W - 32));
      const h = Math.round(Math.min(H - 110, Math.max(360, H * s.h)));
      const { x, y } = frameFor(id, ws.length);
      return [...ws, { id, x: Math.max(8, Math.min(x, W - w - 8)), y, w, h, min: false, max: false }];
    });
  }, [frameFor]);

  const patch = (id: AppId, p: Partial<Win>) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)));
  const close = (id: AppId) => setWins((ws) => ws.filter((w) => w.id !== id));
  const focus = (id: AppId) => setWins((ws) => {
    const w = ws.find((x) => x.id === id);
    if (!w || ws[ws.length - 1]?.id === id) return ws;
    return [...ws.filter((x) => x.id !== id), w];
  });

  // first screen: about + projects + terminal, laid out like a real desktop
  useLayoutEffect(() => {
    const el = desk.current;
    const W = el?.clientWidth ?? 1280;
    const H = el?.clientHeight ?? 760;
    const ICONS = 120; // keep the desktop-icon column on the right uncovered
    const aboutW = Math.min(600, Math.round(W * 0.4));
    const aboutH = Math.min(H - 40, 650);
    const projW = Math.min(660, W - aboutW - ICONS - Math.round(W * 0.05) - 24);
    const projH = Math.min(440, Math.round(H * 0.56));
    const projX = W - projW - ICONS;
    const projY = Math.round(H * 0.06);
    const termY = projY + projH + 16;
    setWins([
      { id: "projects", x: projX, y: projY, w: projW, h: projH, min: false, max: false },
      { id: "terminal", x: projX, y: termY, w: projW, h: Math.max(220, Math.min(320, H - termY - 16)), min: false, max: false },
      { id: "about", x: Math.round(W * 0.05), y: 20, w: aboutW, h: aboutH, min: false, max: false },
    ]);
    try {
      if (!sessionStorage.getItem(BOOT_KEY)) { setBooting(true); sessionStorage.setItem(BOOT_KEY, "1"); }
    } catch { /* storage blocked: skip the boot screen */ }
  }, []);

  useEffect(() => {
    if (!booting) return;
    const id = setTimeout(() => setBooting(false), 1300);
    return () => clearTimeout(id);
  }, [booting]);

  // the desktop owns the viewport; restore page scrolling when leaving it
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open("terminal"); }
    };
    window.addEventListener("keydown", onKey);
    return () => { html.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const topId = [...wins].reverse().find((w) => !w.min)?.id;

  const dockClick = (id: AppId) => {
    const w = wins.find((x) => x.id === id);
    if (!w) return open(id);
    if (w.min) return open(id);
    if (topId === id) return patch(id, { min: true });
    focus(id);
  };

  const content = (id: AppId): ReactNode => {
    switch (id) {
      case "about": return <AboutApp open={open} />;
      case "projects": return <ProjectsApp />;
      case "terminal": return <TerminalApp open={open} focused={topId === "terminal"} />;
      default: return panels[id] ?? null;
    }
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden bg-void font-body text-ink">
      {/* wallpaper */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_38%,#2a1360_0%,#0d0a24_42%,#05050a_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_45%,black,transparent)]" />
      <div className="absolute left-[58%] top-[46%] aspect-square w-[min(62vw,820px)] -translate-x-1/2 -translate-y-1/2 opacity-60">
        <HeroSceneCanvas />
      </div>
      <div className="pointer-events-none absolute bottom-24 right-8 text-right font-mono text-[10.5px] uppercase tracking-[0.25em] text-ink-faint/70">
        EyeroneOS · sithijakalhara.com
      </div>

      {/* menu bar */}
      <header className="relative z-[70] flex h-[30px] items-center justify-between border-b border-white/[0.06] bg-void/60 px-4 text-[12.5px] backdrop-blur-xl">
        <nav className="flex items-center gap-5" aria-label={t("Apps", "アプリ")}>
          <button onClick={() => open("about")} className="font-display font-semibold text-ink">◆ EyeroneOS</button>
          {MENU.map((id) => (
            <button key={id} onClick={() => open(id)} className="text-ink-dim transition-colors hover:text-ink">
              {lang === "ja" ? appById(id).titleJa : appById(id).title}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-5 font-mono text-[11.5px] text-ink-dim">
          <a href={lang === "ja" ? "/" : "/ja"} hrefLang={lang === "ja" ? "en" : "ja"} className="hover:text-ink">
            {lang === "ja" ? "English" : "日本語"}
          </a>
          <button onClick={onClassic} className="flex items-center gap-1.5 hover:text-ink" title={t("Switch to the scrolling site", "通常表示に切り替え")}>
            <LayoutList size={13} /> {t("Classic view", "通常表示")}
          </button>
          <Clock />
        </div>
      </header>

      {/* desktop: windows live here, bounded above the dock */}
      <div ref={desk} className="absolute inset-x-0 bottom-[84px] top-[30px]">
        {/* desktop icons */}
        <div className="absolute right-4 top-5 z-[1] flex w-24 flex-col items-center gap-4">
          {(["about", "projects", "terminal"] as AppId[]).map((id) => {
            const a = appById(id);
            const Icon = a.icon;
            return (
              <button key={id} onClick={() => open(id)} className="group flex w-20 flex-col items-center gap-1.5">
                <span className={cn("flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg ring-1 ring-white/10 transition-transform group-hover:scale-105", a.tint)}>
                  <Icon size={22} />
                </span>
                <span className="max-w-full truncate rounded px-1 text-[11px] text-ink-dim [text-shadow:0_1px_4px_#000] group-hover:text-ink">{lang === "ja" ? a.titleJa : a.title}</span>
              </button>
            );
          })}
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} download="Sithija-Kalhara-Resume.pdf" className="group flex w-20 flex-col items-center gap-1.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-panel-light text-ink-dim shadow-lg ring-1 ring-white/10 transition-transform group-hover:scale-105">
                <FileText size={22} />
              </span>
              <span className="text-[11px] text-ink-dim [text-shadow:0_1px_4px_#000] group-hover:text-ink">resume.pdf</span>
            </a>
          )}
        </div>

        <AnimatePresence>
          {wins.filter((w) => !w.min).map((w) => {
            const a = appById(w.id);
            const z = 10 + wins.findIndex((x) => x.id === w.id);
            return (
              <Window
                key={w.id}
                title={a.file}
                z={z}
                focused={topId === w.id}
                maximized={w.max}
                frame={w}
                bounds={desk}
                dark={w.id === "terminal"}
                onFocus={() => focus(w.id)}
                onClose={() => close(w.id)}
                onMinimize={() => patch(w.id, { min: true })}
                onToggleMax={() => patch(w.id, { max: !w.max })}
                onMoved={(x, y) => patch(w.id, { x, y })}
              >
                {content(w.id)}
              </Window>
            );
          })}
        </AnimatePresence>
      </div>

      {/* dock */}
      <nav aria-label={t("Dock", "ドック")} className="absolute bottom-3 left-1/2 z-[80] flex -translate-x-1/2 items-end gap-2.5 rounded-[22px] border border-white/10 bg-panel/60 px-3 py-2.5 backdrop-blur-xl">
        {APPS.map((a) => {
          const Icon = a.icon;
          const isOpen = wins.some((w) => w.id === a.id);
          const label = lang === "ja" ? a.titleJa : a.title;
          return (
            <motion.button
              key={a.id}
              onClick={() => dockClick(a.id)}
              whileHover={{ y: -6, scale: 1.12 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              aria-label={label}
              className="group relative flex flex-col items-center"
            >
              <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/10 bg-void/90 px-2 py-1 font-mono text-[10.5px] text-ink opacity-0 transition-opacity group-hover:opacity-100">
                {label}
              </span>
              <span className={cn("flex h-12 w-12 items-center justify-center rounded-[13px] bg-gradient-to-br text-white shadow-lg ring-1 ring-white/10", a.tint)}>
                <Icon size={21} />
              </span>
              <span className={cn("mt-1.5 h-1 w-1 rounded-full", isOpen ? "bg-white/80" : "bg-transparent")} />
            </motion.button>
          );
        })}
      </nav>

      {/* boot screen, once per session */}
      <AnimatePresence>
        {booting && (
          <motion.div
            className="absolute inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050a]"
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-panel font-display text-2xl font-semibold text-signal-cyan">SK</div>
            <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-faint">EyeroneOS</div>
            <div className="mt-6 h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full bg-gradient-to-r from-signal-violet to-signal-cyan" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.1, ease: "easeInOut" }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
