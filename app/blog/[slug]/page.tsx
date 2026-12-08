import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import VeronicaChatBubble from "@/components/VeronicaChatBubble";
import { BLOG_PATH, CLUSTER_LABELS, absoluteUrl, formatDate, getPost, getPosts, postPath } from "@/lib/blog";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  // O export estático recusa lista vazia. Sem artigo, gera um caminho
  // fantasma que cai no notFound() e não entra no sitemap.
  return posts.length ? posts.map(({ slug }) => ({ slug })) : [{ slug: "_vazio" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return {};
  const base = pageMetadata({
    title: p.title,
    description: p.description,
    path: postPath(slug),
    image: p.image ?? "/og/home.png",
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: p.publishedAt,
      modifiedTime: p.updatedAt ?? p.publishedAt,
      authors: [p.author],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) notFound();

  const url = `${SITE_URL}${postPath(p.slug)}`;
  const cta = SOLUTIONS.find((s) => solutionPath(s.slug) === p.cta);
  const others = (await getPosts()).filter((o) => o.slug !== p.slug).slice(0, 3);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.publishedAt,
      dateModified: p.updatedAt ?? p.publishedAt,
      mainEntityOfPage: url,
      url,
      ...(p.image ? { image: absoluteUrl(SITE_URL, p.image) } : {}),
      author: { "@type": "Organization", name: p.author, url: SITE_URL },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      inLanguage: "pt-BR",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}${BLOG_PATH}` },
        { "@type": "ListItem", position: 3, name: p.title, item: url },
      ],
    },
  ];

  return (
    <main>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto max-w-3xl px-4 pb-16 pt-28 sm:px-6 lg:pt-36">
        <nav aria-label="Caminho" className="text-sm text-ink-soft">
          <a href={BLOG_PATH} className="hover:text-brand-600">Blog</a>
          {p.cluster && CLUSTER_LABELS[p.cluster] && <span> / {CLUSTER_LABELS[p.cluster]}</span>}
        </nav>
        <header className="mt-4 space-y-5">
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="text-lg leading-relaxed text-ink-soft">{p.description}</p>
          <p className="text-sm text-ink-soft">
            {p.author} · <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min de leitura
          </p>
        </header>

        {p.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={p.imageAlt ?? ""} className="mt-10 aspect-[16/9] w-full rounded-xl border border-line object-cover" />
        )}

        <div className="blog-body mt-10" dangerouslySetInnerHTML={{ __html: p.html }} />

        {cta && (
          <aside className="mt-14 rounded-xl bg-paper p-6 sm:p-8">
            <p className="text-sm font-semibold text-brand-600">Na prática</p>
            <p className="mt-2 text-xl font-bold">{cta.h1}</p>
            <a href={solutionPath(cta.slug)} className="btn mt-5">Conhecer a solução</a>
          </aside>
        )}

        {p.sources.length > 0 && (
          <section className="mt-14 border-t border-line pt-8">
            <h2 className="text-lg font-bold">Fontes</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
              {p.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener" className="underline hover:text-brand-600">{s.title}</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {others.length > 0 && (
          <nav aria-label="Outros artigos" className="mt-14 border-t border-line pt-8">
            <h2 className="text-lg font-bold">Leia também</h2>
            <ul className="mt-4 space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <a href={postPath(o.slug)} className="font-medium hover:text-brand-600">{o.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
      <CTA />
      <Footer />
      <VeronicaChatBubble />
    </main>
  );
}
