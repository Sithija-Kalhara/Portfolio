"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { copy } from "@/data/copy";
import type { Lang } from "@/data/site";

export function Header({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting), { rootMargin: "-72px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header" data-solid={solid || open} data-open={open}>
      <a className="skip" href="#projects">{t.skip}</a>
      <div className="wrap header-row">
        <a className="home" href="#top" onClick={() => setOpen(false)}>sithijakalhara.com</a>
        <nav id="nav" aria-label={t.menu}>
          {Object.entries(t.nav).map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="lang" href={lang === "en" ? "/ja" : "/"} hrefLang={lang === "en" ? "ja" : "en"} lang={lang === "en" ? "ja" : "en"}>
          {t.otherLang}
        </a>
        <button type="button" className="menu" aria-expanded={open} aria-controls="nav" aria-label={open ? t.close : t.menu} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
