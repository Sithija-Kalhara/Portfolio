import { copy } from "@/data/copy";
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
  const t = copy[lang].writing;
  const posts = await getPosts();
  const date = new Intl.DateTimeFormat(lang === "ja" ? "ja-JP" : "en-GB", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Tokyo" });
  return (
    <section id="writing" className="section wrap">
      <h2>{t.title}</h2>
      <ul className="posts">
        {posts.map((p) => (
          <li key={p.url}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" lang="en">{p.title}</a>
            <time dateTime={p.published_at}>{date.format(new Date(p.published_at))}</time>
          </li>
        ))}
      </ul>
      <p className="links"><a className="text-link" href={links.devto} target="_blank" rel="noopener noreferrer">{t.all}</a></p>
    </section>
  );
}
