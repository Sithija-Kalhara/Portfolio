"use client";

import { useEffect, useState } from "react";
import { Sky } from "./Sky";
import { copy } from "@/data/copy";
import type { Lang } from "@/data/site";
import { oyamaHour, sunAltitude, applySky } from "@/lib/sky";

const format = (h: number) => {
  const m = Math.floor(h * 60) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

export function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang].hero;
  const [now, setNow] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const hour = picked ?? now;

  useEffect(() => {
    const tick = () => setNow(oyamaHour());
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (hour !== null) applySky(sunAltitude(hour));
  }, [hour]);

  return (
    <section id="top" className="hero">
      {hour !== null && <Sky hour={hour} />}
      <h1 className="name">
        <span>Sithija</span> <span>Kalhara</span>
      </h1>
      <p className="name reflection" aria-hidden="true">
        <span>Sithija</span> <span>Kalhara</span>
      </p>
      <div className="hero-sea wrap">
        <div>
          <p className="intro">{t.intro}</p>
          <p className="hero-actions">
            <a className="button" href="#contact">{t.contact}</a>
            <a className="text-link" href="/resume.pdf" download="Sithija-Kalhara-Resume.pdf">{t.resume}</a>
          </p>
        </div>
        <div className="clock">
          <p>{t.name}</p>
          <label htmlFor="hour">
            {t.clock} <output htmlFor="hour">{hour === null ? "--:--" : format(hour)}</output>
          </label>
          <input
            id="hour"
            type="range"
            min={0}
            max={23.98}
            step={0.02}
            value={hour ?? 12}
            aria-valuetext={hour === null ? undefined : format(hour)}
            onChange={(e) => setPicked(Number(e.target.value))}
          />
          <button type="button" className="text-link" hidden={picked === null} onClick={() => setPicked(null)}>
            {t.now}
          </button>
        </div>
      </div>
    </section>
  );
}
