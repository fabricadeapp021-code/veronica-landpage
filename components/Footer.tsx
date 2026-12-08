import Logo from "./Logo";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";
import { DOMAINS, PRODUCTS, productPath } from "@/lib/products";
import { DOCS_URL } from "@/lib/site";

export default function Footer() {
  // Só entra item com destino real. Páginas legais voltam quando existirem.
  const links: Record<string, { label: string; href: string }[]> = {
    Produtos: [
      ...PRODUCTS.map((p) => ({ label: p.menuLabel, href: productPath(p) })),
      ...DOMAINS.map((p) => ({ label: `Domínio ${p.menuLabel}`, href: productPath(p) })),
      { label: "Tecnologia", href: "/tecnologia/" },
      { label: "Preços", href: "/#pricing" },
    ],
    "Soluções": SOLUTIONS.map((s) => ({ label: s.menuLabel, href: solutionPath(s.slug) })),
    Empresa: [
      { label: "Blog", href: "/blog/" },
      { label: "Documentação", href: DOCS_URL },
      { label: "Contato", href: "/#contact" },
      { label: "suporte@veronica-ai.com.br", href: "mailto:suporte@veronica-ai.com.br" },
    ],
  };

  return (
    <footer className="bg-ink py-14 text-white">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.4fr]">
        <div className="space-y-3">
          <Logo className="text-white" />
          <p className="max-w-xs text-white/80">Funcionários de IA que atendem no WhatsApp da sua empresa.</p>
        </div>
        {Object.entries(links).map(([category, items]) => (
          <div key={category}>
            <h2 className="font-bold">{category}</h2>
            <ul className="mt-3 space-y-2">
              {items.map((item) => (
                <li key={item.label}><a href={item.href} {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className="text-white/80 hover:text-white hover:underline">{item.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="wrap mt-12 text-sm text-white/70">© 2026 Verônica IA. Todos os direitos reservados.</p>
    </footer>
  );
}
