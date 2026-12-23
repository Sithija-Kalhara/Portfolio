import Image from "next/image";
import portrait from "../../public/sithija-kalhara.jpg";
import { copy } from "@/data/copy";
import { stackGroups, timeline, usedIn } from "@/data/projects";
import type { Lang } from "@/data/site";

export function About({ lang }: { lang: Lang }) {
  const t = copy[lang].about;
  return (
    <section id="about" className="section wrap">
      <h2>{t.title}</h2>
      <div className="about">
        <Image src={portrait} alt={t.portrait} className="portrait" sizes="(max-width: 760px) 60vw, 380px" />
        <div className="bio">
          {t.bio.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
      <h3 id="experience" className="sub">{t.journey}</h3>
      <ol className="journey">
        {timeline.map((x) => (
          <li key={x.year}>
            <time dateTime={x.year}>{x.year}</time>
            <h4>{x.title[lang]}</h4>
            <p>{x.body[lang]}</p>
          </li>
        ))}
      </ol>
      <h3 id="stack" className="sub">{t.stack}</h3>
      <div className="stack">
        {stackGroups.map((g) => (
          <div key={g.label.en}>
            <h4>{g.label[lang]}</h4>
            <dl>
              {g.items.map((item) => (
                <div key={item}>
                  <dt>{item}</dt>
                  <dd>{[...usedIn(item), ...(item === "TypeScript" ? [t.thisSite] : [])].join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
