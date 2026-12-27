import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Focus } from "@/components/sections/Focus";
import { Footer } from "@/components/sections/Footer";
import { GitHubStats } from "@/components/sections/GitHubStats";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { NEXUSChat } from "@/components/sections/NEXUSChat";
import { Projects } from "@/components/sections/Projects";
import { StreamSection } from "@/components/sections/StreamSection";
import { TechGrid } from "@/components/sections/TechGrid";
import { Writing } from "@/components/sections/Writing";
import { StructuredData } from "@/components/StructuredData";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ViewSwitch } from "@/components/os/ViewSwitch";
import type { Lang } from "@/data/site";

export function HomePage({ lang }: { lang: Lang }) {
  // Classic scrolling site: what phones and search engines get.
  const classic = (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <TechGrid />
        <Projects />
        <Experience />
        <Focus />
        <GitHubStats />
        <StreamSection />
        <Writing lang={lang} />
        <Contact />
      </main>
      <Footer />
      <NEXUSChat />
    </>
  );

  // The same sections, reused as EyeroneOS app windows on desktop.
  const panels = {
    stack: <TechGrid />,
    timeline: (<><Experience /><Focus /></>),
    github: <GitHubStats />,
    stream: <StreamSection />,
    writing: <Writing lang={lang} />,
    contact: <Contact />,
  };

  return (
    <>
      <StructuredData lang={lang} />
      <ViewSwitch classic={classic} panels={panels} />
    </>
  );
}
