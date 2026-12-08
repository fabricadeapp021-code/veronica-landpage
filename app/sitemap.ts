import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";
import { DOMAINS, PRODUCTS, productPath } from "@/lib/products";
import { BLOG_PATH, getPosts, postPath } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/tecnologia/", BLOG_PATH, ...PRODUCTS.map(productPath), ...DOMAINS.map(productPath), ...SOLUTIONS.map((s) => solutionPath(s.slug))].map((path) => ({ url: `${SITE_URL}${path}` }));
  const posts = getPosts().map((p) => ({ url: `${SITE_URL}${postPath(p.slug)}`, lastModified: p.updated ?? p.date }));
  return [...pages, ...posts];
}
