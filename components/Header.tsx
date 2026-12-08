"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import ProductIcon from "./ProductIcon";
import { DOMAINS, PRODUCTS, productPath, type InfoPage } from "@/lib/products";
import { DOCS_URL } from "@/lib/site";

const panelLoginUrl =
  process.env.NEXT_PUBLIC_PANEL_LOGIN_URL ||
  "https://painel.veronica-ai.com.br/auth/login";

const navLinks = [
  { label: "Exemplo", href: "/#exemplo" },
  { label: "Tecnologia", href: "/tecnologia/" },
  { label: "Blog", href: "/blog/" },
  { label: "Documentação", href: DOCS_URL },
  { label: "Preços", href: "/#pricing" },
];

/** Link para outro site (documentação) abre em outra aba. */
const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};

function MenuItem({ p, onPick }: { p: InfoPage; onPick?: () => void }) {
  return (
    <a href={productPath(p)} onClick={onPick} className="group flex items-start gap-3 rounded-lg p-2 hover:bg-paper">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-white text-ink group-hover:border-brand-600 group-hover:text-brand-600">
        <ProductIcon name={p.icon} className="h-5 w-5" />
      </span>
      <span className="leading-tight">
        <span className="flex items-center gap-2 font-semibold">
          {p.menuLabel}
          {p.badge && <span className="rounded-full bg-sun px-2 py-0.5 text-[0.7rem] font-semibold">{p.badge}</span>}
        </span>
        <span className="mt-1 block text-sm text-ink-soft">{p.tagline}</span>
      </span>
    </a>
  );
}

function ProductsPanel({ onPick }: { onPick?: () => void }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr_0.8fr]">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink-soft">Produtos</p>
        <div className="space-y-1">{PRODUCTS.map((p) => <MenuItem key={p.slug} p={p} onPick={onPick} />)}</div>
      </div>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink-soft">Domínios da Verônica IA</p>
        <div className="space-y-1">{DOMAINS.map((p) => <MenuItem key={p.slug} p={p} onPick={onPick} />)}</div>
        <p className="mt-3 px-2 text-sm text-ink-soft">Equipes de IA prontas por área. Novos domínios em breve.</p>
      </div>
      <div className="rounded-xl bg-paper p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink-soft">Por dentro</p>
        <a href="/tecnologia/" onClick={onPick} className="block font-semibold hover:text-brand-600">Tecnologia</a>
        <p className="mt-1 text-sm text-ink-soft">RAG, MCP, agentes que trabalham juntos (A2A) e guardrails, em linguagem simples.</p>
        <a href="/#integracoes" onClick={onPick} className="mt-4 block font-semibold hover:text-brand-600">Integrações</a>
        <p className="mt-1 text-sm text-ink-soft">WhatsApp oficial, Google, ClickUp, HubSpot e outras.</p>
        <a href={DOCS_URL} target="_blank" rel="noopener" onClick={onPick} className="mt-4 block font-semibold hover:text-brand-600">Documentação</a>
        <p className="mt-1 text-sm text-ink-soft">Guias de uso do painel e referência da API.</p>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState(false);
  const desktopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!products) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setProducts(false);
    const onClick = (e: MouseEvent) => {
      if (desktopRef.current && !desktopRef.current.contains(e.target as Node)) setProducts(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [products]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper">
      <div ref={desktopRef} className="wrap relative flex h-16 items-center justify-between">
        <a href="/"><Logo /></a>
        <nav aria-label="Principal" className="hidden items-center gap-8 text-[0.95rem] lg:flex">
          <button
            type="button"
            onClick={() => setProducts(!products)}
            aria-expanded={products}
            aria-controls="painel-produtos"
            className={`flex items-center gap-1 font-medium hover:text-brand-600 ${products ? "text-brand-600" : ""}`}
          >
            Produtos
            <ChevronDown aria-hidden className={`h-4 w-4 transition-transform ${products ? "rotate-180" : ""}`} />
          </button>
          {navLinks.map((l) => <a key={l.href} href={l.href} {...external(l.href)} className="font-medium hover:text-brand-600">{l.label}</a>)}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={panelLoginUrl} className="font-medium hover:text-brand-600">Entrar</a>
          <a href="#contact" className="btn !px-5 !py-2.5 text-sm">Pedir demonstração</a>
        </div>
        <button type="button" className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {products && (
          <div id="painel-produtos" className="absolute inset-x-5 top-full mt-2 hidden rounded-2xl border border-line bg-white p-6 shadow-xl sm:inset-x-8 lg:block">
            <ProductsPanel onPick={() => setProducts(false)} />
          </div>
        )}
      </div>

      {open && (
        <nav aria-label="Menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-line bg-white py-4 lg:hidden">
          <div className="wrap space-y-6">
            <ProductsPanel onPick={() => setOpen(false)} />
            <div className="flex flex-col gap-1 border-t border-line pt-4">
              {[...navLinks, { label: "Entrar", href: panelLoginUrl }].map((l) => (
                <a key={l.href} href={l.href} {...external(l.href)} onClick={() => setOpen(false)} className="py-2.5 font-medium">{l.label}</a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn mt-2">Pedir demonstração</a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
