import Header from "@/components/Header";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import VeronicaChatBubble from "@/components/VeronicaChatBubble";
import ProductIcon from "@/components/ProductIcon";
import SenderVisual from "@/components/SenderVisual";
import { DOMAINS, PRODUCTS, productPath, type InfoPage } from "@/lib/products";
import { solutionPath } from "@/lib/solutions";

/** Ilustração do topo, por página. Página sem ilustração fica só com o texto. */
const VISUALS: Partial<Record<string, () => React.ReactNode>> = { sender: SenderVisual };

/** Página de produto ou de domínio: para quem é, como funciona, limites e dúvidas. */
export default function InfoPageView({ page: p }: { page: InfoPage }) {
  const Visual = VISUALS[p.slug];
  const siblings = (p.kind === "produto" ? PRODUCTS : DOMAINS).filter((o) => o.slug !== p.slug);

  return (
    <main>
      <Header />
      {Visual && (
        <section className="overflow-hidden bg-paper pt-16">
          <div className="wrap grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
            <PageIntro p={p} />
            <Visual />
          </div>
        </section>
      )}
      <article className={`mx-auto max-w-4xl space-y-16 px-4 pb-8 sm:px-6 ${Visual ? "pt-16" : "pt-28 lg:pt-36"}`}>
        {!Visual && <PageIntro p={p} />}

        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Para quem é</h2>
          <ul className="list-disc space-y-3 pl-5 text-ink-soft">
            {p.forWho.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Como funciona</h2>
          <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
            {p.steps.map((step, i) => (
              <li key={step.title} className="space-y-2 border-t-2 border-ink pt-4">
                <h3 className="font-semibold">{i + 1}. {step.title}</h3>
                <p className="leading-relaxed text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {p.access && (
          <section className="space-y-5">
            <h2 className="text-2xl font-bold">{p.slug === "leads" ? "Como contratar" : "Destaques"}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {p.access.map((a) => (
                <div key={a.title} className="rounded-lg border border-line bg-white p-5">
                  <h3 className="font-semibold">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{a.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-5">
          <h2 className="text-2xl font-bold">O que não faz</h2>
          <ul className="list-disc space-y-3 pl-5 text-ink-soft">
            {p.limits.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Perguntas frequentes</h2>
          {p.faq.map((f) => (
            <div key={f.q} className="space-y-2">
              <h3 className="font-semibold">{f.q}</h3>
              <p className="leading-relaxed text-ink-soft">{f.a}</p>
            </div>
          ))}
        </section>

        <nav aria-label="Veja também" className="space-y-4">
          <h2 className="text-2xl font-bold">{p.kind === "produto" ? "Outros produtos" : "Outros domínios"}</h2>
          <ul className="flex flex-wrap gap-3">
            {siblings.map((o) => (
              <li key={o.slug}>
                <a href={productPath(o)} className="flex items-center gap-2 rounded-md border border-line px-4 py-3 font-medium hover:border-brand-600 hover:text-brand-600">
                  <ProductIcon name={o.icon} className="h-5 w-5" />
                  {o.menuLabel}
                </a>
              </li>
            ))}
            <li>
              <a href="/tecnologia/" className="block rounded-md border border-line px-4 py-3 font-medium hover:border-brand-600 hover:text-brand-600">Tecnologia</a>
            </li>
          </ul>
        </nav>
      </article>
      <CTA />
      <Footer />
      <VeronicaChatBubble />
    </main>
  );
}

function PageIntro({ p }: { p: InfoPage }) {
  return (
    <header className="space-y-6">
      <p className="flex items-center gap-2 text-sm font-semibold text-brand-600">
        <ProductIcon name={p.icon} className="h-5 w-5" />
        {p.kind === "dominio" ? `Domínio da Verônica IA · ${p.menuLabel}` : p.menuLabel}
        {p.badge && <span className="rounded-full bg-sun px-2 py-0.5 text-xs text-ink">{p.badge}</span>}
      </p>
      <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{p.h1}</h1>
      <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">{p.intro}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href="#contact" className="btn">Pedir demonstração</a>
        {p.slug === "imobiliaria" && (
          <a href={solutionPath("imobiliarias")} className="btn-line">Ver o atendimento da corretora</a>
        )}
      </div>
    </header>
  );
}
