"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { copy } from "@/data/copy";
import { links, type Lang } from "@/data/site";

type Video = { type: "live" | "video"; videoId: string; title: string; thumbnail?: string };

export function Stream({ lang }: { lang: Lang }) {
  const t = copy[lang].stream;
  const [video, setVideo] = useState<Video | null>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    fetch("/api/youtube")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => (d.videoId ? setVideo(d) : setFailed(true)))
      .catch(() => setFailed(true));
  }, []);

  return (
    <section id="stream" className="stream">
      <div className="wrap stream-grid">
        <div>
          <h2>Mr. Flexy</h2>
          <p>{t.body}</p>
          <p className="hero-actions">
            <a className="button" href={links.youtube} target="_blank" rel="noopener noreferrer">{t.youtube}</a>
            <a className="text-link" href={links.tiktok} target="_blank" rel="noopener noreferrer">{t.tiktok}</a>
            <a className="text-link" href={lang === "ja" ? "/ja/mr-flexy" : "/mr-flexy"}>{t.more}</a>
          </p>
        </div>
        <div className="player">
          {playing && video ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : video ? (
            <button type="button" onClick={() => setPlaying(true)} aria-label={`${t.play}: ${video.title}`}>
              {video.thumbnail && <Image src={video.thumbnail} alt="" fill sizes="(max-width: 900px) 100vw, 640px" unoptimized />}
              <span className="play"><Play size={28} fill="currentColor" aria-hidden="true" /></span>
              <span className="caption"><b data-live={video.type === "live"}>{video.type === "live" ? t.live : t.latest}</b> {video.title}</span>
            </button>
          ) : failed ? (
            <a href={links.youtube} target="_blank" rel="noopener noreferrer"><span className="play"><Play size={28} fill="currentColor" aria-hidden="true" /></span><span className="caption">{t.failed}</span></a>
          ) : (
            <p role="status">{t.loading}</p>
          )}
        </div>
      </div>
    </section>
  );
}
