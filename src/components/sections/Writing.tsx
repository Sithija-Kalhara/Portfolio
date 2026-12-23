import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { links, type Lang } from "@/data/site";

type Post = { title: string; url: string; published_at: string };

// Shown when dev.to can't be reached. New posts appear by themselves within an hour.
const FALLBACK: Post[] = [
  {
    title: "Stripe Webhooks Were Double-Crediting My Users — Fixed with One Atomic MongoDB Query",
    url: "https://dev.to/sithija_kalhara/stripe-webhooks-were-double-crediting-my-users-fixed-with-one-atomic-mongodb-query-4fl9",
    published_at: "2026-11-15",
  },
  {
    title: "Hi, I'm Sithija Kalhara — Full-Stack Developer & Game Streamer",
    url: "https://dev.to/sithija_kalhara/hi-im-sithija-kalhara-full-stack-developer-game-streamer-4lo8",
    published_at: "2026-07-05",
  },
];

async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch("https://dev.to/api/articles?username=sithija_kalhara&per_page=5", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    const posts = res.ok ? await res.json() : [];
    return Array.isArray(posts) && posts.length ? posts : FALLBACK;
  } catch {
    return FALLBACK;
  }
}

export async function Writing({ lang }: { lang: Lang }) {
  const posts = await getPosts();
  const date = new Intl.DateTimeFormat(lang === "ja" ? "ja-JP" : "en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "Asia/Tokyo" });
  return (
    <section id="writing" className="relative py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-panel-border to-transparent" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal delay={0.05}>
          <h2 className="mt-8 max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {lang === "ja" ? "開発から学んだこと。" : "Notes from the build."}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {posts.map((p, i) => (
            <Reveal key={p.url} delay={0.08 + i * 0.05}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                lang="en"
                className="group flex h-full flex-col justify-between gap-8 rounded-2xl border border-panel-border bg-panel/30 p-6 backdrop-blur-sm transition-all duration-300 hover:border-signal-violet/40 hover:shadow-glow-violet sm:p-7"
              >
                <span className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">{p.title}</span>
                <span className="flex items-center justify-between border-t border-panel-border pt-4 font-mono text-[11px] text-ink-dim">
                  <time dateTime={p.published_at}>{date.format(new Date(p.published_at))}</time>
                  <span className="flex items-center gap-1.5 transition-colors group-hover:text-signal-cyan">dev.to <ArrowUpRight size={13} /></span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <a href={links.devto} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-mono text-[12px] text-ink-dim underline underline-offset-4 transition-colors hover:text-signal-cyan">
          {lang === "ja" ? "dev.toの記事一覧(英語)" : "All posts on dev.to"}
        </a>
      </div>
    </section>
  );
}
