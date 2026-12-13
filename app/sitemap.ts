import type { MetadataRoute } from "next";
import { pages } from "@/lib/pages";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1,
      images: ["Front_Image_complex_1.png", "Big_Shop_image.png", "Small_godown_space.png"].map((i) => `${SITE_URL}/images/${i}`) },
    ...pages.map((p) => ({
      url: `${SITE_URL}/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9,
      images: [p.image, ...p.gallery.map((g) => g.src.replace("/images/", ""))].map((i) => `${SITE_URL}/images/${i.replace(/^\/images\//, "")}`),
    })),
    { url: `${SITE_URL}/llms.txt`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];
}
