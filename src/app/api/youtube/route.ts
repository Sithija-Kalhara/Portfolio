import { NextResponse } from "next/server";

const CHANNEL_ID = "UCFK9phR6Au3AVhUw95n71fQ"; // @mrflexy1
const API_KEY    = process.env.YOUTUBE_API_KEY;

export const revalidate = 900;

// A live search costs 100 of the 10,000 free daily quota units, so it runs at most
// once every 15 minutes. The latest video comes from the free RSS feed.
async function fetchLive() {
  if (!API_KEY) return null;
  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&eventType=live&type=video&key=${API_KEY}`,
    { next: { revalidate: 900 } }
  );
  const v = (await res.json()).items?.[0];
  if (!v) return null;
  return { type: "live" as const, videoId: v.id.videoId, title: v.snippet.title, thumbnail: v.snippet.thumbnails?.high?.url };
}

// Costs 1 quota unit. Used when YouTube refuses the RSS feed to the server.
async function fetchLatest() {
  if (!API_KEY) return null;
  const uploads = CHANNEL_ID.replace(/^UC/, "UU");
  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=1&playlistId=${uploads}&key=${API_KEY}`,
    { next: { revalidate: 900 } }
  );
  const v = (await res.json()).items?.[0]?.snippet;
  if (!v) return null;
  return { type: "video" as const, videoId: v.resourceId.videoId, title: v.title, thumbnail: v.thumbnails?.high?.url };
}

async function fetchViaRSS() {
  const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
  const res    = await fetch(rssUrl, { next: { revalidate: 900 } });
  const xml    = await res.text();

  // Parse first <entry> from RSS
  const videoIdMatch = xml.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
  const titleMatch   = xml.match(/<entry>[\s\S]*?<title>([^<]+)<\/title>/); // the video's title, not the channel's

  if (!videoIdMatch) return null;

  const videoId  = videoIdMatch[1];
  const title    = titleMatch?.[1] ?? "Latest Video";
  const thumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return {
    type:      "video" as const,
    videoId,
    title,
    thumbnail,
  };
}

export async function GET() {
  const live = await fetchLive().catch(() => null);
  const data = live ?? (await fetchViaRSS().catch(() => null)) ?? (await fetchLatest().catch(() => null));
  return data
    ? NextResponse.json(data)
    : NextResponse.json({ error: "No videos found" }, { status: 502, headers: { "Cache-Control": "no-store" } });
}
