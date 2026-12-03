import { CalendarClock, CheckCheck, FileText } from "lucide-react";

// Ilustração: os números são de exemplo. Os status são os que o Sender mostra (enviada, entregue, lida, falha).
const stats = [
  { label: "Enviadas", value: "1.250", pct: 100, color: "bg-ink/30" },
  { label: "Entregues", value: "1.198", pct: 96, color: "bg-brand-600/60" },
  { label: "Lidas", value: "874", pct: 70, color: "bg-brand-600" },
  { label: "Falhas", value: "52", pct: 4, color: "bg-red-400" },
];

export default function SenderVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md py-4" role="img" aria-label="Exemplo de campanha no Verônica Sender: mensagem no WhatsApp e relatório de entrega e leitura">
      <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[105%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#dde8fb]" />
      <div aria-hidden className="relative space-y-4">
        <div className="mr-10 overflow-hidden rounded-2xl bg-wa-bg shadow-md">
          <p className="bg-wa-dark px-4 py-2.5 text-sm font-semibold text-white">Sua empresa · WhatsApp</p>
          <div className="p-4">
            <div className="rounded-lg rounded-tl-none bg-white px-3 py-2.5 text-[0.95rem] shadow-sm">
              Olá, <strong>Ana</strong>! A vacinação no posto do seu bairro começa sábado, das 8h às 17h. Leve o documento.
              <span className="mt-1 flex items-center justify-end gap-1 text-xs text-ink-soft">
                09:00 <CheckCheck className="h-4 w-4 text-sky-500" />
              </span>
            </div>
          </div>
        </div>

        <div className="ml-6 rounded-2xl bg-white p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <p className="font-semibold">Campanha: aviso de vacinação</p>
            <span className="rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-ink-soft">exemplo</span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-soft"><CalendarClock className="h-3.5 w-3.5" /> Agendada para 09:00 · envio em lotes</p>
          <ul className="mt-4 space-y-2.5">
            {stats.map((s) => (
              <li key={s.label} className="grid grid-cols-[5.5rem_1fr_3rem] items-center gap-3 text-sm">
                <span className="text-ink-soft">{s.label}</span>
                <span className="h-2 overflow-hidden rounded-full bg-paper"><span className={`block h-full rounded-full ${s.color}`} style={{ width: `${s.pct}%` }} /></span>
                <span className="text-right font-semibold tabular-nums">{s.value}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-sm font-medium text-brand-700">
            <FileText className="h-4 w-4" /> Relatório em PDF, contato por contato
          </p>
        </div>
      </div>
    </div>
  );
}
