import type { MetadataRoute } from "next";
import { acts } from "@/lib/acts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/talent", "/book", "/join"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const talent = acts.map((a) => ({
    url: `${site.url}/talent/${a.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
    images: (a.gallery.length ? a.gallery.slice(0, 6) : [a.hero]).map((g) => `${site.url}${g.src}`),
  }));
  return [...pages, ...talent];
}
