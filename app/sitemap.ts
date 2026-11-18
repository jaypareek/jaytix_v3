import type { MetadataRoute } from "next";
import { SERVICES, SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/about", "/contact", ...SERVICES.map((s) => `/services/${s.slug}`)];
  return pages.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date() }));
}
