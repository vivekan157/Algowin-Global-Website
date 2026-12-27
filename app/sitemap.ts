import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { pagePaths } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return pagePaths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
