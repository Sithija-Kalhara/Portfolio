import type { Lang } from "./site";

type T = Record<Lang, string>;

export type Project = {
  id: string;
  name: string;
  year: string;
  status: T;
  tagline: T;
  description: T;
  points: Record<Lang, string[]>;
  stack: string[];
  /** Leave out links to private repos: visitors get a 404. */
  url?: string;
  github?: string;
};

/** The first project is shown large. Order here is the order on the page. */
export const projects: Project[] = [
  {
    id: "eyerone",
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
    stack: ["Next.js", "Node.js", "Express", "MongoDB", "Cloudflare", "Stripe"],
    url: "https://www.eyerone.com",
  },
  {
    id: "cartoonlk",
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
];

export const stackGroups: { label: T; items: string[] }[] = [
  { label: { en: "Interfaces", ja: "フロントエンド" }, items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind", "Three.js"] },
  { label: { en: "Servers and data", ja: "バックエンド・データ" }, items: ["Node.js", "Express", "MongoDB", "Python"] },
  { label: { en: "Shipping", ja: "運用・ツール" }, items: ["Cloudflare", "Docker", "Git"] },
];

export const timeline: { year: string; title: T; body: T }[] = [
  {
    year: "2019",
    title: { en: "First code, first streams", ja: "プログラミングと配信を開始" },
    body: {
      en: "Taught myself HTML, CSS and JavaScript, and started the Mr. Flexy gaming channel the same year.",
      ja: "HTML、CSS、JavaScriptを独学で学び始め、同じ年にゲームチャンネル「Mr. Flexy」を開設。",
    },
  },
  {
    year: "2022",
    title: { en: "CartoonLK and interface design", ja: "CartoonLKとUIデザイン" },
    body: {
      en: "Started CartoonLK, and learned to design in Figma before building.",
      ja: "CartoonLKの開発を開始。Figmaで設計してから作る進め方を習得。",
    },
  },
  {
    year: "2023",
    title: { en: "Founded Eyerone", ja: "Eyeroneを創業" },
    body: {
      en: "Began building Eyerone alone, alongside freelance full-stack work.",
      ja: "フリーランスの開発と並行して、Eyeroneの開発を一人で開始。",
    },
  },
  {
    year: "2026",
    title: { en: "Studying AI in Japan", ja: "日本でAIを学ぶ" },
    body: {
      en: "Joined Chuo College of AI in Oyama, Tochigi, to study AI and data science.",
      ja: "栃木県小山市の中央AI専門学校に入学し、AIとデータサイエンスを学習中。",
    },
  },
];

/** Names of the projects that use a given technology. */
export const usedIn = (tech: string) => projects.filter((p) => p.stack.includes(tech)).map((p) => p.name);
