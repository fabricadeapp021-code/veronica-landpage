import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";
import { DOMAINS, PRODUCTS, productPath } from "@/lib/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/tecnologia/", ...PRODUCTS.map(productPath), ...DOMAINS.map(productPath), ...SOLUTIONS.map((s) => solutionPath(s.slug))].map((path) => ({ url: `${SITE_URL}${path}` }));
}
