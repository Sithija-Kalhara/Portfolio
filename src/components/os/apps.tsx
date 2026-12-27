import {
  type LucideIcon,
  User, FolderOpen, Terminal, Cpu, Route, Github, Radio, PenLine, Mail,
} from "lucide-react";

export type AppId =
  | "about" | "projects" | "terminal" | "stack" | "timeline"
  | "github" | "stream" | "writing" | "contact";

export type AppDef = {
  id: AppId;
  title: string;
  titleJa: string;
  /** file-style name shown in the window title bar */
  file: string;
  icon: LucideIcon;
  /** dock / desktop tile gradient */
  tint: string;
  /** default size as a fraction of the desktop (w, h), clamped in px */
  size: { w: number; h: number; minW: number; maxW: number };
};

export const APPS: AppDef[] = [
  { id: "about", title: "About", titleJa: "プロフィール", file: "about-me.app", icon: User,
    tint: "from-signal-violet to-[#2563eb]", size: { w: 0.4, h: 0.62, minW: 520, maxW: 640 } },
  { id: "projects", title: "Projects", titleJa: "制作", file: "~/projects", icon: FolderOpen,
    tint: "from-[#1d4ed8] to-[#0e7490]", size: { w: 0.46, h: 0.6, minW: 600, maxW: 760 } },
  { id: "terminal", title: "NEXUS", titleJa: "NEXUS", file: "nexus — zsh", icon: Terminal,
    tint: "from-[#18181b] to-[#0a0a0f]", size: { w: 0.42, h: 0.4, minW: 520, maxW: 680 } },
  { id: "stack", title: "Stack", titleJa: "技術", file: "stack.sys", icon: Cpu,
    tint: "from-[#0891b2] to-[#164e63]", size: { w: 0.6, h: 0.72, minW: 720, maxW: 980 } },
  { id: "timeline", title: "Timeline", titleJa: "経歴", file: "timeline.log", icon: Route,
    tint: "from-[#7c3aed] to-[#4c1d95]", size: { w: 0.56, h: 0.74, minW: 680, maxW: 900 } },
  { id: "github", title: "GitHub", titleJa: "GitHub", file: "github.stats", icon: Github,
    tint: "from-[#27272a] to-[#09090b]", size: { w: 0.66, h: 0.74, minW: 760, maxW: 1060 } },
  { id: "stream", title: "Mr. Flexy", titleJa: "Mr. Flexy", file: "mr-flexy.live", icon: Radio,
    tint: "from-[#e11d48] to-[#581c87]", size: { w: 0.62, h: 0.74, minW: 720, maxW: 1000 } },
  { id: "writing", title: "Writing", titleJa: "記事", file: "notes.md", icon: PenLine,
    tint: "from-[#f59e0b] to-[#9a3412]", size: { w: 0.52, h: 0.7, minW: 640, maxW: 860 } },
  { id: "contact", title: "Contact", titleJa: "お問い合わせ", file: "contact.app", icon: Mail,
    tint: "from-[#059669] to-[#065f46]", size: { w: 0.56, h: 0.74, minW: 680, maxW: 920 } },
];

export const appById = (id: AppId) => APPS.find((a) => a.id === id)!;

/** NEXUS replies with section names from the classic site; map them to apps. */
export const ACTION_TO_APP: Record<string, AppId> = {
  about: "about", projects: "projects", stack: "stack", skills: "stack",
  experience: "timeline", timeline: "timeline", stats: "github", github: "github",
  stream: "stream", writing: "writing", contact: "contact",
};
