import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoPageView from "@/components/InfoPageView";
import { PRODUCTS, productPath } from "@/lib/products";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.description, path: productPath(p), image: "/og/home.png" });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) notFound();
  return <InfoPageView page={p} />;
}
