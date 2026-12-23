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
import type { Lang } from "@/data/site";

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <StructuredData lang={lang} />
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
}
