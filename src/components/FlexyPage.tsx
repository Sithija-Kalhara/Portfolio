import Image from "next/image";
import portrait from "../../public/sithija-kalhara.jpg";
import { StructuredData } from "./StructuredData";
import { copy } from "@/data/copy";
import { links, type Lang } from "@/data/site";

const channels = [
  ["YouTube", links.youtube],
  ["TikTok", links.tiktok],
  ["Facebook", links.facebookGaming],
];

export function FlexyPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const home = lang === "ja" ? "/ja" : "/";
  return (
    <main className="stream flexy">
      <StructuredData lang={lang} page="flexy" />
      <div className="wrap">
        <div className="flexy-top">
          <a href={home}>sithijakalhara.com</a>
          <a className="lang" href={lang === "ja" ? "/mr-flexy" : "/ja/mr-flexy"} hrefLang={lang === "ja" ? "en" : "ja"} lang={lang === "ja" ? "en" : "ja"}>{t.otherLang}</a>
        </div>
        <h1>{t.flexy.title}</h1>
        <div className="flexy-grid">
          <div>
            <p className="big">{t.flexy.intro}</p>
            <p>{t.flexy.body}</p>
            <dl>
              {t.flexy.facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
              <div>
                <dt>{t.flexy.find}</dt>
                <dd>
                  {channels.map(([name, href], i) => (
                    <span key={name}>{i > 0 && ", "}<a href={href} target="_blank" rel="me noopener noreferrer">{name}</a></span>
                  ))}
                </dd>
              </div>
            </dl>
            <p className="hero-actions">
              <a className="button" href={links.youtube} target="_blank" rel="me noopener noreferrer">{t.stream.youtube}</a>
              <a className="text-link" href={home}>{t.flexy.home}</a>
            </p>
          </div>
          <Image src={portrait} alt={t.about.portrait} sizes="(max-width: 960px) 100vw, 540px" priority />
        </div>
      </div>
    </main>
  );
}
