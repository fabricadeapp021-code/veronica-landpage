import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Página não encontrada | Verônica IA", robots: { index: false } };

export default function NotFound() {
  return (
    <main>
      <Header />
      <section className="wrap space-y-6 pb-24 pt-36">
        <p className="text-sm font-semibold text-brand-600">Erro 404</p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Esta página não existe</h1>
        <p className="max-w-xl text-lg text-ink-soft">O endereço pode ter mudado. Volte para o início ou veja os nossos produtos no menu.</p>
        <a href="/" className="btn">Voltar para o início</a>
      </section>
      <Footer />
    </main>
  );
}
