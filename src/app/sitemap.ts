import type { MetadataRoute } from "next";
import { BASE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/mr-flexy"].flatMap((path) => {
    const languages = { en: `${BASE_URL}${path}`, ja: `${BASE_URL}/ja${path}` };
    return Object.values(languages).map((url) => ({ url, lastModified: new Date(), changeFrequency: "monthly" as const, priority: path ? 0.8 : 1, alternates: { languages } }));
  });
}
