import type { MetadataRoute } from "next";
import { SITE, products } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/sell-plastic-scrap", "/about", "/contact", ...products.map((p) => `/products/${p.slug}`)].map((path) => ({
    url: `${SITE}${path}`,
  }));
}
