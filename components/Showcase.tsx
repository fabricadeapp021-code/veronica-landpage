import { SOLUTIONS, solutionPath } from "@/lib/solutions";

// Conversa ilustrativa. Cada ação da direita precisa existir no produto.
const turns = [
  {
    client: "Oi, vi o anúncio. Vocês têm 2 quartos na Barra até 500 mil?",
    agent: "Oi! Tenho sim. É para morar ou investir? E precisa de vaga?",
    action: "Entendeu o pedido",
    detail: "Anotou região, orçamento e número de quartos. Perguntou só o que faltava.",
  },
  {
    client: "Morar. Com 1 vaga.",
    agent: "Achei 2 opções do nosso catálogo com 2 quartos e vaga. A primeira sai por R$ 480 mil. Quer simular o financiamento?",
    action: "Buscou no catálogo",
    detail: "Consultou os imóveis que a imobiliária cadastrou.",
  },
  {
    client: "Quero. E dá para visitar no sábado?",
    agent: "Já fiz uma estimativa e vou te passar para o corretor, que confirma o horário de sábado com você.",
    action: "Simulou e chamou o corretor",
    detail: "Registrou o lead no CRM com o histórico. O corretor continua dali.",
  },
];

const others = [
  { title: "Atendimento", text: "Responde dúvidas com base nos documentos da empresa.", slug: "atendimento-whatsapp" },
  { title: "Vendas", text: "Faz a primeira conversa, qualifica o lead e organiza o funil.", slug: "qualificacao-de-leads" },
  { title: "Equipe de campo", text: "Recebe despesas e horas de trabalho de quem está na rua.", slug: null },
];

export default function Showcase() {
  return (
    <section id="exemplo" className="py-16 lg:py-24">
      <div className="wrap">
        <h2 className="h2 max-w-2xl">O cliente vê uma conversa. Sua empresa recebe o trabalho feito.</h2>
        <p className="mt-4 text-ink-soft">Exemplo ilustrativo de um atendimento em uma imobiliária.</p>

        <div className="mt-10 overflow-hidden rounded-lg border border-line">
          <div className="hidden grid-cols-2 text-sm font-semibold md:grid">
            <p className="bg-wa-dark px-6 py-3 text-white">No WhatsApp do cliente</p>
            <p className="bg-ink px-6 py-3 text-white">O que o agente fez</p>
          </div>
          <ol>
            {turns.map((t) => (
              <li key={t.action} className="grid md:grid-cols-2">
                <div className="space-y-2 bg-wa-bg px-4 py-5 sm:px-6">
                  <p className="mr-10 w-fit rounded-lg rounded-tl-none bg-white px-3 py-2">
                    <span className="sr-only">Cliente: </span>{t.client}
                  </p>
                  <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-wa-bubble px-3 py-2">
                    <span className="sr-only">Agente: </span>{t.agent}
                  </p>
                </div>
                <div className="flex flex-col justify-center border-b border-line bg-white px-6 py-5">
                  <h3 className="text-lg font-bold">{t.action}</h3>
                  <p className="mt-1 text-ink-soft">{t.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <a href={solutionPath("imobiliarias")} className="mt-6 inline-block font-semibold text-brand-600 underline underline-offset-4">
          Ver a solução para imobiliárias
        </a>

        <h3 className="mt-16 text-2xl font-bold">O mesmo funciona em outros trabalhos</h3>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {others.map((o) => {
            const solution = SOLUTIONS.find((s) => s.slug === o.slug);
            return (
              <div key={o.title} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr_auto] sm:gap-6">
                <dt className="font-bold">{o.title}</dt>
                <dd className="text-ink-soft">{o.text}</dd>
                {solution && (
                  <dd>
                    <a href={solutionPath(solution.slug)} aria-label={`Saiba mais: ${solution.menuLabel}`} className="font-semibold text-brand-600 underline underline-offset-4">
                      Saiba mais
                    </a>
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
