"use client";

import { useEffect, useRef, useState } from "react";
import { copy } from "@/data/copy";
import { links, type Lang } from "@/data/site";

type Day = { date: string; count: number };
type Data = {
  public_repos: number;
  topLangs: { lang: string; count: number }[];
  contributions: { total: number; currentStreak: number; longestStreak: number; maxCount: number; weeks: { days: Day[] }[] } | null;
};

const level = (count: number, max: number) => (count === 0 ? 0 : Math.min(4, Math.ceil(count / Math.max(1, max / 4))));

export function GitHub({ lang }: { lang: Lang }) {
  const t = copy[lang].stats;
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  // On narrow screens the calendar scrolls; start at the most recent week.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [data]);

  const c = data?.contributions;
  return (
    <section id="stats" className="section wrap">
      <h2>{t.title}</h2>
      {!data && <p className="muted" role="status">{failed ? t.failed : t.loading}</p>}
      {c && (
        <>
          <p className="lead-tag">{t.lead(c.total.toLocaleString("en-US"))}</p>
          <div className="calendar" ref={scroller} tabIndex={0} role="img" aria-label={t.lead(c.total.toLocaleString("en-US"))}>
            {c.weeks.map((w) => (
              <div key={w.days[0]?.date}>
                {w.days.map((d) => <i key={d.date} data-level={level(d.count, c.maxCount)} title={t.count(d.count, d.date)} />)}
              </div>
            ))}
          </div>
          <p className="legend" aria-hidden="true">
            {t.less} {[0, 1, 2, 3, 4].map((l) => <i key={l} data-level={l} />)} {t.more}
          </p>
        </>
      )}
      {data && (
        <dl className="facts">
          {c && <div><dt>{t.current}</dt><dd>{t.days(c.currentStreak)}</dd></div>}
          {c && <div><dt>{t.longest}</dt><dd>{t.days(c.longestStreak)}</dd></div>}
          <div><dt>{t.repos}</dt><dd>{data.public_repos}</dd></div>
          {data.topLangs.length > 0 && <div><dt>{t.langs}</dt><dd>{data.topLangs.slice(0, 3).map((l) => l.lang).join(", ")}</dd></div>}
        </dl>
      )}
      <p className="links"><a className="text-link" href={links.github} target="_blank" rel="noopener noreferrer">{t.open}</a></p>
    </section>
  );
}
