// Só conectores ACTIVE em libs/integrations/src/integrations.seeds.ts (API).
const groups = [
  { label: "CRM e tarefas", items: ["ClickUp", "HubSpot", "Pipedrive", "Notion"] },
  { label: "Google", items: ["Agenda", "Gmail", "Drive", "Planilhas", "Documentos"] },
  { label: "Equipe e arquivos", items: ["Slack", "SharePoint", "E-mail (SMTP)"] },
];
const controls = [
  { title: "Você define os limites", text: "Escolha quais ferramentas cada agente pode usar e o que ele não deve responder." },
  { title: "Uma pessoa assume quando precisa", text: "O agente encaminha o caso com o histórico da conversa." },
  { title: "Você acompanha", text: "Leia as conversas no painel e ajuste as instruções com casos reais." },
];

export default function Connectors() {
  return (
    <section id="integracoes" className="py-16 lg:py-24">
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <div>
          <h2 className="h2">Trabalha com o que você já usa</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {groups.map((g) => (
              <div key={g.label} className="py-5">
                <dt className="text-sm text-ink-soft">{g.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="h2">E você continua no controle</h2>
          <ul className="mt-8 space-y-6">
            {controls.map((c) => (
              <li key={c.title}>
                <h3 className="text-lg font-bold">{c.title}</h3>
                <p className="mt-1 text-ink-soft">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
