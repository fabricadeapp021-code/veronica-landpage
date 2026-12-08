import type { Metadata } from "next";
import Header from "@/components/Header";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import VeronicaChatBubble from "@/components/VeronicaChatBubble";
import { BLOG_PATH, CLUSTER_LABELS, formatDate, getPosts, postPath } from "@/lib/blog";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

// Artigo novo aparece em até 5 minutos (mesmo valor de REVALIDATE em lib/blog).
export const revalidate = 300;

const TITLE = "Blog: IA na empresa, atendimento e vendas | Verônica IA";
const DESCRIPTION =
  "Artigos práticos sobre agentes de IA, atendimento no WhatsApp, MCP, RAG, custo de IA e como colocar IA para trabalhar na sua empresa.";

export const metadata: Metadata = {
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: BLOG_PATH, image: "/og/home.png" }),
  alternates: {
    canonical: BLOG_PATH,
    types: { "application/rss+xml": [{ url: "/blog/feed.xml", title: `Blog ${SITE_NAME}` }] },
  },
};

export default async function BlogIndex() {
  const posts = await getPosts();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `Blog ${SITE_NAME}`,
    url: `${SITE_URL}${BLOG_PATH}`,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}${postPath(p.slug)}`,
      datePublished: p.date,
    })),
  };

  return (
    <main>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6 lg:pt-36">
        <header className="space-y-4">
          <p className="text-sm font-semibold text-brand-600">Blog</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            IA que trabalha na empresa, sem promessa vazia
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
            O que aprendemos colocando agentes de IA para atender, vender e organizar o trabalho de empresas de verdade.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="mt-14 rounded-lg border border-line bg-paper p-6 text-ink-soft">
            Os primeiros artigos estão sendo escritos. Enquanto isso, fale com a Verônica no chat.
          </p>
        ) : (
          <ul className="mt-14 divide-y divide-line border-y border-line">
            {posts.map((p) => (
              <li key={p.slug}>
                <a href={postPath(p.slug)} className="group grid gap-5 py-8 sm:grid-cols-[1fr_14rem] sm:items-center">
                  <div className="space-y-2">
                    <p className="text-sm text-ink-soft">
                      {p.cluster && CLUSTER_LABELS[p.cluster] && (
                        <span className="font-semibold text-brand-600">{CLUSTER_LABELS[p.cluster]} · </span>
                      )}
                      <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min de leitura
                    </p>
                    <h2 className="text-2xl font-bold leading-snug group-hover:text-brand-600">{p.title}</h2>
                    <p className="leading-relaxed text-ink-soft">{p.description}</p>
                  </div>
                  {p.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={p.imageAlt ?? ""} loading="lazy" className="aspect-[16/10] w-full rounded-lg border border-line object-cover" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
      <CTA />
      <Footer />
      <VeronicaChatBubble />
    </main>
  );
}
