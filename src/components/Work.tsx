import { Plus } from "lucide-react";
import { copy } from "@/data/copy";
import { projects, type Project } from "@/data/projects";
import type { Lang } from "@/data/site";

function Links({ p, lang }: { p: Project; lang: Lang }) {
  const t = copy[lang].work;
  if (!p.url && !p.github) return null;
  return (
    <p className="links">
      {p.url && <a className="text-link" href={p.url} target="_blank" rel="noopener noreferrer">{t.visit} {new URL(p.url).hostname.replace("www.", "")}</a>}
      {p.github && <a className="text-link" href={p.github} target="_blank" rel="noopener noreferrer">{t.code}</a>}
    </p>
  );
}

export function Work({ lang }: { lang: Lang }) {
  const t = copy[lang].work;
  const [lead, ...rest] = projects;
  return (
    <section id="projects" className="section wrap">
      <h2>{t.title}</h2>
      <article className="lead">
        <div>
          <h3>{lead.name}</h3>
          <p className="lead-tag">{lead.tagline[lang]}</p>
          <p>{lead.description[lang]}</p>
          <p className="status">{lead.status[lang]}</p>
          <Links p={lead} lang={lang} />
        </div>
        <dl className="spec">
          {lead.points[lang].map((point) => {
            const [term, ...body] = point.split(/:|:/);
            return (
              <div key={point}>
                <dt>{term}</dt>
                <dd>{body.join(":").trim()}</dd>
              </div>
            );
          })}
          <div>
            <dt>{t.builtWith}</dt>
            <dd>{lead.stack.join(", ")}</dd>
          </div>
        </dl>
      </article>
      <div className="rows">
        {rest.map((p) => (
          <details key={p.id} className="row">
            <summary>
              <h3>{p.name}</h3>
              <span className="row-tag">{p.tagline[lang]}</span>
              <span className="row-status">{p.status[lang]}</span>
              <span className="row-year">{p.year}</span>
              <Plus className="row-icon" size={20} aria-hidden="true" />
            </summary>
            <div className="row-body">
              <div>
                <p>{p.description[lang]}</p>
                <Links p={p} lang={lang} />
              </div>
              <ul>
                {p.points[lang].map((x) => <li key={x}>{x}</li>)}
                <li>{t.builtWith}: {p.stack.join(", ")}</li>
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
