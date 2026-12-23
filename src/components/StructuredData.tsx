import { BASE_URL, links, type Lang } from "@/data/site";

export function StructuredData({ lang }: { lang: Lang }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${BASE_URL}/#person`,
        name: "Sithija Kalhara",
        alternateName: ["Mr. Flexy", "シティジャ・カルハーラ"],
        url: BASE_URL,
        image: `${BASE_URL}/opengraph-image`,
        description: "Full-stack developer and founder of Eyerone, from Sri Lanka, based in Oyama, Japan. Streams games as Mr. Flexy.",
        jobTitle: ["Full-Stack Developer", "Founder"],
        worksFor: { "@type": "Organization", name: "Eyerone", url: "https://www.eyerone.com" },
        affiliation: { "@type": "EducationalOrganization", name: "Chuo College of AI" },
        knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "Cloudflare", "Three.js", "Python", "Artificial intelligence"],
        homeLocation: { "@type": "Place", name: "Oyama, Tochigi, Japan" },
        nationality: { "@type": "Country", name: "Sri Lanka" },
        sameAs: [links.github, links.linkedin, links.devto, links.youtube, links.tiktok, links.facebook],
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        name: "Sithija Kalhara",
        url: BASE_URL,
        inLanguage: lang,
        author: { "@id": `${BASE_URL}/#person` },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
