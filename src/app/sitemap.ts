import type { MetadataRoute } from "next";
import { BASE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: BASE_URL, ja: `${BASE_URL}/ja` };
  return [BASE_URL, `${BASE_URL}/ja`].map((url) => ({ url, lastModified: new Date(), changeFrequency: "monthly", priority: 1, alternates: { languages } }));
}
