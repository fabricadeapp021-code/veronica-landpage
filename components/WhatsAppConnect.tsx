const steps = [
  { title: "Entre com a conta da Meta", text: "A conexão usa a API oficial do WhatsApp Business (WABA)." },
  { title: "Escolha o número", text: "Cada agente atende em um número. Avaliamos com você se o atual pode ser usado." },
  { title: "Ligue o agente", text: "Defina o que ele faz, o que não faz e quando deve chamar uma pessoa." },
];

const path = ["Seu cliente", "API oficial da Meta", "Agente de IA", "Sua equipe"];

export default function WhatsAppConnect() {
  return (
    <section id="whatsapp" className="bg-wa-dark py-16 text-white lg:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div className="space-y-5">
          <h2 className="h2 !text-white">Conectado pela API oficial do WhatsApp</h2>
          <p className="max-w-md text-lg leading-relaxed">
            A conta fica em nome da sua empresa, e o consumo de mensagens é pago direto à Meta.
            Para iniciar uma conversa, usamos modelos de mensagem aprovados por ela.
          </p>
          <ol aria-label="Caminho da mensagem" className="flex flex-col gap-2 pt-3 sm:flex-row sm:items-stretch">
            {path.map((p, i) => (
              <li key={p} className="flex flex-1 flex-col items-center gap-2 sm:flex-row">
                <span className={`flex w-full items-center justify-center rounded-md px-2 py-3 text-center text-sm font-bold leading-tight text-ink sm:h-full ${p === "Agente de IA" ? "bg-sun" : "bg-white"}`}>{p}</span>
                {i < path.length - 1 && <span aria-hidden className="rotate-90 sm:rotate-0">→</span>}
              </li>
            ))}
          </ol>
        </div>
        <ol className="divide-y divide-white/30 border-y border-white/30">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-6 py-5">
              <span aria-hidden className="w-6 shrink-0 text-3xl font-extrabold text-sun">{i + 1}</span>
              <div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-1">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
