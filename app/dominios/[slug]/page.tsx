import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoPageView from "@/components/InfoPageView";
import { DOMAINS, productPath } from "@/lib/products";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return DOMAINS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = DOMAINS.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.description, path: productPath(p), image: "/og/home.png" });
}

export default async function DomainPage({ params }: Props) {
  const { slug } = await params;
  const p = DOMAINS.find((x) => x.slug === slug);
  if (!p) notFound();
  return <InfoPageView page={p} />;
}
