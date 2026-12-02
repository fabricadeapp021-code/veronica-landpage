"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const panelLoginUrl =
  process.env.NEXT_PUBLIC_PANEL_LOGIN_URL ||
  "https://frontend-veronica.caprover.veronica-ai.com.br/auth/login";

const navLinks = [
  { label: "Exemplo", href: "/#exemplo" },
  { label: "WhatsApp", href: "/#whatsapp" },
  { label: "Agentes", href: "/#agentes" },
  { label: "Imobiliárias", href: "/solucoes/imobiliarias/" },
  { label: "Preços", href: "/#pricing" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="/"><Logo /></a>
        <nav aria-label="Principal" className="hidden gap-8 text-[0.95rem] lg:flex">
          {navLinks.map((l) => <a key={l.href} href={l.href} className="font-medium hover:text-brand-600">{l.label}</a>)}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={panelLoginUrl} className="font-medium hover:text-brand-600">Entrar</a>
          <a href="#contact" className="btn !px-5 !py-2.5 text-sm">Pedir demonstração</a>
        </div>
        <button type="button" className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav aria-label="Menu" className="wrap flex flex-col gap-1 border-t border-line bg-white py-4 lg:hidden">
          {[...navLinks, { label: "Entrar", href: panelLoginUrl }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2.5 font-medium">{l.label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn mt-2">Pedir demonstração</a>
        </nav>
      )}
    </header>
  );
}
