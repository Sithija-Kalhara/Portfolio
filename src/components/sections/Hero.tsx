"use client";

import { useLang, useT } from "@/lib/i18n";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, ChevronDown, FileText } from "lucide-react";
import { HeroSceneCanvas } from "@/components/three/HeroSceneCanvas";
import { TypewriterRoles } from "@/components/ui/TypewriterRoles";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import portrait from "../../../public/sithija-kalhara-portrait.webp";

// Real work shown under the CTAs — replaces "trusted by" style logo strips.
const SHIPPED = [
  { id: "eyerone", dot: "bg-signal-violet-light" },
  { id: "cartoonlk", dot: "bg-signal-cyan" },
  { id: "hesh-lankan-mart", dot: "bg-emerald-400" },
  { id: "jarvis", dot: "bg-signal-crimson" },
];

function FloatTag({
  title, sub, icon, iconClass, className, delay,
}: { title: string; sub: string; icon: string; iconClass: string; className: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.6, delay },
        y: { duration: 5, delay, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`pointer-events-none absolute z-20 flex items-center gap-2.5 rounded-xl border border-panel-border bg-void/75 px-3.5 py-2.5 backdrop-blur-md ${className}`}
    >
      <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs ${iconClass}`}>{icon}</span>
      <span className="leading-tight">
        <span className="block font-display text-[13px] font-semibold text-ink">{title}</span>
        <span className="block font-mono text-[11px] text-ink-dim">{sub}</span>
      </span>
    </motion.div>
  );
}

export function Hero() {
  const t = useT();
  const lang = useLang();
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24 lg:pt-28"
    >
      {/* backdrop layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal-violet/40 to-transparent" />
      <div className="pointer-events-none absolute right-[-10%] top-[8%] h-[460px] w-[460px] rounded-full bg-signal-violet/30 blur-[110px] lg:right-[8%] lg:h-[620px] lg:w-[620px]" />
      <div className="pointer-events-none absolute bottom-[-10%] right-[-8%] hidden h-[420px] w-[420px] rounded-full bg-signal-cyan/10 blur-[100px] lg:block" />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-2 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:px-10">
        {/* left: copy */}
        <div className="relative z-30 order-2 pb-16 lg:order-1 lg:pb-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-panel-border bg-panel/60 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-dim backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal-crimson" />
            {t("Available for select projects", "お仕事のご相談を受付中")}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-[13vw] font-semibold leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
          >
            {profile.name.split(" ")[0]}
            <br />
            <span className="text-gradient-violet-cyan">
              {profile.name.split(" ")[1]}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 flex h-8 items-center font-mono text-base text-signal-cyan sm:text-lg"
          >
            <span className="mr-2 text-ink-faint">{">"}</span>
            <TypewriterRoles roles={lang === "ja" ? profile.rolesJa : profile.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed text-ink-dim sm:text-lg"
          >
            {lang === "ja" ? (
              <><span className="font-medium text-ink">Eyerone</span>創業者、シティジャ・カルハーラ。ゲーム文化と高性能なエンジニアリングが出会う、拡張性のあるプラットフォームとインタラクティブな3Dアプリを開発しています。</>
            ) : (
              <>
                Founder of{" "}
                <span className="font-medium text-ink">Eyerone</span> — building
                scalable platforms and interactive 3D applications where
                high-performance engineering meets gaming culture.
              </>
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#contact"
              external={false}
              icon={<ArrowUpRight size={16} />}
            >
              {t("Start a Project", "プロジェクトを相談")}
            </MagneticButton>
            <MagneticButton
              href="https://github.com/Sithija-Kalhara"
              variant="secondary"
              icon={<Github size={16} />}
            >
              {t("View GitHub", "GitHubを見る")}
            </MagneticButton>
            {profile.resumeUrl && (
              <MagneticButton
                href={profile.resumeUrl}
                external={false}
                download="Sithija-Kalhara-Resume.pdf"
                variant="secondary"
                icon={<FileText size={16} />}
              >
                {t("Resume", "履歴書(英語)")}
              </MagneticButton>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52 }}
            className="mt-12 hidden max-w-lg border-t border-panel-border pt-5 sm:block"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              {t("Shipped & building", "開発実績")}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {SHIPPED.map(({ id, dot }) => {
                const p = projects.find((x) => x.id === id);
                if (!p) return null;
                return (
                  <a
                    key={id}
                    href="#projects"
                    className="flex items-center gap-2 rounded-lg border border-panel-border bg-panel/50 px-3 py-1.5 font-display text-[13px] font-semibold text-ink transition-colors hover:border-signal-cyan/40"
                  >
                    <span className={`h-2 w-2 rounded-[2px] ${dot}`} />
                    {p.name}
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 flex max-w-md items-center gap-6 border-t border-panel-border pt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-faint sm:mt-5 sm:border-t-0 sm:pt-0"
          >
            <span>{t(profile.location, "栃木県小山市")}</span>
            <span className="h-3 w-px bg-panel-border" />
            <span>{t("Full-Stack · AI · Streaming", "開発・AI・配信")}</span>
          </motion.div>
        </div>

        {/* right: portrait in front of the 3D AI core */}
        <div className="relative order-1 mx-auto h-[420px] w-full max-w-[460px] self-end sm:h-[520px] lg:order-2 lg:-mb-px lg:h-[calc(100svh-7rem)] lg:max-h-[780px] lg:min-h-[560px] lg:max-w-none">
          {/* 3D core sits behind the head and still follows the mouse */}
          <div className="absolute left-1/2 top-[44%] z-0 aspect-square w-[118%] -translate-x-1/2 -translate-y-1/2 lg:top-[42%] lg:w-[92%]">
            <HeroSceneCanvas />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[94%] [mask-image:linear-gradient(to_bottom,black_70%,transparent_99%)]"
          >
            <Image
              src={portrait}
              alt={t("Portrait of Sithija Kalhara", "シティジャ・カルハーラのポートレート")}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 460px"
              className="object-contain object-bottom drop-shadow-[0_0_40px_rgba(0,240,255,0.12)]"
            />
          </motion.div>

          <FloatTag
            title="Eyerone"
            sub={t("Founder · solo build", "創業者・単独開発")}
            icon="◆"
            iconClass="bg-signal-violet/20 text-signal-violet-light"
            className="right-2 top-[56%] lg:right-auto lg:left-[2%] lg:top-[19%]"
            delay={0.7}
          />
          <FloatTag
            title="Next.js · Node · Three.js"
            sub={t("full-stack", "フルスタック")}
            icon="⌘"
            iconClass="bg-signal-cyan/10 text-signal-cyan"
            className="hidden lg:flex lg:right-0 lg:top-[50%]"
            delay={0.9}
          />
          <FloatTag
            title="Mr. Flexy"
            sub={t("gaming creator", "ゲーム配信者")}
            icon="●"
            iconClass="bg-signal-crimson/15 text-signal-crimson"
            className="hidden lg:flex lg:left-[6%] lg:top-[66%]"
            delay={1.1}
          />
        </div>
      </div>

      {/* blend the portrait into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-void to-transparent" />

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint transition-colors hover:text-signal-cyan lg:flex"
        aria-label={t("Scroll to about section", "プロフィールへ")}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          {t("Scroll", "スクロール")}
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
