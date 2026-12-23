import { About } from "./About";
import { Contact } from "./Contact";
import { GitHub } from "./GitHub";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Nexus } from "./Nexus";
import { Stream } from "./Stream";
import { StructuredData } from "./StructuredData";
import { Work } from "./Work";
import { Writing } from "./Writing";
import { copy } from "@/data/copy";
import type { Lang } from "@/data/site";

export function Page({ lang }: { lang: Lang }) {
  return (
    <>
      <StructuredData lang={lang} />
      <Header lang={lang} />
      <main>
        <Hero lang={lang} />
        <Work lang={lang} />
        <About lang={lang} />
        <GitHub lang={lang} />
        <Stream lang={lang} />
        <Writing lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer className="footer wrap">
        <p>© {new Date().getFullYear()} Sithija Kalhara</p>
        <p>{copy[lang].footer}</p>
      </footer>
      <Nexus lang={lang} />
    </>
  );
}
