import Image from "next/image";
import portrait from "../../public/sithija-kalhara.jpg";
import { StructuredData } from "./StructuredData";
import { links, type Lang } from "@/data/site";
import { getChannelVideos } from "@/lib/youtube";

const text = {
  en: {
    is: "Mr. Flexy is",
    name: "Sithija Kalhara",
    intro: "Mr. Flexy is the gaming name of Sithija Kalhara, a full-stack developer from Sri Lanka who lives in Oyama, Japan. They are the same person.",
    body: "Sithija started the Mr. Flexy channel in 2019, the same year he began to code. He plays and streams in Sinhala and English. Away from the stream he builds Eyerone, a social and live-streaming platform for gamers and creators.",
    facts: [["Real name", "Sithija Kalhara"], ["Streaming since", "2019"], ["Languages", "Sinhala, English"], ["Plays", "Apex Legends, Call of Duty, Forza Horizon and story games, on PC, PS5 and mobile"]],
    channels: "Channels",
    videos: "Mr. Flexy on YouTube",
    all: "All videos on @mrflexy1",
    watch: "Watch on YouTube",
    home: "See Sithija's work",
    alt: "Sithija Kalhara, also known as Mr. Flexy",
    other: "日本語",
  },
  ja: {
    is: "Mr. Flexyは、",
    name: "シティジャ・カルハーラ",
    intro: "Mr. Flexyは、栃木県小山市に住むスリランカ出身のフルスタック開発者、シティジャ・カルハーラ(Sithija Kalhara)の配信者名です。同一人物です。",
    body: "プログラミングを始めたのと同じ2019年にチャンネルを開設し、シンハラ語と英語でゲームを配信しています。配信以外では、ゲーマーとクリエイターのためのSNS・ライブ配信プラットフォーム「Eyerone」を開発しています。",
    facts: [["本名", "シティジャ・カルハーラ"], ["配信開始", "2019年"], ["言語", "シンハラ語、英語"], ["ゲーム", "Apex Legends、Call of Duty、Forza Horizon、ストーリーゲームなど(PC・PS5・スマホ)"]],
    channels: "チャンネル",
    videos: "YouTubeのMr. Flexy",
    all: "@mrflexy1の動画をすべて見る",
    watch: "YouTubeで見る",
    home: "シティジャの制作を見る",
    alt: "シティジャ・カルハーラ(Mr. Flexy)",
    other: "English",
  },
};

const channels = [["YouTube @mrflexy1", links.youtube], ["TikTok", links.tiktok], ["Facebook", links.facebookGaming]];

/** For people who search in Sinhala, one of the channel's two languages. */
const sinhala =
  "Mr. Flexy (Mr.Flexy) කියන්නේ සිතිජ කල්හාරගේ ගේමිං YouTube channel එක. සිංහලෙන් සහ ඉංග්‍රීසියෙන් ගේම් වීඩියෝ සහ live streams මෙතනින් බලන්න පුළුවන්.";

/** Red and black: the channel's own colors. */
export async function FlexyPage({ lang }: { lang: Lang }) {
  const t = text[lang];
  const videos = await getChannelVideos();
  const home = lang === "ja" ? "/ja" : "/";
  const row = "grid grid-cols-[7.5rem_1fr] gap-4 border-t border-panel-border py-3.5 text-sm sm:text-base";
  return (
    <main className="relative min-h-screen overflow-hidden pb-20">
      <StructuredData lang={lang} page="flexy" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_50%_at_60%_20%,black,transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,31,79,0.28),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex items-center justify-between py-5 font-mono text-[13px] text-ink-dim">
          <a href={home} className="transition-colors hover:text-ink">sithijakalhara<span className="text-signal-crimson">.</span>com</a>
          <a href={lang === "ja" ? "/mr-flexy" : "/ja/mr-flexy"} hrefLang={lang === "ja" ? "en" : "ja"} lang={lang === "ja" ? "en" : "ja"} className="rounded-full border border-panel-border bg-panel/60 px-4 py-2 transition-colors hover:border-signal-crimson/60 hover:text-ink">{t.other}</a>
        </div>
        <div className="grid items-center gap-12 pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20 lg:pt-16">
          <div>
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight [word-break:keep-all] sm:text-6xl xl:text-7xl">
              {t.is} <br />
              <span className="bg-gradient-to-r from-[#ff1f4f] to-[#ff7a5c] bg-clip-text text-transparent">{t.name}</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink">{t.intro}</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink-dim">{t.body}</p>
            <p lang="si" className="mt-4 max-w-2xl leading-relaxed text-ink-dim">{sinhala}</p>
            <dl className="mt-8 max-w-2xl border-b border-panel-border">
              {t.facts.map(([term, value]) => (
                <div key={term} className={row}><dt className="text-ink-dim">{term}</dt><dd>{value}</dd></div>
              ))}
              <div className={row}>
                <dt className="text-ink-dim">{t.channels}</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1">
                  {channels.map(([name, href]) => (
                    <a key={name} href={href} target="_blank" rel="me noopener noreferrer" className="underline underline-offset-4 transition-colors hover:text-signal-crimson">{name}</a>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href={links.youtube} target="_blank" rel="me noopener noreferrer" className="rounded-full bg-[#d8123c] px-7 py-3.5 font-mono text-[13px] font-medium text-white transition-shadow hover:shadow-glow-crimson">{t.watch}</a>
              <a href={home} className="font-mono text-[13px] text-ink-dim underline underline-offset-4 transition-colors hover:text-ink">{t.home}</a>
            </div>
          </div>
          <Image src={portrait} alt={t.alt} priority sizes="(max-width: 1024px) 100vw, 460px" className="w-full rounded-2xl border border-signal-crimson/40 shadow-glow-crimson" />
        </div>
        {videos.length > 0 && (
          <section className="mt-24">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t.videos}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((v) => (
                <li key={v.id}>
                  <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="relative block aspect-video overflow-hidden rounded-xl border border-panel-border transition-colors group-hover:border-signal-crimson/60">
                      <Image src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" fill unoptimized className="object-cover" />
                    </span>
                    <span className="mt-3 line-clamp-2 leading-snug transition-colors group-hover:text-signal-crimson">{v.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={links.youtube} target="_blank" rel="me noopener noreferrer" className="mt-8 inline-block font-mono text-[13px] text-ink-dim underline underline-offset-4 transition-colors hover:text-ink">{t.all}</a>
          </section>
        )}
      </div>
    </main>
  );
}
