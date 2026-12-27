"use client";

import { useT } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { profile, stats } from "@/data/profile";

export function About() {
  const t = useT();
  return (
    <section id="about" className="relative py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-panel-border to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          {/* ── Left: text content ── */}
          <div>
            <Reveal delay={0.05}>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl">
                {t("Engineering by discipline.", "本業は開発。")}{" "}
                <span className="text-ink-dim">
                  {t("Gaming culture by passion.", "情熱はゲーム文化。")}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 max-w-3xl">
                <p className="text-base leading-relaxed text-ink-dim sm:text-lg">
                  {t(profile.bio, profile.bioJa)}
                </p>
                <div className="mt-5 flex items-start gap-4 rounded-2xl border border-panel-border bg-panel/40 p-5 backdrop-blur-sm">
                  <span className="mt-1 font-mono text-xs text-signal-cyan">{"//"}</span>
                  <p className="font-mono text-sm leading-relaxed text-ink sm:text-base">
                    {t(profile.mission, profile.missionJa)}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ── Right: stats grid ── */}
          <Reveal delay={0.2} className="lg:pt-2">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-panel-border bg-panel/40 p-5 backdrop-blur-sm transition-colors hover:border-signal-violet/40"
                >
                  <div className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 font-mono text-[11px] uppercase leading-tight tracking-[0.1em] text-ink-faint">
                    {t(stat.label, stat.labelJa)}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
