export const CHANNEL_ID = "UCFK9phR6Au3AVhUw95n71fQ"; // @mrflexy1

export type ChannelVideo = { id: string; title: string; published: string; views: number };

const decode = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

async function fromRSS(): Promise<ChannelVideo[]> {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`, { next: { revalidate: 3600 } });
  if (!res.ok) return [];
  return (await res.text()).split("<entry>").slice(1).flatMap((entry) => {
    const id = entry.match(/<yt:videoId>([^<]+)</)?.[1];
    const title = entry.match(/<title>([^<]+)</)?.[1];
    const published = entry.match(/<published>([^<]+)</)?.[1];
    if (!id || !title || !published) return [];
    return [{ id, title: decode(title), published, views: Number(entry.match(/views="(\d+)"/)?.[1] ?? 0) }];
  });
}

// Two quota units an hour. Used when YouTube refuses the RSS feed to the server.
async function fromAPI(): Promise<ChannelVideo[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return [];
  const get = async (path: string) =>
    (await fetch(`https://www.googleapis.com/youtube/v3/${path}&key=${key}`, { next: { revalidate: 3600 } })).json();
  const uploads = CHANNEL_ID.replace(/^UC/, "UU");
  const list = await get(`playlistItems?part=contentDetails&maxResults=15&playlistId=${uploads}`);
  const ids = (list.items ?? []).map((i: any) => i.contentDetails.videoId).join(",");
  if (!ids) return [];
  const videos = await get(`videos?part=snippet,statistics&id=${ids}`);
  return (videos.items ?? []).map((v: any) => ({
    id: v.id, title: v.snippet.title, published: v.snippet.publishedAt, views: Number(v.statistics?.viewCount ?? 0),
  }));
}

/** The most watched of the channel's 15 latest uploads, one per title. Empty when YouTube can't be reached. */
export async function getChannelVideos(count = 6): Promise<ChannelVideo[]> {
  let videos = await fromRSS().catch(() => []);
  if (!videos.length) videos = await fromAPI().catch(() => []);
  const seen = new Set<string>();
  return videos
    .sort((a, b) => b.views - a.views)
    .filter((v) => !seen.has(v.title) && seen.add(v.title))
    .slice(0, count);
}
