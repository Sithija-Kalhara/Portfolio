export const profile = {
  name: "Sithija Kalhara",
  alias: "Mr. Flexy",
  roles: [
    "Full-Stack Developer",
    "Game Live Streamer",
    "AI Data Analyst",
    "Founder, Eyerone",
  ],
  rolesJa: ["フルスタック開発者", "ゲーム配信者", "AIデータアナリスト", "Eyerone創業者"],
  bioJa: "モダンなデジタル体験をつくる、フルスタック開発者・AI愛好家です。Eyeroneの創業者として、拡張性のあるプラットフォームやインタラクティブな3Dアプリケーションの開発に取り組んでいます。得意分野はReact、Next.js、Node.js、Three.js。開発のほかに、Mr. Flexyとしてゲーム配信や映像制作も行っています。",
  missionJa: "力強いシステムをつくり、技術の限界に挑み、大きなアイデアを現実にする。",
  bio: "I'm a passionate Full-Stack Developer and AI enthusiast building modern digital experiences. As the Founder of Eyerone, I focus on creating scalable platforms, interactive 3D applications, and innovative tech-driven solutions. I specialize in React, Next.js, Node.js, and Three.js, combining clean architecture with high-performance design. Beyond coding, I'm deeply involved in gaming technology, real-time systems, and creative media production as Mr. Flexy.",
  mission:
    "Build powerful systems, push technical boundaries, and turn ambitious ideas into reality.",
  email: "sithijakalhara2@gmail.com",
  whatsapp: "+94712058956",
  whatsappLink: "https://wa.me/94712058956",
  location: "Oyama, Japan",
  origin: "Sri Lanka",
  resumeUrl: "/resume.pdf" as string | undefined,
} as const;

export const socials = [
  {
    label: "GitHub",
    handle: "Sithija-Kalhara",
    href: "https://github.com/Sithija-Kalhara",
    icon: "github",
    color: "violet",
  },
  {
    label: "LinkedIn",
    handle: "sithija-kalhara",
    href: "https://www.linkedin.com/in/sithija-kalhara/",
    icon: "linkedin",
    color: "cyan",
  },
  {
    label: "YouTube",
    handle: "@mrflexy1",
    href: "https://www.youtube.com/@mrflexy1",
    icon: "youtube",
    color: "crimson",
  },
  {
    label: "dev.to",
    handle: "sithija_kalhara",
    href: "https://dev.to/sithija_kalhara",
    icon: "devto",
    color: "violet",
  },
  {
    label: "Facebook",
    handle: "sithijakalhara0",
    href: "https://www.facebook.com/sithijakalhara0/",
    icon: "facebook",
    color: "cyan",
  },
  {
    label: "WhatsApp",
    handle: "+94 71 205 8956",
    href: "https://wa.me/94712058956",
    icon: "whatsapp",
    color: "violet",
  },
  {
    label: "Email",
    handle: "sithijakalhara2@gmail.com",
    href: "mailto:sithijakalhara2@gmail.com",
    icon: "mail",
    color: "crimson",
  },
] as const;

export type TechItem = {
  name: string;
  category: "frontend" | "backend" | "tools";
  icon: string;  // key into techIcons map
};

export const techStack: TechItem[] = [
  { name: "React",       category: "frontend", icon: "react"      },
  { name: "Next.js",     category: "frontend", icon: "nextjs"     },
  { name: "Tailwind",    category: "frontend", icon: "tailwind"   },
  { name: "JavaScript",  category: "frontend", icon: "javascript" },
  { name: "TypeScript",  category: "frontend", icon: "typescript" },
  { name: "Three.js",    category: "frontend", icon: "threejs"    },
  { name: "Node.js",     category: "backend", icon: "nodejs"     },
  { name: "Express.js",  category: "backend", icon: "express"    },
  { name: "Python",      category: "backend", icon: "python"     },
  { name: "MongoDB",     category: "backend", icon: "mongodb"    },
  { name: "Git",         category: "tools", icon: "git"        },
  { name: "GitHub",      category: "tools", icon: "github"     },
  { name: "Docker",      category: "tools", icon: "docker"     },
  { name: "Cloudflare",  category: "tools", icon: "cloudflare" },
];

export const techCategories = [
  {
    key: "frontend",
    label: "Frontend",
    labelJa: "フロントエンド",
    description: "Interfaces, motion & 3D",
    descriptionJa: "画面・動き・3D",
    accent: "violet",
  },
  {
    key: "backend",
    label: "Backend & DB",
    labelJa: "バックエンド・DB",
    description: "Services & data systems",
    descriptionJa: "サービスとデータ",
    accent: "cyan",
  },
  {
    key: "tools",
    label: "Tools & Cloud",
    labelJa: "ツール・クラウド",
    description: "Shipping & infrastructure",
    descriptionJa: "公開とインフラ",
    accent: "crimson",
  },
] as const;

export const focusAreas = [
  {
    title: "Eyerone",
    titleJa: "Eyerone",
    tag: "Founder",
    tagJa: "創業",
    description:
      "Scalable platforms and interactive 3D applications, engineered with clean architecture and high-performance design at the core.",
    descriptionJa: "拡張性のあるプラットフォームとインタラクティブな3Dアプリを、きれいな設計と高い性能を軸に開発しています。",
  },
  {
    title: "Real-Time Systems",
    titleJa: "リアルタイムシステム",
    tag: "Engineering",
    tagJa: "開発",
    description:
      "Building responsive, low-latency systems where gaming technology and production-grade software engineering intersect.",
    descriptionJa: "ゲーム技術と本格的なソフトウェア開発が交わる、低遅延で反応の速いシステムをつくります。",
  },
  {
    title: "AI & Data",
    titleJa: "AI・データ",
    tag: "Analysis",
    tagJa: "分析",
    description:
      "Turning raw data into structured insight — applying AI-driven analysis to inform better, faster decisions.",
    descriptionJa: "データを整理された知見に変え、AIによる分析でより良く速い判断を支えます。",
  },
  {
    title: "Creative Media",
    titleJa: "クリエイティブメディア",
    tag: "Production",
    tagJa: "制作",
    description:
      "Live streaming and content production under the Mr. Flexy brand, where entertainment meets technical craft.",
    descriptionJa: "Mr. Flexyとしてライブ配信とコンテンツ制作を行い、エンターテインメントと技術を結びつけています。",
  },
] as const;

export const CODING_SINCE = 2019;

export const stats = [
  { value: String(CODING_SINCE), label: "Writing code since", labelJa: "プログラミング開始" },
  { value: "100%", label: "Eyerone built solo", labelJa: "Eyeroneを一人で開発" },
  { value: "6", label: "Projects built or in progress", labelJa: "開発済み・開発中の制作物" },
  { value: "JP · LK", label: "Oyama-based, Sri Lankan roots", labelJa: "小山市在住・スリランカ出身" },
] as const;
