import { BASE_URL, links, PORTRAIT, type Lang } from "@/data/site";
import { CHANNEL_ID } from "@/lib/youtube";

/** Tells search engines that Sithija Kalhara and Mr. Flexy are one person: a single Person with both names. */
export function StructuredData({ lang, page = "home" }: { lang: Lang; page?: "home" | "flexy" }) {
  const person = `${BASE_URL}/#person`;
  const url = `${BASE_URL}${lang === "ja" ? "/ja" : ""}${page === "flexy" ? "/mr-flexy" : ""}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: page === "flexy" ? "Mr. Flexy is Sithija Kalhara" : "Sithija Kalhara (Mr. Flexy)",
        inLanguage: lang,
        mainEntity: { "@id": person },
      },
      {
        "@type": "Person",
        "@id": person,
        name: "Sithija Kalhara",
        givenName: "Sithija",
        familyName: "Kalhara",
        alternateName: ["Mr. Flexy", "Mr.Flexy", "MrFlexy", "mrflexy1", "シティジャ・カルハーラ", "සිතිජ කල්හාර"],
        url: BASE_URL,
        mainEntityOfPage: { "@id": `${url}#page` },
        image: { "@type": "ImageObject", url: PORTRAIT, width: 1200, height: 1200, caption: "Sithija Kalhara, also known as Mr. Flexy" },
        description: "Sithija Kalhara, known in gaming as Mr. Flexy, is a full-stack developer, streamer and the founder of Eyerone. He is from Sri Lanka and lives in Oyama, Japan.",
        jobTitle: ["Full-Stack Developer", "Founder", "Gaming Streamer"],
        worksFor: { "@type": "Organization", name: "Eyerone", url: "https://www.eyerone.com" },
        affiliation: { "@type": "EducationalOrganization", name: "Chuo College of AI" },
        knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "Cloudflare", "Three.js", "Python", "Artificial intelligence", "Video game live streaming"],
        homeLocation: { "@type": "Place", name: "Oyama, Tochigi, Japan" },
        nationality: { "@type": "Country", name: "Sri Lanka" },
        sameAs: [links.github, links.linkedin, links.devto, links.youtube, `https://www.youtube.com/channel/${CHANNEL_ID}`, links.tiktok, links.facebook, links.facebookGaming, links.instagram],
      },
      { "@type": "WebSite", "@id": `${BASE_URL}/#website`, name: "Sithija Kalhara", alternateName: "Mr. Flexy", url: BASE_URL, inLanguage: ["en", "ja"], author: { "@id": person } },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
