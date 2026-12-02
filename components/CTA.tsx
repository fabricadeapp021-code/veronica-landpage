"use client";

import { FormEvent, useState } from "react";
import { Loader2 } from "lucide-react";
import { useVeronicaChat } from "@/contexts/veronica-chat-context";

const roleOptions = [
  "Atendimento de imobiliária",
  "Vendas / SDR",
  "Suporte ao cliente",
  "Agendamento",
  "Cobrança",
  "Outro",
];

function formatWhatsApp(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function CTA() {
  const { visitor, setVisitor, sendMessage, isSending, error } = useVeronicaChat();
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = visitor.name.trim();
    const company = visitor.company.trim();
    const phoneDigits = visitor.contact.replace(/\D/g, "");

    if (!name) {
      setFormError("Informe o seu nome.");
      return;
    }
    if (!company) {
      setFormError("Informe o nome da sua empresa.");
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      setFormError("Informe um WhatsApp válido, com DDD.");
      return;
    }
    if (!role) {
      setFormError("Selecione qual vai ser o papel do agente.");
      return;
    }

    setFormError("");
    void sendMessage(
      `Olá! Sou ${name}, da empresa ${company}, e quero um agente de IA para: ${role}. Meu WhatsApp é ${visitor.contact}.`,
      "form",
    ).then((delivered) => setSubmitted(delivered));
  }

  return (
    <section id="contact" className="bg-brand-600 py-16 text-white lg:py-24">
      <div className="wrap grid items-start gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          <h2 className="h2 !text-white">Conte qual trabalho você quer entregar ao agente</h2>
          <p className="max-w-md text-lg">A Verônica, nossa atendente de IA, responde na hora, aqui mesmo no site.</p>
        </div>
        <div className="rounded-lg bg-white p-6 text-ink sm:p-8">
          {submitted ? (
            <div className="space-y-3" role="status">
              <p className="text-xl font-bold">Pedido enviado</p>
              <p className="text-ink-soft">A Verônica já respondeu. Abra o chat no canto da tela para continuar.</p>
              <button
                type="button"
                onClick={() => { setSubmitted(false); setRole(""); setFormError(""); }}
                className="font-semibold text-brand-600 underline underline-offset-4"
              >
                Enviar outro pedido
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <label className="block space-y-1.5">
                <span className="font-semibold">Nome</span>
                <input
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  value={visitor.name}
                  onChange={(e) => setVisitor((v) => ({ ...v, name: e.target.value }))}
                  className="field"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="font-semibold">Empresa</span>
                <input
                  type="text"
                  maxLength={100}
                  autoComplete="organization"
                  value={visitor.company}
                  onChange={(e) => setVisitor((v) => ({ ...v, company: e.target.value }))}
                  className="field"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="font-semibold">WhatsApp com DDD</span>
                <input
                  type="tel"
                  autoComplete="tel-national"
                  inputMode="numeric"
                  value={visitor.contact}
                  onChange={(e) => setVisitor((v) => ({ ...v, contact: formatWhatsApp(e.target.value) }))}
                  placeholder="(11) 99999-9999"
                  maxLength={15}
                  className="field"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="font-semibold">Trabalho do agente</span>
                <select value={role} onChange={(e) => setRole(e.target.value)} className="field">
                  <option value="">Escolha uma opção</option>
                  {roleOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </label>
              {(formError || error) && <p role="alert" className="font-medium text-red-700">{formError || error}</p>}
              <button type="submit" disabled={isSending} className="btn w-full gap-2 disabled:opacity-60">
                {isSending && <Loader2 className="h-5 w-5 animate-spin" />}
                {isSending ? "Enviando..." : "Pedir demonstração"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
