import type { Metadata } from "next";
import { BASE_URL, type Lang } from "@/data/site";

const text = {
  en: {
    title: "Sithija Kalhara (Mr. Flexy) | Full-Stack Developer, Founder of Eyerone",
    description:
      "Sithija Kalhara, also known as the gaming streamer Mr. Flexy, is a full-stack developer from Sri Lanka based in Oyama, Japan, and the founder of Eyerone.",
  },
  ja: {
    title: "シティジャ・カルハーラ (Mr. Flexy) | フルスタック開発者・Eyerone創業者",
    description:
      "スリランカ出身、栃木県小山市在住のフルスタック開発者、シティジャ・カルハーラ(ゲーム配信者名 Mr. Flexy)のポートフォリオ。React、Next.js、Node.js、MongoDB、CloudflareでWebサービスを開発しています。",
  },
};

const flexy = {
  en: {
    title: "Mr. Flexy (@mrflexy1) | Gaming YouTube Channel by Sithija Kalhara",
    description: "Mr. Flexy (Mr.Flexy, @mrflexy1) is the Sinhala and English gaming YouTube channel of Sithija Kalhara, a Sri Lankan streamer and developer in Japan. Watch the videos.",
  },
  ja: {
    title: "Mr. Flexy (@mrflexy1) | シティジャ・カルハーラのゲームYouTubeチャンネル",
    description: "Mr. Flexy(@mrflexy1)は、栃木県小山市在住のスリランカ出身ゲーム配信者・開発者、シティジャ・カルハーラ(Sithija Kalhara)のYouTubeチャンネルです。",
  },
};

export function buildMetadata(lang: Lang, page: "home" | "flexy" = "home"): Metadata {
  const { title, description } = (page === "flexy" ? flexy : text)[lang];
  const path = page === "flexy" ? "/mr-flexy" : "";
  const en = `${BASE_URL}${path}`;
  const ja = `${BASE_URL}/ja${path}`;
  const url = lang === "ja" ? ja : en;
  const image = { url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: "Sithija Kalhara" };
  return {
    metadataBase: new URL(BASE_URL),
    title,
    description,
    authors: [{ name: "Sithija Kalhara", url: BASE_URL }],
    creator: "Sithija Kalhara",
    alternates: { canonical: url, languages: { en, ja, "x-default": en } },
    openGraph: { type: "profile", firstName: "Sithija", lastName: "Kalhara", title, description, url, siteName: "Sithija Kalhara", locale: lang === "ja" ? "ja_JP" : "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-touch-icon.png" },
    manifest: "/manifest.json",
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  };
}
