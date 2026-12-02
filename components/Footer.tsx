import { Zap } from "lucide-react";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";

export default function Footer() {
  // Só entra item com destino real. Blog e páginas legais voltam quando existirem.
  const links: Record<string, { label: string; href: string }[]> = {
    Produto: [
      { label: "Funcionalidades", href: "/#features" },
      { label: "Como Funciona", href: "/#how-it-works" },
      { label: "Casos de Uso", href: "/#use-cases" },
      { label: "Preços", href: "/#pricing" },
    ],
    "Soluções": SOLUTIONS.map((s) => ({ label: s.menuLabel, href: solutionPath(s.slug) })),
    Empresa: [
      { label: "Contato", href: "/#contact" },
      { label: "suporte@veronica-ai.com.br", href: "mailto:suporte@veronica-ai.com.br" },
    ],
  };

  return (
    <footer className="border-t border-white/5 bg-white/[0.01] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <a href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">
                <span className="text-white">Verônica</span>
                <span className="gradient-text"> IA</span>
              </span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              AI Workforce Operating System. Contrate funcionários de IA que
              trabalham pelo WhatsApp, com memória, workflows e integração total
              ao seu negócio.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-white font-semibold text-sm">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-xs">
            © 2026 Verônica IA. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
