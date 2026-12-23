import type { Metadata } from "next";
import { BASE_URL, type Lang } from "@/data/site";

const text = {
  en: {
    title: "Sithija Kalhara | Full-Stack Developer and Founder of Eyerone",
    description:
      "Sithija Kalhara is a full-stack developer and the founder of Eyerone, from Sri Lanka and based in Oyama, Japan. React, Next.js, Node.js, MongoDB and Cloudflare. Streams games as Mr. Flexy.",
  },
  ja: {
    title: "シティジャ・カルハーラ | フルスタック開発者・Eyerone創業者",
    description:
      "スリランカ出身、栃木県小山市在住のフルスタック開発者、シティジャ・カルハーラのポートフォリオ。React、Next.js、Node.js、MongoDB、CloudflareでWebサービスを開発しています。",
  },
};

export function buildMetadata(lang: Lang): Metadata {
  const { title, description } = text[lang];
  const url = lang === "ja" ? `${BASE_URL}/ja` : BASE_URL;
  const image = { url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: "Sithija Kalhara" };
  return {
    metadataBase: new URL(BASE_URL),
    title,
    description,
    authors: [{ name: "Sithija Kalhara", url: BASE_URL }],
    creator: "Sithija Kalhara",
    alternates: { canonical: url, languages: { en: BASE_URL, ja: `${BASE_URL}/ja`, "x-default": BASE_URL } },
    openGraph: { type: "profile", firstName: "Sithija", lastName: "Kalhara", title, description, url, siteName: "Sithija Kalhara", locale: lang === "ja" ? "ja_JP" : "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-touch-icon.png" },
    manifest: "/manifest.json",
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  };
}
