import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import VeronicaChatBubble from "@/components/VeronicaChatBubble";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTIONS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = SOLUTIONS.find((s) => s.slug === slug);
  if (!solution) return {};
  return pageMetadata({
    title: solution.title,
    description: solution.description,
    path: solutionPath(slug),
    image: `/og/${slug}.png`,
  });
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = SOLUTIONS.find((item) => item.slug === slug);
  if (!s) notFound();

  return (
    <main>
      <Header />
      <article className="mx-auto max-w-4xl space-y-16 px-4 pb-8 pt-28 sm:px-6 lg:pt-36">
        <header className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">{s.menuLabel}</p>
          <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl">{s.h1}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-gray-300">{s.intro}</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-500"
          >
            Falar com a Verônica
            <ArrowRight className="h-4 w-4" />
          </a>
        </header>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-white">O problema</h2>
          <ul className="list-disc space-y-3 pl-5 text-gray-300">
            {s.problems.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-white">Como funciona</h2>
          <ol className="grid gap-4 sm:grid-cols-2">
            {s.steps.map((step, i) => (
              <li key={step.title} className="glass space-y-2 rounded-2xl p-6">
                <h3 className="font-semibold text-white">{i + 1}. {step.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-white">O que a IA não faz</h2>
          <ul className="list-disc space-y-3 pl-5 text-gray-300">
            {s.limits.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white">Perguntas frequentes</h2>
          {s.faq.map((f) => (
            <div key={f.q} className="space-y-2">
              <h3 className="font-semibold text-white">{f.q}</h3>
              <p className="leading-relaxed text-gray-400">{f.a}</p>
            </div>
          ))}
        </section>

        <nav aria-label="Outras soluções" className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Veja também</h2>
          <ul className="flex flex-wrap gap-3">
            {SOLUTIONS.filter((o) => o.slug !== s.slug).map((o) => (
              <li key={o.slug}>
                <a href={solutionPath(o.slug)} className="glass block rounded-xl px-4 py-3 text-sm text-gray-300 hover:text-white">
                  {o.menuLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </article>
      <CTA />
      <Footer />
      <VeronicaChatBubble />
    </main>
  );
}
