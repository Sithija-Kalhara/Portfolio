"use client";

import Image from "next/image";
import { ArrowUpRight, FileText, Github } from "lucide-react";
import { useLang, useT } from "@/lib/i18n";
import { profile, stats } from "@/data/profile";
import { links } from "@/data/site";
import { TypewriterRoles } from "@/components/ui/TypewriterRoles";
import portrait from "../../../../public/sithija-kalhara.jpg";
import type { AppId } from "../apps";

export function AboutApp({ open }: { open: (id: AppId) => void }) {
  const t = useT();
  const lang = useLang();
  const rows: [string, string, string?][] = [
    [t("location", "所在地"), t(profile.location, "栃木県小山市")],
    [t("from", "出身"), t("Sri Lanka", "スリランカ")],
    [t("studying", "在学"), t("AI · Chuo College of AI", "AI・中央AI専門学校")],
    [t("alias", "別名"), "Mr. Flexy"],
    [t("status", "状況"), t("● available for projects", "● お仕事受付中"), "text-emerald-400"],
  ];

  return (
    <div className="p-6">
      <div className="flex gap-6">
        <div className="relative h-[200px] w-[168px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-signal-violet/40 to-[#0b3a4a]">
          <Image src={portrait} alt={t("Sithija Kalhara", "シティジャ・カルハーラ")} fill sizes="168px" className="object-cover" priority />
        </div>
        <div className="min-w-0">
          <h1 className="font-display text-[34px] font-semibold leading-[0.95] tracking-tight text-ink">
            Sithija<br /><span className="text-gradient-violet-cyan">Kalhara</span>
          </h1>
          <div className="mt-3 flex h-6 items-center font-mono text-sm text-signal-cyan">
            <span className="mr-2 text-ink-faint">{">"}</span>
            <TypewriterRoles roles={lang === "ja" ? profile.rolesJa : profile.roles} />
          </div>
          <dl className="mt-3 grid grid-cols-[84px_1fr] gap-x-3 gap-y-1 font-mono text-[11.5px]">
            {rows.map(([k, v, c]) => (
              <div key={k} className="contents">
                <dt className="text-ink-faint">{k}</dt>
                <dd className={c ?? "text-ink-dim"}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="mt-5 text-[14px] leading-relaxed text-ink-dim">{lang === "ja" ? profile.bioJa : profile.bio}</p>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-white/[0.07] bg-void/50 p-3">
            <div className="font-display text-lg font-semibold text-ink">{s.value}</div>
            <div className="mt-1 font-mono text-[9.5px] uppercase leading-tight tracking-wider text-ink-faint">
              {lang === "ja" ? s.labelJa : s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button onClick={() => open("contact")} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-signal-violet to-[#5b5bf0] px-4 py-2 text-[13px] font-medium text-white">
          {t("Start a project", "プロジェクトを相談")} <ArrowUpRight size={14} />
        </button>
        <button onClick={() => open("projects")} className="rounded-lg border border-white/10 bg-void/50 px-4 py-2 text-[13px] text-ink hover:border-signal-cyan/40">
          {t("Open projects", "制作を見る")}
        </button>
        {profile.resumeUrl && (
          <a href={profile.resumeUrl} download="Sithija-Kalhara-Resume.pdf" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-void/50 px-4 py-2 text-[13px] text-ink hover:border-signal-cyan/40">
            <FileText size={14} /> {t("Resume", "履歴書(英語)")}
          </a>
        )}
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-void/50 px-4 py-2 text-[13px] text-ink hover:border-signal-cyan/40">
          <Github size={14} /> GitHub
        </a>
      </div>
    </div>
  );
}
