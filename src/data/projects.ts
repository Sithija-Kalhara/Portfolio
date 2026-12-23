import type { Lang } from "./site";

type T = Record<Lang, string>;

export type Project = {
  id: string;
  name: string;
  year: string;
  status: T;
  kind: "active" | "live" | "building";
  featured?: boolean;
  tagline: T;
  description: T;
  points: Record<Lang, string[]>;
  stack: string[];
  /** Leave out links to private repos: visitors get a 404. */
  url?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    id: "eyerone",
    kind: "active",
    featured: true,
    name: "Eyerone",
    year: "2023–",
    status: { en: "Coming 2027", ja: "2027年公開予定" },
    tagline: {
      en: "A social and live-streaming platform for gamers and creators",
      ja: "ゲーマーとクリエイターのためのSNS・ライブ配信プラットフォーム",
    },
    description: {
      en: "Posts, short videos, live streams, chats and communities in one place. I founded it and have built all of it myself, from the database to the gift animations.",
      ja: "投稿、ショート動画、ライブ配信、チャット、コミュニティをひとつにまとめたサービスです。創業者として、データベースからギフトの演出まで、すべて一人で開発しています。",
    },
    points: {
      en: [
        "Live streaming: HLS segments stored on and served from Cloudflare R2",
        "Payments: coin purchases through Stripe, credited exactly once even when webhooks repeat",
        "Sign-in: passkeys, with two-factor codes by app or email",
        "Gifts: 50 animated gifts in five tiers, validated on the server",
        "Flicks: a feed of short videos",
      ],
      ja: [
        "ライブ配信:HLSセグメントをCloudflare R2に保存して配信",
        "決済:Stripeでコインを購入。Webhookが重複しても付与は必ず一度だけ",
        "ログイン:パスキーに加え、アプリまたはメールによる二段階認証",
        "ギフト:5段階・50種類のアニメーションギフトをサーバー側で検証",
        "Flicks:ショート動画のフィード",
      ],
    },
    stack: ["Next.js", "Node.js", "Express", "MongoDB", "Cloudflare R2", "Stripe", "HLS"],
    url: "https://www.eyerone.com",
  },
  {
    id: "cartoonlk",
    kind: "live",
    name: "CartoonLK",
    year: "2022–",
    status: { en: "Live", ja: "公開中" },
    tagline: { en: "Sinhala-language cartoon streaming", ja: "シンハラ語アニメの配信サイト" },
    description: {
      en: "A streaming site for Sinhala-dubbed cartoons, with accounts, watch history, favourites and a streaming service I wrote for it. I run it non-commercially.",
      ja: "シンハラ語吹き替えアニメの配信サイトです。アカウント、視聴履歴、お気に入り機能と、独自に開発した動画配信サービスを備えています。非営利で運営しています。",
    },
    points: {
      en: ["Custom video player and streaming server", "Browse by series, country, year and category", "User accounts with email verification"],
      ja: ["独自の動画プレーヤーと配信サーバー", "シリーズ・国・年・カテゴリーで検索", "メール認証つきのユーザーアカウント"],
    },
    stack: ["React", "Node.js", "Express", "MongoDB", "Cloudflare"],
    url: "https://cartoonlk.com",
  },
  {
    id: "hesh-lankan-mart",
    kind: "building",
    name: "Hesh Lankan Mart",
    year: "2026",
    status: { en: "In development", ja: "開発中" },
    tagline: { en: "Sri Lankan groceries for customers in Malaysia", ja: "マレーシア向けスリランカ食料品のネットショップ" },
    description: {
      en: "An online shop with a Next.js storefront and a separate Express API. Customers pay by bank transfer and upload the receipt, and staff approve it from the admin dashboard.",
      ja: "Next.jsのストアと独立したExpress APIで構成したネットショップです。お客様は銀行振込の控えをアップロードし、スタッフが管理画面で承認します。",
    },
    points: {
      en: ["Four-step checkout with receipt upload", "Admin dashboard for stock, offers, orders and receipts", "Sales reports with CSV export"],
      ja: ["控えのアップロードを含む4ステップの購入手続き", "在庫・特典・注文・控えを扱う管理画面", "CSV出力に対応した売上レポート"],
    },
    stack: ["Next.js", "Express", "MongoDB", "Cloudflare"],
  },
  {
    id: "air-music",
    kind: "live",
    name: "Air Music Player Controller",
    year: "2026",
    status: { en: "Team project", ja: "チーム制作" },
    tagline: { en: "Control your music with hand gestures", ja: "手のジェスチャーで音楽を操作" },
    description: {
      en: "A desktop app that watches your hand through the webcam. Hold up an open palm to play or pause, swipe to change track, pinch to set the volume and make a fist to mute. Built by a team of two.",
      ja: "ウェブカメラで手の動きを読み取るデスクトップアプリです。手のひらで再生・一時停止、スワイプで曲送り、つまむ動作で音量調整、握ってミュート。2人チームで制作しました。",
    },
    points: {
      en: ["Hand tracking with MediaPipe", "Ignores the return movement after a swipe, so one swipe changes one track", "On-screen feedback for every gesture"],
      ja: ["MediaPipeによるハンドトラッキング", "スワイプ後の戻り動作を無視し、誤操作を防止", "ジェスチャーごとに画面上で反応を表示"],
    },
    stack: ["Python", "MediaPipe", "OpenCV"],
  },
  {
    id: "jarvis",
    kind: "building",
    name: "J.A.R.V.I.S.",
    year: "2026",
    status: { en: "In development", ja: "開発中" },
    tagline: { en: "A voice assistant for the desktop", ja: "デスクトップ用の音声アシスタント" },
    description: {
      en: "Say the wake word and ask. It understands speech through a language model running on the PC itself, answers out loud, and can open apps, find files and change the volume.",
      ja: "ウェイクワードで起動し、話しかけて使います。PC上で動く言語モデルが音声を理解して声で返答し、アプリの起動、ファイル検索、音量調整などを行います。",
    },
    points: {
      en: ["Wake-word activation", "Runs its language model locally with Ollama", "Controls apps, files, volume and screenshots"],
      ja: ["ウェイクワードで起動", "Ollamaを使い、言語モデルをローカルで実行", "アプリ、ファイル、音量、スクリーンショットを操作"],
    },
    stack: ["Python", "Ollama", "Tkinter"],
  },
  {
    id: "hologram",
    kind: "live",
    name: "Gesture 3D Hologram",
    year: "2026",
    status: { en: "Open source", ja: "オープンソース" },
    tagline: { en: "Turn a 3D model with your hand, in the browser", ja: "ブラウザ上の3Dモデルを手で動かす" },
    description: {
      en: "A wireframe hologram that follows your hand through the webcam. Everything runs in the browser, with nothing to install.",
      ja: "ウェブカメラを通して手の動きに追従するワイヤーフレームのホログラムです。すべてブラウザ上で動作し、インストールは不要です。",
    },
    points: {
      en: ["Real-time hand tracking", "3D rendering with Three.js"],
      ja: ["リアルタイムのハンドトラッキング", "Three.jsによる3D描画"],
    },
    stack: ["JavaScript", "Three.js", "MediaPipe"],
    github: "https://github.com/Sithija-Kalhara/Gesture-Controlled-Interactive-3D-Hologram-Interface",
  },
  {
    id: "mrflexy",
    kind: "live",
    featured: true,
    name: "Mr. Flexy",
    year: "2019–",
    status: { en: "Live", ja: "活動中" },
    tagline: { en: "Sithija Kalhara's gaming channel", ja: "シティジャ・カルハーラのゲームチャンネル" },
    description: {
      en: "Mr. Flexy is Sithija's gaming name. Gameplay videos and live streams in Sinhala and English on YouTube, TikTok and Facebook since 2019.",
      ja: "Mr. Flexyはシティジャの配信者名です。2019年から、シンハラ語と英語のゲーム動画・ライブ配信をYouTube、TikTok、Facebookで公開しています。",
    },
    points: {
      en: ["YouTube: @mrflexy1", "TikTok: @mr._.flexy", "Bilingual content (Sinhala + English)"],
      ja: ["YouTube:@mrflexy1", "TikTok:@mr._.flexy", "シンハラ語と英語のバイリンガル配信"],
    },
    stack: ["OBS Studio", "After Effects", "YouTube", "TikTok"],
    url: "https://www.youtube.com/@mrflexy1",
  },
];

export type TimelineItem = {
  year: string;
  title: T;
  org: T;
  type: "education" | "work" | "project" | "milestone";
  description: T;
  tags?: string[];
  current?: boolean;
};

export const timeline: TimelineItem[] = [
  {
    year: "2026–Present",
    title: {
      en: "AI Student",
      ja: "AI学生",
    },
    org: {
      en: "Chuo College of AI, Japan",
      ja: "中央AI専門学校",
    },
    type: "education",
    description:
      {
      en: "Studying artificial intelligence and machine learning at Chuo College of AI in Oyama, Tochigi, Japan. Combining formal AI education with active full-stack development.",
      ja: "栃木県小山市の中央AI専門学校で、AIと機械学習を学んでいます。学校での学習と並行して、フルスタック開発も続けています。",
    },
    tags: ["AI", "Machine Learning", "Japan"],
    current: true,
  },
  {
    year: "2023–Present",
    title: {
      en: "Founder & Full-Stack Developer",
      ja: "創業者・フルスタック開発者",
    },
    org: {
      en: "Eyerone",
      ja: "Eyerone",
    },
    type: "work",
    description:
      {
      en: "Founded and solely built Eyerone — a full social media and live streaming platform. Handling everything from architecture design to deployment, payments, and real-time streaming infrastructure.",
      ja: "SNS・ライブ配信プラットフォーム「Eyerone」を創業し、一人で開発。設計からデプロイ、決済、リアルタイム配信の基盤まで、すべてを担当しています。",
    },
    tags: ["Next.js", "Node.js", "Cloudflare", "Stripe", "HLS"],
    current: true,
  },
  {
    year: "2024",
    title: {
      en: "Portfolio Launch",
      ja: "ポートフォリオ公開",
    },
    org: {
      en: "sithijakalhara.com",
      ja: "sithijakalhara.com",
    },
    type: "project",
    description:
      {
      en: "Launched a cinematic personal portfolio with 3D Three.js scene, NEXUS AI assistant, YouTube live integration, and full technical SEO (JSON-LD, sitemap, dynamic OG images).",
      ja: "Three.jsの3Dシーン、AIアシスタントNEXUS、YouTube連携、SEO対策を備えたポートフォリオを公開。",
    },
    tags: ["Three.js", "Next.js", "AI", "SEO"],
    current: false,
  },
  {
    year: "2023",
    title: {
      en: "Full-Stack Developer",
      ja: "フルスタック開発者",
    },
    org: {
      en: "Freelance & Personal Projects",
      ja: "フリーランス・個人開発",
    },
    type: "work",
    description:
      {
      en: "Expanded into freelance full-stack development — scaling CartoonLK (streaming platform, started 2022). Deepened expertise in MongoDB, Express, and Cloudflare infrastructure.",
      ja: "フリーランスとして活動の幅を広げ、2022年に始めた配信サイトCartoonLKを拡張。MongoDB、Express、Cloudflareの知識を深めました。",
    },
    tags: ["React", "MongoDB", "Express", "Cloudflare"],
    current: false,
  },
  {
    year: "2022",
    title: {
      en: "UI/UX Designer",
      ja: "UI/UXデザイナー",
    },
    org: {
      en: "Self-directed",
      ja: "独学",
    },
    type: "milestone",
    description:
      {
      en: "Developed strong UI/UX design skills using Figma. Started combining design thinking with engineering to build visually polished, performance-optimized web applications.",
      ja: "Figmaを使ったUI/UXデザインを習得。デザインの考え方と開発を組み合わせ、見た目と性能を両立したWebアプリを作り始めました。",
    },
    tags: ["Figma", "UI/UX", "Design Systems"],
    current: false,
  },
  {
    year: "2019",
    title: {
      en: "Gaming Content Creator",
      ja: "ゲームコンテンツクリエイター",
    },
    org: {
      en: "Mr. Flexy — YouTube & TikTok",
      ja: "Mr. Flexy(YouTube・TikTok)",
    },
    type: "milestone",
    description:
      {
      en: "Launched the Mr. Flexy gaming brand on YouTube and TikTok. Started with Apex Legends and Free Fire content, growing a bilingual community. Simultaneously began self-teaching web development.",
      ja: "YouTubeとTikTokでゲームブランド「Mr. Flexy」を開始。Apex LegendsとFree Fireから始め、シンハラ語と英語のコミュニティを育ててきました。同時にWeb開発の独学も開始。",
    },
    tags: ["YouTube", "TikTok", "Gaming", "Content Creation"],
    current: true,
  },
  {
    year: "2019",
    title: {
      en: "Started Coding",
      ja: "プログラミング開始",
    },
    org: {
      en: "Self-taught",
      ja: "独学",
    },
    type: "milestone",
    description:
      {
      en: "Began the self-taught coding journey with HTML, CSS, and JavaScript. Driven by a passion for building things, rapidly progressed to React, Node.js, and beyond.",
      ja: "HTML、CSS、JavaScriptから独学を開始。作ることへの情熱を原動力に、React、Node.jsへと進みました。",
    },
    tags: ["HTML", "CSS", "JavaScript", "Self-taught"],
    current: false,
  },
];
